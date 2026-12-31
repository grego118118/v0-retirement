-- REVIEW ONLY. Do not apply automatically or to the pension/payment database.
-- Run in a SEPARATE approved review database, as its restricted administrative owner.
BEGIN;
CREATE SCHEMA IF NOT EXISTS masspension_reviews;
CREATE TABLE IF NOT EXISTS masspension_reviews.calculator_reviews (
  id uuid PRIMARY KEY,
  rating smallint NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment text NOT NULL CHECK (char_length(comment) <= 500),
  publication_consent boolean NOT NULL,
  source text NOT NULL DEFAULT 'free_calculator_self_reported' CHECK (source = 'free_calculator_self_reported'),
  submitted_at timestamptz NOT NULL DEFAULT now(),
  moderation_status text NOT NULL DEFAULT 'pending' CHECK (moderation_status IN ('pending', 'approved', 'rejected')),
  moderation_reason text CHECK (moderation_reason IS NULL OR moderation_reason IN ('privacy', 'abuse', 'spam', 'duplicate')),
  CHECK (moderation_status <> 'approved' OR publication_consent),
  CHECK ((moderation_status = 'rejected') = (moderation_reason IS NOT NULL))
);
REVOKE ALL ON SCHEMA masspension_reviews FROM PUBLIC;
REVOKE ALL ON masspension_reviews.calculator_reviews FROM PUBLIC;
COMMIT;
-- Provision a distinct application role separately, then grant USAGE on this schema
-- and INSERT on exactly (id, rating, comment, publication_consent) plus SELECT(id)
-- for the idempotency conflict target; do not grant SELECT on review contents, UPDATE, DELETE
-- or access to another schema. Keep moderation under a separate restricted administrator.
