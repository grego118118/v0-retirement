-- Review-only provisioning. Apply once, manually, as the dedicated database
-- administrator in a NEW isolated Neon project. Never use a pension/payment
-- database. Existing objects or roles cause a rollback rather than overwrite.
BEGIN;
DO $$
BEGIN
  IF current_database() <> 'masspension_reviews_only' THEN
    RAISE EXCEPTION 'Wrong database for review setup';
  END IF;
END
$$;

-- These are NOLOGIN capability roles. The owner is separate from both
-- application and moderator. Create distinct password LOGIN roles later (see docs).
CREATE ROLE masspension_review_owner NOLOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS;
CREATE ROLE masspension_review_app NOLOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS;
CREATE ROLE masspension_review_moderator NOLOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS;
GRANT masspension_review_owner TO CURRENT_USER;
REVOKE CONNECT, TEMPORARY ON DATABASE masspension_reviews_only FROM PUBLIC;
GRANT CONNECT ON DATABASE masspension_reviews_only TO masspension_review_app, masspension_review_moderator;
REVOKE ALL ON SCHEMA public FROM PUBLIC;
GRANT CREATE ON DATABASE masspension_reviews_only TO masspension_review_owner;
SET LOCAL ROLE masspension_review_owner;
ALTER DEFAULT PRIVILEGES REVOKE EXECUTE ON FUNCTIONS FROM PUBLIC;
CREATE SCHEMA masspension_reviews;
REVOKE ALL ON SCHEMA masspension_reviews FROM PUBLIC;
CREATE TABLE masspension_reviews.calculator_reviews (
  id uuid PRIMARY KEY,
  rating smallint NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment text NOT NULL CHECK (char_length(comment) <= 500),
  publication_consent boolean NOT NULL,
  source text NOT NULL DEFAULT 'free_calculator_self_reported' CHECK (source = 'free_calculator_self_reported'),
  submitted_at timestamptz NOT NULL DEFAULT now(),
  moderation_status text NOT NULL DEFAULT 'pending' CHECK (moderation_status IN ('pending', 'approved', 'rejected')),
  moderation_reason text CHECK (moderation_reason IS NULL OR moderation_reason IN ('abuse', 'spam', 'duplicate')),
  moderated_at timestamptz,
  CHECK (moderation_status <> 'approved' OR publication_consent),
  CHECK ((moderation_status = 'rejected') = (moderation_reason IS NOT NULL)),
  CHECK ((moderation_status = 'pending') = (moderated_at IS NULL)),
  CHECK (moderation_status <> 'rejected' OR comment = '')
);

-- Stored keys are window-scoped HMAC digests, not IPs, not review IDs, and
-- cannot be linked to review records. The shared global row serializes quota.
CREATE TABLE masspension_reviews.review_quota (
  bucket bigint NOT NULL CHECK (bucket >= 0),
  client_key text NOT NULL CHECK (client_key = 'global' OR client_key ~ '^[0-9a-f]{64}$'),
  hits smallint NOT NULL CHECK (hits BETWEEN 0 AND 100),
  PRIMARY KEY (bucket, client_key)
);

CREATE FUNCTION masspension_reviews.submit_review(
  p_bucket bigint, p_key text, p_id uuid, p_rating smallint, p_comment text, p_consent boolean
) RETURNS text
LANGUAGE plpgsql SECURITY DEFINER SET search_path = pg_catalog, pg_temp AS $$
DECLARE
  current_bucket bigint := floor(extract(epoch FROM statement_timestamp()) / 600)::bigint;
  global_hits smallint;
  client_hits smallint;
BEGIN
  IF p_bucket IS DISTINCT FROM current_bucket THEN RETURN 'stale'; END IF;
  IF p_key IS NULL OR p_key !~ '^[0-9a-f]{64}$' OR p_id IS NULL OR
     p_rating IS NULL OR p_rating NOT BETWEEN 1 AND 5 OR p_comment IS NULL OR
     char_length(p_comment) > 500 OR p_consent IS NULL THEN
    RETURN 'invalid';
  END IF;
  DELETE FROM masspension_reviews.review_quota WHERE bucket < current_bucket;
  INSERT INTO masspension_reviews.review_quota(bucket, client_key, hits)
    VALUES (current_bucket, 'global', 0) ON CONFLICT DO NOTHING;
  SELECT hits INTO global_hits FROM masspension_reviews.review_quota
    WHERE bucket = current_bucket AND client_key = 'global' FOR UPDATE;
  IF global_hits IS NULL THEN RAISE EXCEPTION 'Quota unavailable'; END IF;
  IF global_hits >= 100 THEN RETURN 'limited'; END IF;
  INSERT INTO masspension_reviews.review_quota AS q(bucket, client_key, hits)
    VALUES (current_bucket, p_key, 1)
    ON CONFLICT (bucket, client_key) DO UPDATE SET hits = q.hits + 1
    WHERE q.hits < 5 RETURNING hits INTO client_hits;
  IF client_hits IS NULL THEN RETURN 'limited'; END IF;
  UPDATE masspension_reviews.review_quota SET hits = hits + 1
    WHERE bucket = current_bucket AND client_key = 'global';
  -- Same ID retries do not duplicate rows. They still consume quota.
  INSERT INTO masspension_reviews.calculator_reviews(id, rating, comment, publication_consent)
    VALUES (p_id, p_rating, p_comment, p_consent) ON CONFLICT (id) DO NOTHING;
  RETURN 'accepted';
