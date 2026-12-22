export const plans = ["Group 1", "Group 2", "Group 3", "Group 4", "MTRS", "Other"]
export const tiers = ["Tier 1", "Tier 2"]
export const categories = ["Calculation", "Eligibility", "Service credit", "Accessibility", "Other"]
const choices = { plan: ["", ...plans], tier: ["", ...tiers], category: categories, safe: ["on"] }
type ReportFields = Record<keyof typeof choices | "details" | "email" | "source", string>
const fields = [...Object.keys(choices), "details", "email", "source"]

export function validateReport(value: unknown): string {
  if (!value || typeof value !== "object" || Array.isArray(value)) return "Invalid report."
  const data = value as ReportFields
  if (Object.keys(data).length !== fields.length ||
      fields.some(k => typeof data[k as keyof ReportFields] !== "string") ||
      Object.entries(choices).some(([k, values]) => !values.includes(data[k as keyof ReportFields]))) {
    return "Check your selections and confirm the privacy box."
  }
  const { details, source, email } = data
  if (details.trim().length < 12 || details.length > 1200) return "Describe the issue in 12 to 1,200 characters."
  if (/@|https?:|www\.|\d{7}|\d{3}[ -]\d{2}[ -]\d{4}|\d{3}\)?[ .-]?\d{3}[ .-]?\d{4}|\d{1,4}[/.\-]\d{1,2}[/.\-]\d{1,4}|[\x00-\x09\x0b\x0c\x0e-\x1f]/i.test(details)) {
    return "Remove dates, long numbers, contact information and links from the description."
  }
  if (source && (source.length > 300 || !/^https:\/\/(?:www\.)?(?:mass\.gov|mtrs\.state\.ma\.us)\/[\w./-]*(?:#page=\d+)?$/i.test(source))) {
    return "Use a public https link from Mass.gov or mtrs.state.ma.us without query parameters, or leave it blank."
  }
  if (email && (email.length > 200 || !/^[\w.+%-]+@[\w.-]+\.[a-z]{2,}$/i.test(email))) return "Check your email address or leave it blank."
  return ""
}
