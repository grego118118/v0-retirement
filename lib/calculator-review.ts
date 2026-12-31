export type CalculatorReview = {
  id: string
  rating: number
  comment: string
  publicationConsent: boolean
  usedCalculator: boolean
  website: string
}

const fields = ["id", "rating", "comment", "publicationConsent", "usedCalculator", "website"]
const unsafe = /[\p{N}\p{Sc}@]|https?:|www\.|\b\S+\.(?:com|org|net|gov|edu|io)\b|[\x00-\x08\x0b\x0c\x0e-\x1f]/iu

export function validateCalculatorReview(input: unknown): string {
  if (!input || typeof input !== "object" || Array.isArray(input)) return "Invalid review."
  const data = input as CalculatorReview
  if (Object.keys(data).length !== fields.length || fields.some(key => !Object.prototype.hasOwnProperty.call(data, key))) return "Invalid review fields."
  if (typeof data.id !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(data.id)) return "Invalid review."
  if (!Number.isInteger(data.rating) || data.rating < 1 || data.rating > 5) return "Select a rating from one to five."
  if (typeof data.comment !== "string" || data.comment.length > 500) return "Keep your comment to 500 characters or fewer."
  if (unsafe.test(data.comment.normalize("NFKC"))) return "Please remove numbers, financial amounts, contact information and links."
  if (typeof data.publicationConsent !== "boolean" || data.usedCalculator !== true || data.website !== "") return "Please confirm that you used the calculator."
  return ""
}
