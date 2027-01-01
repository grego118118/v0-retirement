/**
 * Linear email check for untrusted input.
 * Avoids nested regex quantifiers that can run slowly on hostile strings.
 */
export function isValidEmail(value: string): boolean {
  const email = value.trim()
  if (!email || email.length > 254) return false
  if (/\s/.test(email)) return false

  const at = email.indexOf("@")
  if (at <= 0 || at !== email.lastIndexOf("@") || at === email.length - 1) return false

  const local = email.slice(0, at)
  const domain = email.slice(at + 1)
  if (!local || !domain || domain.startsWith(".") || domain.endsWith(".") || !domain.includes(".")) {
    return false
  }
  return true
}
