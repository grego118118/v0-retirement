/**
 * Linear email check for untrusted input.
 * Avoids nested regex quantifiers that can run slowly on hostile strings.
 *
 * Matches the previous capture rule /^[^\s@]+@[^\s@]+\.[^\s@]+$/ after trim,
 * plus a 254-character cap.
 */
export function isValidEmail(value: string): boolean {
  const email = value.trim()
  if (!email || email.length > 254) return false
  if (/\s/.test(email)) return false

  const at = email.indexOf("@")
  if (at <= 0 || at !== email.lastIndexOf("@") || at === email.length - 1) return false

  const domain = email.slice(at + 1)
  // Domain needs a dot with at least one character on each side of that dot.
  return domain.length >= 3 && domain.slice(1, -1).includes(".")
}
