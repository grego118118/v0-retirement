/** @jest-environment node */
import { POST } from "@/app/api/calculator-reviews/route"
const mockQuery = jest.fn()
jest.mock("pg", () => ({
  Pool: jest.fn().mockImplementation(() => ({ query: (...args: unknown[]) => mockQuery(...args), on: jest.fn() })),
}))

const input = {
  id: "12345678-abcd-4abc-8def-1234567890ab",
  rating: 1, comment: "Navigation was confusing.",
  publicationConsent: false, usedCalculator: true, website: "",
}
const originalEnv = process.env
let ip = 0
function request(data: unknown, origin = "https://masspension.com", type = "application/json", forwarded = "192.0.2." + ++ip) {
  return new Request("https://masspension.com/api/calculator-reviews", {
    method: "POST",
    headers: { origin, "content-type": type, "x-vercel-forwarded-for": forwarded },
    body: JSON.stringify(data),
  })
}

beforeEach(() => {
  process.env = { ...originalEnv, VERCEL_ENV: "production", NEXT_PUBLIC_MASSPENSION_REVIEWS_ENABLED: "true", MASSPENSION_REVIEWS_ENABLED: "true", MASSPENSION_REVIEW_DATABASE_URL: "postgresql://review_app:fictional@fictional.invalid/masspension_reviews_only?sslmode=verify-full", MASSPENSION_REVIEW_RATE_KEY: Buffer.alloc(32, 7).toString("base64url") }
  mockQuery.mockResolvedValue({ rows: [{ outcome: "accepted" }] })
})
afterEach(() => { process.env = originalEnv; mockQuery.mockReset() })

test("defaults to closed and rejects previews before database access", async () => {
  delete process.env.MASSPENSION_REVIEWS_ENABLED
  expect((await POST(request(input))).status).toBe(503)
  process.env.MASSPENSION_REVIEWS_ENABLED = "true"
  process.env.VERCEL_ENV = "preview"
  expect((await POST(request(input))).status).toBe(503)
  expect(mockQuery).not.toHaveBeenCalled()
})

test("blocks cross-origin, wrong media type, excess size and personal information", async () => {
  expect((await POST(request(input, "https://example.invalid"))).status).toBe(403)
  expect((await POST(request(input, undefined, "text/plain"))).status).toBe(415)
  expect((await POST(request({ ...input, comment: "a".repeat(5000) }))).status).toBe(413)
  expect((await POST(request({ ...input, comment: "example@example.com" }))).status).toBe(400)
  expect((await POST(request({ ...input, comment: "my monthly pension was 500" }))).status).toBe(400)
  expect((await POST(request({ ...input, comment: "call 555-555-5555" }))).status).toBe(400)
  expect(mockQuery).not.toHaveBeenCalled()
})

test("stores a negative anonymous private review with no extra personal data and idempotent insert", async () => {
  expect((await POST(request(input))).status).toBe(202)
  expect(mockQuery).toHaveBeenCalledWith(expect.stringContaining("masspension_reviews.submit_review"), [expect.any(Number), expect.stringMatching(/^[0-9a-f]{64}$/), input.id, 1, input.comment, false])
  const ordinary = { ...input, comment: "Group 2 was helpful." }
  expect((await POST(request(ordinary))).status).toBe(202)
  expect(mockQuery).toHaveBeenCalledWith(expect.stringContaining("masspension_reviews.submit_review"), [expect.any(Number), expect.stringMatching(/^[0-9a-f]{64}$/), input.id, 1, ordinary.comment, false])
})

test("database errors do not expose review details", async () => {
  mockQuery.mockRejectedValue(new Error("private information"))
  const response = await POST(request(input))
  expect(response.status).toBe(503)
  expect(await response.json()).toEqual({ accepted: false })
})

test("database quota decision maps to retry response", async () => {
  mockQuery.mockResolvedValueOnce({ rows: [{ outcome: "limited" }] })
  const response = await POST(request(input))
  expect(response.status).toBe(429)
  expect(response.headers.get("Retry-After")).toBe("600")
  expect(mockQuery).toHaveBeenCalledTimes(1)
})
test("stale, malformed or unexpected outcomes fail closed", async () => {
  for (const outcome of ["stale", "invalid", undefined]) {
    mockQuery.mockResolvedValueOnce({ rows: [{ outcome }] })
    expect((await POST(request(input))).status).toBe(503)
  }
})
test("invalid trusted IP, wrong database or missing key cannot write", async () => {
  expect((await POST(request(input, undefined, undefined, "invalid"))).status).toBe(503)
  delete process.env.MASSPENSION_REVIEW_RATE_KEY
  expect((await POST(request(input))).status).toBe(503)
  process.env.MASSPENSION_REVIEW_RATE_KEY = Buffer.alloc(32, 7).toString("base64url")
  process.env.MASSPENSION_REVIEW_DATABASE_URL = "postgres://review_app:fictional@fictional.invalid/pension?sslmode=verify-full"
  expect((await POST(request(input))).status).toBe(503)
  expect(mockQuery).not.toHaveBeenCalled()
})

test("matched 1- and 5-star reviews take the same neutral route", async () => {
  for (const rating of [1,5]) {
    const neutral = {...input, rating, comment: "Group 2 worked as intended."}
    expect((await POST(request(neutral))).status).toBe(202)
    expect(mockQuery).toHaveBeenLastCalledWith(expect.stringContaining("submit_review"), [expect.any(Number),expect.stringMatching(/^[0-9a-f]{64}$/),input.id,rating,neutral.comment,false])
  }
  mockQuery.mockClear()
  for (const comment of ["call 555 555 5555","sample@example.invalid","my pension was 500"]) {
    for (const rating of [1,5]) expect((await POST(request({...input,rating,comment}))).status).toBe(400)
  }
  expect(mockQuery).not.toHaveBeenCalled()
})
