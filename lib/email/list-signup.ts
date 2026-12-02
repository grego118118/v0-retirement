/**
 * Checklist + COLA-alert list signup.
 *
 * Storage is the existing NewsletterSubscriber model (table
 * newsletter_subscribers). Confirmed members carry the same "cola-alerts"
 * preference the calculator results screen and the admin COLA sender already
 * use, plus "checklist". No new table.
 *
 * A brand-new address is stored inactive with a confirm:<token> preference
 * and receives one confirmation email. The COLA segment (isActive + cola-alerts)
 * does not include them until they click that link. An address already in the
 * table is never emailed.
 */

export const SIGNUP_SOURCES = ["blog_post", "cola_guide", "teachers", "checklist"] as const
export type SignupSource = (typeof SIGNUP_SOURCES)[number]

export const PREF_COLA = "cola-alerts"
export const PREF_CHECKLIST = "checklist"
export const CONFIRM_PREFIX = "confirm:"

export interface SignupRecord {
  isActive: boolean
  unsubscribedAt?: Date | null
  preferences?: string[] | null
  source?: string | null
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase()
}

export function isValidEmail(email: string): boolean {
  return email.length <= 254 && EMAIL_PATTERN.test(email)
}

export function sanitizeSource(source: unknown): SignupSource {
  if (typeof source === "string" && (SIGNUP_SOURCES as readonly string[]).includes(source)) {
    return source as SignupSource
  }
  return "checklist"
}

export function readConfirmToken(preferences: string[] | null | undefined): string | null {
  const entry = (preferences ?? []).find((pref) => pref.startsWith(CONFIRM_PREFIX))
  if (!entry) return null
  const token = entry.slice(CONFIRM_PREFIX.length)
  return token.length > 0 ? token : null
}

export function withPendingConfirm(preferences: string[] | null | undefined, token: string): string[] {
  const kept = (preferences ?? []).filter((pref) => !pref.startsWith(CONFIRM_PREFIX))
  return [...kept, `${CONFIRM_PREFIX}${token}`]
}

/** Preferences after a confirmed opt-in. Drops any one-time confirm token. */
export function confirmPreferences(preferences: string[] | null | undefined): string[] {
  const prefs = (preferences ?? []).filter((pref) => !pref.startsWith(CONFIRM_PREFIX))
  if (!prefs.includes(PREF_COLA)) prefs.push(PREF_COLA)
  if (!prefs.includes(PREF_CHECKLIST)) prefs.push(PREF_CHECKLIST)
  return prefs
}

export function isFullySubscribed(subscriber: SignupRecord | null | undefined): boolean {
  if (!subscriber?.isActive) return false
  const prefs = subscriber.preferences ?? []
  return prefs.includes(PREF_COLA) && prefs.includes(PREF_CHECKLIST)
}

/**
 * A row we created for this flow that has not been confirmed and has never
 * been on another list. Resending the confirmation to this address is part of
 * signup, not a send to the existing contact list.
 */
export function isPendingSignup(subscriber: SignupRecord | null | undefined): boolean {
  if (!subscriber || subscriber.isActive || subscriber.unsubscribedAt) return false
  const rest = (subscriber.preferences ?? []).filter((pref) => !pref.startsWith(CONFIRM_PREFIX))
  return rest.length === 0
}

export function siteBaseUrl(): string {
  const raw = process.env.NEXTAUTH_URL || "https://www.masspension.com"
  return raw.replace(/\/$/, "")
}

export function tokensMatch(stored: string | null, provided: string | null): boolean {
  if (!stored || !provided) return false
  const left = Buffer.from(stored)
  const right = Buffer.from(provided)
  if (left.length !== right.length) return false
  // Constant-time compare without pulling timingSafeEqual into a length mismatch.
  let diff = 0
  for (let i = 0; i < left.length; i++) diff |= left[i] ^ right[i]
  return diff === 0
}
