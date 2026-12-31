export type CalculatorReview = {
  id: string
  rating: number
  comment: string
  publicationConsent: boolean
  usedCalculator: boolean
  website: string
}

const fields = ["id", "rating", "comment", "publicationConsent", "usedCalculator", "website"]
// The public form allows ordinary numbers (e.g. Group 2, Option C, three
// scenarios). Filter likely private details; free text still needs moderation.
const unsafePatterns = [
  /[\p{Sc}@]|https?:|www\.|\b\S+\.(?:com|org|net|gov|edu|io)\b|[\x00-\x08\x0b\x0c\x0e-\x1f]/iu,
  // Phone/account/SSN-like digit sequences, grouped amounts and dates.
  /\p{Nd}(?:[\p{Zs}().+\-–—/]*\p{Nd}){6,}|\p{Nd}{1,3}(?:[,.]\p{Nd}{3})+|(?:\p{Nd}{1,2}[/-]){2}\p{Nd}{2,4}/u,
  // Amounts with currency words, shorthand, or time units.
  /(?:\b(?:usd|dollars?|cents|bucks)\s*\p{Nd}|\p{Nd}\s*(?:usd|dollars?|cents|bucks|grand|k|m)\b|\p{Nd}\s*(?:\/\s*(?:mo(?:nth)?|yr|year)|per\s+(?:month|year)|monthly|annually)\b)/iu,
  /\b(?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|million|billion)\s+(?:dollars?|cents|bucks|grand)\b/i,
  // Personal amounts or identifying details even when the number is small.
  /\b(?:salary|wages?|income|compensation|pension(?:\s+(?:amount|estimate|payment))?|retirement\s+pay|allowance|phone|telephone|mobile|cell|ssn|social\s+security\s+number|employee\s+id|account\s+number|date\s+of\s+birth|dob|birthdate|my\s+age|years\s+of\s+service|service\s+credit)\s*(?:(?:is|was|were|of|at|equals?|would\s+be|came\s+to|about|around|roughly|approximately|estimated(?:\s+at)?|:|=)\s*){0,3}(?:\p{Nd}|\b(?:one|two|three|four|five|six|seven|eight|nine|ten|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|million)\b)/iu,
]

function containsLikelyPrivateDetails(comment: string): boolean {
  const normalized = comment.normalize("NFKC").replace(/\p{Cf}/gu, "")
  if (unsafePatterns.some(pattern => pattern.test(normalized))) return true
  // Four or more uninterrupted digits are ambiguous. Allow a clearly
  // contextual year for a table, chart or edition, not an unlabeled amount.
  const withoutContextualYears = normalized.replace(/\b(?:19\d{2}|20\d{2}|2100)\b(?=\s+(?:table|chart|version|guide|calculator|rules|update|rates?|edition|release|website)\b)/gi, "year")
  return /\p{Nd}{4,}/u.test(withoutContextualYears)
}

export function validateCalculatorReview(input: unknown): string {
  if (!input || typeof input !== "object" || Array.isArray(input)) return "Invalid review."
  const data = input as CalculatorReview
  if (Object.keys(data).length !== fields.length || fields.some(key => !Object.prototype.hasOwnProperty.call(data, key))) return "Invalid review fields."
  if (typeof data.id !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(data.id)) return "Invalid review."
  if (!Number.isInteger(data.rating) || data.rating < 1 || data.rating > 5) return "Select a rating from one to five."
  if (typeof data.comment !== "string" || data.comment.length > 500) return "Keep your comment to 500 characters or fewer."
  if (containsLikelyPrivateDetails(data.comment)) return "Please remove identifying numbers, financial amounts, contact information and links."
  if (typeof data.publicationConsent !== "boolean" || data.usedCalculator !== true || data.website !== "") return "Please confirm that you used the calculator."
  return ""
}
