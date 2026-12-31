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
function request(data: unknown, origin = "https://masspension.com", type = "application/json", forwarded = "test-" + ++ip) {
  return new Request("https://masspension.com/api/calculator-reviews", {
    method: "POST",
    headers: { origin, "content-type": type, "x-vercel-forwarded-for": forwarded },
    body: JSON.stringify(data),
  })
}

beforeEach(() => {
  process.env = { ...originalEnv, VERCEL_ENV: "production", NEXT_PUBLIC_MASSPENSION_REVIEWS_ENABLED: "true", MASSPENSION_REVIEWS_ENABLED: "true", MASSPENSION_REVIEW_DATABASE_URL: "postgres://fictional.invalid/reviews" }
  mockQuery.mockResolvedValue({ rowCount: 1 })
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
  expect(mockQuery).toHaveBeenCalledWith(expect.stringContaining("ON CONFLICT (id) DO NOTHING"), [input.id, 1, input.comment, false])
  const ordinary = { ...input, comment: "Group 2 was helpful." }
  expect((await POST(request(ordinary))).status).toBe(202)
  expect(mockQuery).toHaveBeenCalledWith(expect.stringContaining("ON CONFLICT (id) DO NOTHING"), [input.id, 1, ordinary.comment, false])
})

test("database errors do not expose review details", async () => {
  mockQuery.mockRejectedValue(new Error("private information"))
  const response = await POST(request(input))
  expect(response.status).toBe(503)
  expect(await response.json()).toEqual({ accepted: false })
})

test("bounds repeated submissions per short-lived key", async () => {
  for(let i=0;i<5;i++) expect((await POST(request(input, undefined, undefined, "repeat-fixture"))).status).toBe(202)
  expect((await POST(request(input, undefined, undefined, "repeat-fixture"))).status).toBe(429)
  expect(mockQuery).toHaveBeenCalledTimes(5)
})
