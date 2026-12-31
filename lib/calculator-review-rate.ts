import { createHmac } from "node:crypto"
import { isIP } from "node:net"

export const REVIEW_WINDOW_MS = 600_000

// Production credentials deliberately point only to the separately named review
// database (never DATABASE_URL, the pension/Stripe store, or a preview).
export function validReviewDatabaseUrl(value?: string): boolean {
  try {
    const url = new URL(value || "")
    return ["postgres:", "postgresql:"].includes(url.protocol) &&
      url.pathname === "/masspension_reviews_only" &&
      Boolean(url.hostname && url.username && url.password) &&
      url.searchParams.getAll("sslmode").length === 1 &&
      url.searchParams.get("sslmode") === "verify-full" &&
      !url.hash &&
      Array.from(url.searchParams.keys()).every(k => ["sslmode", "channel_binding"].includes(k)) &&
      url.searchParams.getAll("channel_binding").length <= 1 &&
      (!url.searchParams.has("channel_binding") || url.searchParams.get("channel_binding") === "require")
  } catch { return false }
}

export function validReviewRateKey(value?: string): boolean {
  if (!value || !/^[A-Za-z0-9_-]{43}$/.test(value)) return false
  const bytes = Buffer.from(value, "base64url")
  return bytes.length === 32 && bytes.toString("base64url") === value
}

// IPv4 address or IPv6 /64 network; coalesce different valid IPv6 spellings
// and IPv4 mapped aliases so rotating an IPv6 interface ID does not reset quota.
function networkKey(raw: string | null): string | null {
  const ip = raw?.trim() || ""
  if (!ip || ip.includes("%") || ip.includes(",")) return null
  const kind = isIP(ip)
  if (kind === 4) return "v4:" + ip
  if (kind !== 6) return null
  const mapped = ip.replace(/(\d+\.\d+\.\d+\.\d+)$/, value => {
    const n = value.split(".").map(Number)
    return ((n[0] << 8) | n[1]).toString(16) + ":" + ((n[2] << 8) | n[3]).toString(16)
  })
  const halves = mapped.toLowerCase().split("::")
  const left = halves[0] ? halves[0].split(":") : []
  const right = halves.length === 2 && halves[1] ? halves[1].split(":") : []
  const parts = halves.length === 2
    ? [...left, ...Array(8 - left.length - right.length).fill("0"), ...right]
    : left
  if (parts.length !== 8) return null
  const words = parts.map(s => parseInt(s, 16))
  if (words.slice(0, 5).every(n => n === 0) && words[5] === 0xffff) {
    return "v4:" + [words[6] >> 8, words[6] & 255, words[7] >> 8, words[7] & 255].join(".")
  }
  return "v6:" + words.slice(0, 4).map(n => n.toString(16)).join(":")
}

export function reviewQuotaKey(headers: Headers, secret: string | undefined, now = Date.now()): { bucket: number; digest: string } | null {
  if (!validReviewRateKey(secret)) return null
  // Vercel supplies this platform header. Do not fall back to user-overridable
  // forwarding lists or "unknown"; missing/malformed identity fails closed.
  const network = networkKey(headers.get("x-vercel-forwarded-for"))
  if (!network) return null
  const bucket = Math.floor(now / REVIEW_WINDOW_MS)
  const digest = createHmac("sha256", Buffer.from(secret!, "base64url"))
    .update("masspension-review-v1:" + bucket + ":" + network)
    .digest("hex")
  return { bucket, digest }
}