END
$$;

-- Owner-facing SQL view only; no public web admin or write-capable app role.
CREATE VIEW masspension_reviews.moderation_queue AS
  SELECT id, rating, comment, publication_consent, source, submitted_at,
         moderation_status, moderation_reason, moderated_at
  FROM masspension_reviews.calculator_reviews;

CREATE FUNCTION masspension_reviews.moderate_review(p_id uuid, p_decision text, p_reason text DEFAULT NULL)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = pg_catalog, pg_temp AS $$
BEGIN
  IF p_decision = 'approve' AND p_reason IS NULL THEN
    UPDATE masspension_reviews.calculator_reviews
      SET moderation_status = 'approved', moderated_at = statement_timestamp()
      WHERE id = p_id AND moderation_status = 'pending' AND publication_consent;
  ELSIF p_decision = 'reject' AND p_reason = 'privacy' THEN
    DELETE FROM masspension_reviews.calculator_reviews WHERE id = p_id AND moderation_status = 'pending';
  ELSIF p_decision = 'reject' AND p_reason IN ('abuse', 'spam', 'duplicate') THEN
    UPDATE masspension_reviews.calculator_reviews
      SET moderation_status = 'rejected', moderation_reason = p_reason, moderated_at = statement_timestamp(), comment = ''
      WHERE id = p_id AND moderation_status = 'pending';
  ELSE
    RETURN false;
  END IF;
  RETURN FOUND;
END
$$;

CREATE FUNCTION masspension_reviews.remove_review(p_id uuid)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = pg_catalog, pg_temp AS $$
BEGIN
  DELETE FROM masspension_reviews.calculator_reviews WHERE id = p_id;
  RETURN FOUND;
END
$$;

CREATE FUNCTION masspension_reviews.purge_expired()
RETURNS TABLE (reviews_removed bigint, quota_buckets_removed bigint)
LANGUAGE plpgsql SECURITY DEFINER SET search_path = pg_catalog, pg_temp AS $$
BEGIN
  DELETE FROM masspension_reviews.calculator_reviews
    WHERE (moderation_status = 'pending' AND submitted_at <= statement_timestamp() - interval '90 days')
       OR (moderation_status = 'rejected' AND moderated_at <= statement_timestamp() - interval '30 days')
       OR (moderation_status = 'approved' AND submitted_at <= statement_timestamp() - interval '365 days');
  GET DIAGNOSTICS reviews_removed = ROW_COUNT;
  DELETE FROM masspension_reviews.review_quota
    WHERE bucket < floor(extract(epoch FROM statement_timestamp()) / 600)::bigint;
  GET DIAGNOSTICS quota_buckets_removed = ROW_COUNT;
  RETURN NEXT;
END
$$;

REVOKE ALL ON ALL TABLES IN SCHEMA masspension_reviews FROM PUBLIC, masspension_review_app, masspension_review_moderator;
REVOKE ALL ON ALL FUNCTIONS IN SCHEMA masspension_reviews FROM PUBLIC, masspension_review_app, masspension_review_moderator;
GRANT USAGE ON SCHEMA masspension_reviews TO masspension_review_app, masspension_review_moderator;
GRANT EXECUTE ON FUNCTION masspension_reviews.submit_review(bigint, text, uuid, smallint, text, boolean)
  TO masspension_review_app;
GRANT SELECT ON masspension_reviews.moderation_queue TO masspension_review_moderator;
GRANT EXECUTE ON FUNCTION masspension_reviews.moderate_review(uuid, text, text),
  masspension_reviews.remove_review(uuid), masspension_reviews.purge_expired()
  TO masspension_review_moderator;
RESET ROLE;
REVOKE CREATE ON DATABASE masspension_reviews_only FROM masspension_review_owner;
COMMIT;
