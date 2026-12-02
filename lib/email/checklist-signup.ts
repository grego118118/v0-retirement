/**
 * Checklist / COLA-alert signup helpers.
 *
 * Subscribers live in the existing `newsletter_subscribers` table
 * (Prisma `NewsletterSubscriber`). Source is the existing `source` column.
 * Retirement group and target year fit the existing `preferences String[]`
 * (the same place `cola-alerts` already lives), so no migration is required.
 *
 * Welcome email reuses Resend, same as `/api/newsletter/subscribe`. It sends
 * only in production unless EMAIL_SEND_IN_NON_PRODUCTION=true. That flag is
 * optional — preview and local dev stay silent when it is unset, even if
 * RESEND_API_KEY is present.
 */

export const CHECKLIST_SOURCES = [
  "blog",
  "teachers",
  "calculator-results",
  "retirement-checklist",
] as const

export type ChecklistSource = (typeof CHECKLIST_SOURCES)[number]

export const SIGNUP_GROUPS = ["1", "2", "3", "4", "teacher"] as const

export type SignupGroup = (typeof SIGNUP_GROUPS)[number]

export const CHECKLIST_TAG = "checklist"
export const COLA_ALERTS_TAG = "cola-alerts"
export const GROUP_TAG_PREFIX = "group:"
export const YEAR_TAG_PREFIX = "retire-year:"
export const SOURCE_TAG_PREFIX = "src:"

export const CHECKLIST_URL = "https://www.masspension.com/retirement-checklist"
export const CHECKLIST_EMAIL_URL = `${CHECKLIST_URL}?view=checklist`

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const MIN_RETIREMENT_YEAR = 2024
const MAX_RETIREMENT_YEAR = 2075

export interface ParsedChecklistSignup {
  email: string
  /** Set only for the checklist form. Homepage newsletter leaves this null. */
  checklist: boolean
  source: ChecklistSource | null
  group: SignupGroup | null
  retirementYear: number | null
}

export function normalizeSignupGroup(value: unknown): SignupGroup | null {
  if (typeof value !== "string") return null
  const v = value.trim().toLowerCase()
  if (!v) return null
  if (v === "teacher" || v === "mtrs" || v.includes("teacher") || v.includes("mtrs")) {
    return "teacher"
  }
  if (/^[1-4]$/.test(v)) return v as SignupGroup
  const match = v.match(/^group[_\s-]?([1-4])$/)
  if (match) return match[1] as SignupGroup
  return null
}

export function normalizeRetirementYear(value: unknown): number | null {
  if (value === undefined || value === null || value === "") return null
  const year = typeof value === "number" ? value : Number(String(value).trim())
  if (!Number.isInteger(year)) return null
  if (year < MIN_RETIREMENT_YEAR || year > MAX_RETIREMENT_YEAR) return null
  return year
}

export function isChecklistSource(value: string): value is ChecklistSource {
  return (CHECKLIST_SOURCES as readonly string[]).includes(value)
}

/**
 * Parse a subscribe-route body.
 * A body without `checklist: true` is the existing homepage newsletter signup.
 */
export function parseChecklistSignup(
  body: unknown
): { ok: true; value: ParsedChecklistSignup } | { ok: false; error: string } {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Valid email address is required" }
  }

  const raw = body as Record<string, unknown>
  const email = typeof raw.email === "string" ? raw.email.trim() : ""
  if (!email || !EMAIL_RE.test(email) || email.length > 254) {
    return { ok: false, error: "Valid email address is required" }
  }

  const checklist = raw.checklist === true
  if (!checklist) {
    return {
      ok: true,
      value: { email, checklist: false, source: null, group: null, retirementYear: null },
    }
  }

  const sourceRaw = typeof raw.source === "string" ? raw.source.trim() : ""
  if (!isChecklistSource(sourceRaw)) {
    return { ok: false, error: "A valid signup source is required" }
  }

  const groupProvided = raw.group !== undefined && raw.group !== null && raw.group !== ""
  const group = groupProvided ? normalizeSignupGroup(raw.group) : null
  if (groupProvided && !group) {
    return { ok: false, error: "Retirement group must be 1, 2, 3, 4, or teacher" }
  }

  const yearProvided =
    raw.retirementYear !== undefined && raw.retirementYear !== null && raw.retirementYear !== ""
  const retirementYear = yearProvided ? normalizeRetirementYear(raw.retirementYear) : null
  if (yearProvided && retirementYear === null) {
    return { ok: false, error: "Target retirement year is not valid" }
  }

  return {
    ok: true,
    value: { email, checklist: true, source: sourceRaw, group, retirementYear },
  }
}

