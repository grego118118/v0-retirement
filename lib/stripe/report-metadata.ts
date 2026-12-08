/**
 * Report data <-> Stripe metadata.
 *
 * A one-time report purchase needs the buyer's calculation inputs to survive the
 * redirect to Stripe and back. We stash them in the Checkout Session metadata
 * (Stripe is the record of the order, so no DB row is required). Each metadata
 * value is capped at 500 chars, so the JSON is chunked across numbered keys and
 * reassembled after payment is verified.
 */

const CHUNK_SIZE = 480
const PRODUCT_TAG = "report"
const MAX_CHUNKS = 46 // Leave room for product, chunk count, and accepted-email marker.

export function packReportData(data: unknown): Record<string, string> {
  const json = JSON.stringify(data)
  if (json.length > MAX_CHUNKS * CHUNK_SIZE) throw new Error("Report data exceeds the supported size")
  const meta: Record<string, string> = { product: PRODUCT_TAG }

  let count = 0
  for (let pos = 0; pos < json.length; pos += CHUNK_SIZE) {
    meta[`rd${count}`] = json.slice(pos, pos + CHUNK_SIZE)
    count++
  }
  meta.rdn = String(count)
  return meta
}

export function isReportSession(metadata: Record<string, string> | null | undefined): boolean {
  return !!metadata && metadata.product === PRODUCT_TAG
}

export function unpackReportData<T = any>(
  metadata: Record<string, string> | null | undefined
): T | null {
  if (!isReportSession(metadata)) return null
  const count = Number(metadata!.rdn)
  if (!Number.isInteger(count) || count < 1 || count > MAX_CHUNKS) return null

  let json = ""
  for (let i = 0; i < count; i++) {
    const chunk = metadata![`rd${i}`]
    if (typeof chunk !== "string") return null
    json += chunk
  }
  try {
    return JSON.parse(json) as T
  } catch {
    return null
  }
}
