import { createHash } from "node:crypto"
import { validateReport } from "../../../lib/estimate-feedback"

const reply = (status: number) => Response.json({ accepted: status === 202 }, {
  status, headers: { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" }
})

// Bound memory per function instance. Never persist addresses or report contents.
const attempts = new Map<string, number>()
let windowEnd = 0
function limited(req: Request) {
  if (Date.now() >= windowEnd) {
    windowEnd = Date.now() + 600000
    attempts.clear()
  }
  const key = createHash("sha256").update(req.headers.get("x-vercel-forwarded-for") || req.headers.get("x-real-ip") || "unknown").digest("hex")
  const count = attempts.get(key) || 0
  if (count >= 5 || attempts.size >= 200) return true
  attempts.set(key, count + 1)
  return false
}

export async function POST(req: Request) {
  if (process.env.VERCEL_ENV !== "production" || !process.env.RESEND_API_KEY) return reply(503)
  if (!["https://masspension.com", "https://www.masspension.com"].includes(req.headers.get("origin") || "")) return reply(403)
  if (req.headers.get("content-type")?.split(";")[0] !== "application/json") return reply(415)
  const size = Number(req.headers.get("content-length"))
  if (!size || size > 8192) return reply(413)
  const data = await req.json().catch(() => null)
  if (validateReport(data)) return reply(400)
  if (limited(req)) return reply(429)
  const { category, plan, tier, details, source, email } = data
  const message = {
    from: "MassPension <noreply@masspension.com>",
    to: ["hello@gowebautomations.com"],
    subject: ["MassPension", category, plan, tier].filter(Boolean).join(" | "),
    text: ["Visitor report (unverified)", details, "Official reference: " + (source || "None"), "Contact: " + (email || "Anonymous")].join("\n\n"),
    ...(email ? { reply_to: email } : {})
  }
  try {
    const id = createHash("sha256").update(JSON.stringify(message) + Math.floor(Date.now() / 600000)).digest("hex")
    const result = await fetch("https://api.resend.com/emails", {
      method: "POST", redirect: "error", signal: AbortSignal.timeout(8000),
      headers: { Authorization: "Bearer " + process.env.RESEND_API_KEY, "Content-Type": "application/json", "Idempotency-Key": "ma-feedback-" + id },
      body: JSON.stringify(message)
    })
    if (result.ok && (await result.json())?.id) return reply(202)
  } catch { /* Keep provider errors and visitor data out of logs. */ }
  return reply(502)
}
