/** @jest-environment node */
import { reviewQuotaKey, validReviewDatabaseUrl, validReviewRateKey } from "@/lib/calculator-review-rate"
const key = Buffer.alloc(32, 7).toString("base64url")
const headers = (ip: string) => new Headers({ "x-vercel-forwarded-for": ip })
const now = 1_800_000_000_000
test("digest is keyed/window-scoped, never the address", () => {
  const a = reviewQuotaKey(headers("192.0.2.123"), key, now)!
  expect(a.digest).toMatch(/^[0-9a-f]{64}$/)
  expect(a.digest).not.toContain("192.0.2.123")
  expect(reviewQuotaKey(headers("192.0.2.123"), key, now + 100)).toEqual(a)
  expect(reviewQuotaKey(headers("192.0.2.123"), key, now + 600_000)?.digest).not.toEqual(a.digest)
  expect(reviewQuotaKey(headers("192.0.2.124"), key, now)?.digest).not.toEqual(a.digest)
  expect(reviewQuotaKey(headers("192.0.2.123"), Buffer.alloc(32, 8).toString("base64url"), now)?.digest).not.toEqual(a.digest)
})
test("IPv6 /64 canonical spelling and mapped IPv4 share quotas", () => {
  const a = reviewQuotaKey(headers("2001:db8:abc:1::a"), key, now)
  expect(a).not.toBeNull()
  expect(reviewQuotaKey(headers("2001:0db8:0abc:0001:0000:0000:1234:5678"), key, now)).toEqual(a)
  expect(reviewQuotaKey(headers("2001:db8:abc:2::a"), key, now)).not.toEqual(a)
  expect(reviewQuotaKey(headers("::ffff:192.0.2.123"), key, now)).toEqual(reviewQuotaKey(headers("192.0.2.123"), key, now))
  expect(reviewQuotaKey(headers("::ffff:c000:027b"), key, now)).toEqual(reviewQuotaKey(headers("192.0.2.123"), key, now))
})
test.each(["", "unknown", "192.0.2.1, 192.0.2.2", "192.0.2.1:3000", "fe80::1%eth0"])("rejects malformed address: %s", ip => {
  expect(reviewQuotaKey(headers(ip), key, now)).toBeNull()
})
test("no untrusted forwarding fallback or invalid key", () => {
  expect(reviewQuotaKey(new Headers({ "x-forwarded-for": "192.0.2.1" }), key, now)).toBeNull()
  expect(reviewQuotaKey(headers("192.0.2.1"), "short", now)).toBeNull()
  expect(validReviewRateKey(key)).toBe(true)
})
test("only TLS-verified dedicated URI passes", () => {
  const ok = "postgresql://review_app:fictional@fictional.invalid/masspension_reviews_only?sslmode=verify-full"
  expect(validReviewDatabaseUrl(ok)).toBe(true)
  expect(validReviewDatabaseUrl(ok + "&channel_binding=require")).toBe(false)
  expect(validReviewDatabaseUrl(ok.replace("masspension_reviews_only", "pension"))).toBe(false)
  expect(validReviewDatabaseUrl(ok.replace("verify-full", "require"))).toBe(false)
  expect(validReviewDatabaseUrl(ok + "&database=pension")).toBe(false)
  expect(validReviewDatabaseUrl(ok + "&sslrootcert=/tmp/fake")).toBe(false)
  expect(validReviewDatabaseUrl(ok + "&sslmode=disable")).toBe(false)
  expect(validReviewDatabaseUrl(undefined)).toBe(false)
})
