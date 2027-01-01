import { Pool } from "pg"
import { validateCalculatorReview, type CalculatorReview } from "@/lib/calculator-review"
import { reviewQuotaKey, validReviewDatabaseUrl, validReviewRateKey } from "@/lib/calculator-review-rate"

export const runtime = "nodejs"

const reply = (status: number) => Response.json({ accepted: status === 202 }, {
  status, headers: { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex", ...(status === 429 ? { "Retry-After": "600" } : {}) },
})

let pool: Pool | undefined
function reviewPool() {
  // Deliberately never falls back to the pension, payment or account database.
  if (!pool) {
    pool = new Pool({
      connectionString: process.env.MASSPENSION_REVIEW_DATABASE_URL,
      max: 1, connectionTimeoutMillis: 5000, idleTimeoutMillis: 10_000,
      ssl: { rejectUnauthorized: true }, statement_timeout: 5000, query_timeout: 7000,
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
      !validReviewDatabaseUrl(process.env.MASSPENSION_REVIEW_DATABASE_URL) ||
      !validReviewRateKey(process.env.MASSPENSION_REVIEW_RATE_KEY)) return reply(503)
  if (!["https://masspension.com", "https://www.masspension.com"].includes(req.headers.get("origin") || "")) return reply(403)
  if (req.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") return reply(415)
  const quota = reviewQuotaKey(req.headers, process.env.MASSPENSION_REVIEW_RATE_KEY)
  if (!quota) return reply(503)
  const parsed = await readJson(req)
  if (parsed.status !== 200) return reply(parsed.status)
  if (validateCalculatorReview(parsed.data)) return reply(400)
  const data = parsed.data as CalculatorReview
  try {
    // One atomic database function performs the durable per-network and
    // global quota checks together with the insert. No table grants to app.
    const result = await reviewPool().query(
      "SELECT masspension_reviews.submit_review($1::bigint, $2::text, $3::uuid, $4::smallint, $5::text, $6::boolean) AS outcome",
      [quota.bucket, quota.digest, data.id, data.rating, data.comment.trim(), data.publicationConsent],
    )
    if (result.rows[0]?.outcome === "accepted") return reply(202)
    if (result.rows[0]?.outcome === "limited") return reply(429)
    return reply(503)
  } catch { return reply(503) } // Never log review text, connection details or provider errors.
}
