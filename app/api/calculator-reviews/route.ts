import { createHash } from "node:crypto"
import { Pool } from "pg"
import { validateCalculatorReview, type CalculatorReview } from "@/lib/calculator-review"

export const runtime = "nodejs"

const reply = (status: number) => Response.json({ accepted: status === 202 }, {
  status, headers: { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" },
})

// This is a best-effort per-instance limit, not a distributed rate limit.
// No IP address or identifier derived from it is written to the review database.
const attempts = new Map<string, number>()
let windowEnd = 0
function limited(req: Request) {
  if (Date.now() >= windowEnd) {
    windowEnd = Date.now() + 600_000
    attempts.clear()
  }
  const key = createHash("sha256")
    .update(req.headers.get("x-vercel-forwarded-for") || "unknown")
    .digest("hex")
  const count = attempts.get(key) || 0
  if (count >= 5 || (!attempts.has(key) && attempts.size >= 200)) return true
  attempts.set(key, count + 1)
  return false
}

let pool: Pool | undefined
function reviewPool() {
  // Deliberately never falls back to the pension, payment or account database.
  if (!pool) {
    pool = new Pool({
      connectionString: process.env.MASSPENSION_REVIEW_DATABASE_URL,
      max: 1, connectionTimeoutMillis: 5000, idleTimeoutMillis: 10_000,
    })
    pool.on("error", () => {}) // Do not log connection details or review contents.
  }
  return pool
}

async function readJson(req: Request): Promise<{ status: number; data?: unknown }> {
  if (!req.body) return { status: 400 }
  if (Number(req.headers.get("content-length")) > 4096) return { status: 413 }
  const reader = req.body.getReader()
  let bytes = 0
  const decoder = new TextDecoder("utf-8", { fatal: true })
  let json = ""
  try {
    for (;;) {
      const { done, value } = await reader.read()
      if (done) break
      bytes += value.byteLength
      if (bytes > 4096) {
        await reader.cancel()
        return { status: 413 }
      }
      json += decoder.decode(value, { stream: true })
    }
    json += decoder.decode()
    return { status: 200, data: JSON.parse(json) }
  } catch { return { status: 400 } }
}

export async function POST(req: Request) {
  if (process.env.VERCEL_ENV !== "production" ||
      process.env.NEXT_PUBLIC_MASSPENSION_REVIEWS_ENABLED !== "true" ||
      process.env.MASSPENSION_REVIEWS_ENABLED !== "true" ||
      !process.env.MASSPENSION_REVIEW_DATABASE_URL) return reply(503)
  if (!["https://masspension.com", "https://www.masspension.com"].includes(req.headers.get("origin") || "")) return reply(403)
  if (req.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") return reply(415)
  if (limited(req)) return reply(429)
  const parsed = await readJson(req)
  if (parsed.status !== 200) return reply(parsed.status)
  if (validateCalculatorReview(parsed.data)) return reply(400)
  const data = parsed.data as CalculatorReview
  try {
    await reviewPool().query(
      `INSERT INTO masspension_reviews.calculator_reviews
        (id, rating, comment, publication_consent)
        VALUES ($1, $2, $3, $4) ON CONFLICT (id) DO NOTHING`,
      [data.id, data.rating, data.comment.trim(), data.publicationConsent],
    )
    return reply(202)
  } catch { return reply(503) } // Never log review text, connection details or provider errors.
}
