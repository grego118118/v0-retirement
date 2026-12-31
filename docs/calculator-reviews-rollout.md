# Calculator reviews: review-only rollout
The review invitation appears only after a valid result from the state/municipal, MTRS, Group 3 or deferred Group 4 calculator and only with the public feature flag enabled. It is separate from the existing calculation issue workflow. Anonymous feedback is self-reported free calculator use, not verified purchase. No rating is advertised or published automatically.

## Enablement (separate approval required)
1. Set up an isolated review database and apply the scoped SQL in `scripts_app/calculator-reviews-setup.sql` manually. Never run it against the existing pension/payment database.
2. Create a write-only restricted application role as documented in the SQL (only the four input columns and id conflict target). Store its TLS-protected URL as the production-only secret `MASSPENSION_REVIEW_DATABASE_URL`. A separate authorized moderator must have the least privileges for reviewing and managing entries; no publicly readable table or API.
3. Verify a durable edge/WAF rate limit for POST /api/calculator-reviews (e.g. five submissions per ten minutes per IP); the application has only a bounded, short-lived per-instance limit. Test using a **separate test DB and mocked provider**, no real customer or pension data. Keep preview submissions disabled.
4. Only after smoke tests and review, set production-only `MASSPENSION_REVIEWS_ENABLED=true` and build with `NEXT_PUBLIC_MASSPENSION_REVIEWS_ENABLED=true`. Both default off. A misconfigured direct form displays an unavailable message; server rejects non-production, cross-origin, malformed, oversized, honeypot and invalid reviews.
5. Verify all calculator results, mobile layout, no invitation on invalid results, and anonymous submission/duplicate handling after explicit deployment authorization. Never collect actual pensions, customer emails, payment identifiers or marketing consent.

## Private moderation
Use the separately authorized review moderation DB role. Read pending submissions, including **all ratings**, and keep non-consenting submissions private. Moderate consented reviews solely for personal/private details, abuse, spam or duplicates rather than rating, sentiment, or complaints. Reject and delete reviews containing identifiers or sensitive data rather than reproduce that data. Mark consented and safe reviews approved; there is no public display in this change. Any future display must show honest, unaltered reviews with source accurately described as self-reported calculator use, not verified buyers; do not fabricate ratings, counts or examples or gate review invitation based on satisfaction. Honor removal requests using the anonymous receipt reference shown after submission, without requiring identity information. If later adding a paid-report category, verify successful payment separately without storing payment/account identifiers in the review database.

Operational queries (private only, never run with app role):
```sql
SELECT id, rating, comment, publication_consent, source, submitted_at
FROM masspension_reviews.calculator_reviews
WHERE moderation_status = 'pending' ORDER BY submitted_at;
-- Use parameterized UPDATE for an explicitly reviewed id:
-- moderation_status = 'approved' only when publication_consent=true;
-- or moderation_status = 'rejected', moderation_reason in ('privacy','abuse','spam','duplicate').
```
Review the queue regularly; remove sensitive or withdrawn reviews and periodically delete private feedback no longer needed. No solicitation, incentive, outreach, live database change, billing or email is included.

## Rollback
Turn off the runtime and public flags; rebuild/redeploy after separate approval. The API rejects new submissions immediately when disabled, direct page explains unavailable, and fresh builds hide invitations. Existing reviews remain private; preserve them through code rollback and handle deletion separately per privacy policy. The brand changes use existing color palette with approved outlined SVG assets and favicon; rollback simply reverts the branch.