/**
 * Merge checklist tags into the existing preferences array.
 * Replaces a previous group or year tag so a subscriber has one of each.
 */
export function applyChecklistPreferences(
  existing: string[] | null | undefined,
  parsed: ParsedChecklistSignup
): string[] {
  let next = [...(existing ?? [])]

  const ensure = (tag: string) => {
    if (!next.includes(tag)) next = [...next, tag]
  }

  if (parsed.checklist) {
    ensure(CHECKLIST_TAG)
    ensure(COLA_ALERTS_TAG)
  }

  if (parsed.group) {
    next = next.filter((tag) => !tag.startsWith(GROUP_TAG_PREFIX))
    next.push(`${GROUP_TAG_PREFIX}${parsed.group}`)
  }

  if (parsed.retirementYear) {
    next = next.filter((tag) => !tag.startsWith(YEAR_TAG_PREFIX))
    next.push(`${YEAR_TAG_PREFIX}${parsed.retirementYear}`)
  }

  if (parsed.source) {
    ensure(`${SOURCE_TAG_PREFIX}${parsed.source}`)
  }

  return next
}

export type WelcomeEmailMode = "production" | "opt-in" | "skipped"

/**
 * Production (VERCEL_ENV=production, or NODE_ENV=production off Vercel) sends
 * when Resend is configured. Preview, Vercel development, local dev, and tests
 * do not send unless EMAIL_SEND_IN_NON_PRODUCTION=true.
 */
export function welcomeEmailMode(env: NodeJS.ProcessEnv = process.env): WelcomeEmailMode {
  if (!env.RESEND_API_KEY) return "skipped"
  if (env.EMAIL_SEND_IN_NON_PRODUCTION === "true") return "opt-in"
  if (env.VERCEL_ENV === "preview" || env.VERCEL_ENV === "development") return "skipped"
  if (env.NODE_ENV === "development" || env.NODE_ENV === "test") return "skipped"
  if (env.VERCEL_ENV === "production") return "production"
  if (env.NODE_ENV === "production") return "production"
  return "skipped"
}

export function shouldSendWelcomeEmail(env: NodeJS.ProcessEnv = process.env): boolean {
  return welcomeEmailMode(env) !== "skipped"
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
}

export function buildWelcomeEmail(email: string, checklist: boolean): { subject: string; html: string } {
  const safeEmail = escapeHtml(email)
  const unsubscribe = `https://www.masspension.com/api/newsletter/unsubscribe?email=${encodeURIComponent(email)}`
  const subject = checklist
    ? "Your free Massachusetts Retirement Checklist"
    : "Welcome to Mass Pension Updates!"

  const intro = checklist
    ? `<p>You're on the list for Massachusetts COLA and pension-law alerts, and your free retirement checklist is ready.</p>`
    : `<p>Thank you for subscribing. You'll get Massachusetts retirement planning notes, COLA updates, and new calculator resources.</p>
       <ul style="color: #374151; line-height: 1.6;">
         <li>Monthly retirement planning tips</li>
         <li>Massachusetts COLA and benefit updates</li>
         <li>New calculator features</li>
       </ul>`

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #1f2937;">
      <h1 style="color: #1e3a8a; font-size: 22px;">Mass Pension</h1>
      ${intro}
      <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h2 style="color: #0f172a; font-size: 18px; margin-top: 0;">Free MA Retirement Checklist</h2>
        <p style="line-height: 1.6;">When to file with the MSRB, MTRS, or your local board; documents; Option A/B/C; buybacks; GIC health insurance; and the Social Security WEP/GPO repeal. Confirm anything that applies to you on the official sites linked in the checklist.</p>
        <a href="${CHECKLIST_EMAIL_URL}"
           style="background: #1d4ed8; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; font-weight: 600;">
          Open your checklist
        </a>
      </div>
      <p style="line-height: 1.6;">We'll email you when there is a real development on the COLA base bills (H.2812 / S.1817) or another Massachusetts pension-law change. This is an independent planning tool, not the Commonwealth, the MSRB, or the MTRS.</p>
      <p style="color: #6b7280; font-size: 13px; line-height: 1.6;">
        You can unsubscribe in one click:
        <a href="${unsubscribe}" style="color: #1d4ed8;">Unsubscribe ${safeEmail}</a>.
        We never sell or share your email address.
      </p>
      <p style="color: #6b7280; font-size: 12px;">
        Mass Pension · <a href="https://www.masspension.com" style="color: #1d4ed8;">masspension.com</a>
      </p>
    </div>
  `

  return { subject, html }
}
