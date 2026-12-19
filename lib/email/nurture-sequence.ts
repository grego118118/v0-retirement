/**
 * Post-calculation and confirmed-checklist nurture sequence.
 *
 * Five emails that move a calculator lead or confirmed checklist subscriber
 * toward the $39 Complete Retirement Report and, later, Premium. Each is gated
 * by a day offset from signup and tagged so the drip cron never resends one.
 * Sending replaces {{email}} and fills estimate, heading, and footer copy from
 * saved calculator figures when they exist.
 */

const BASE_URL = "https://www.masspension.com"

/**
 * Go-live cutoff for the nurture sequence. Only leads whose `subscribedAt` is on
 * or after this date are enrolled — this prevents back-blasting contacts who
 * existed before the sequence launched (e.g. an older subscriber who later
 * re-engages via the calculator, whose `subscribedAt` predates go-live).
 *
 * Defaults to the launch date; override with the NURTURE_START_DATE env var
 * (ISO format, e.g. "2026-07-08") if you deploy later and want a different floor.
 */
export const NURTURE_START_DATE = new Date(
  process.env.NURTURE_START_DATE || "2026-07-08T00:00:00Z"
)

export const ESTIMATE_PREF_PREFIX = "est_"

export interface SavedEstimate {
  annualPension?: number
  monthlyPension?: number
  group?: string
  retirementAge?: number
  yearsOfService?: number
}

function layout(bodyHtml: string, opts: { previewText?: string } = {}): string {
  return `
  <!DOCTYPE html>
  <html lang="en">
  <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
  <body style="margin:0;padding:0;background:#f1f5f9;font-family:'Segoe UI',Tahoma,Geneva,Verdana,sans-serif;color:#1f2937;">
    ${opts.previewText ? `<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${opts.previewText}</div>` : ""}
    <table width="100%" cellpadding="0" cellspacing="0" style="background:#f1f5f9;padding:24px 12px;">
      <tr><td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,0.08);">
          <tr><td style="background:#0f172a;padding:20px 28px;">
            <span style="color:#ffffff;font-size:18px;font-weight:700;">Mass Pension</span>
            <span style="color:#93c5fd;font-size:13px;"> · Massachusetts Retirement</span>
          </td></tr>
          <tr><td style="padding:28px;">${bodyHtml}</td></tr>
          <tr><td style="padding:20px 28px;border-top:1px solid #e5e7eb;">
            <p style="color:#6b7280;font-size:12px;line-height:1.6;margin:0;">
              {{nurtureFooterReason}}
              Independent tool — not affiliated with the Commonwealth of Massachusetts or the MSRB. Estimates only.<br>
              <a href="${BASE_URL}/api/newsletter/unsubscribe?email={{email}}" style="color:#2563eb;">Unsubscribe</a> ·
              <a href="${BASE_URL}" style="color:#2563eb;">masspension.com</a>
            </p>
          </td></tr>
        </table>
      </td></tr>
    </table>
  </body></html>`
}

function button(href: string, label: string): string {
  return `<a href="${href}" style="background:#2563eb;color:#ffffff;padding:12px 24px;text-decoration:none;border-radius:6px;display:inline-block;font-weight:600;">${label}</a>`
}

function secondaryButton(href: string, label: string): string {
  return `<a href="${href}" style="background:#0f172a;color:#ffffff;padding:12px 24px;text-decoration:none;border-radius:6px;display:inline-block;font-weight:600;">${label}</a>`
}

export function nurtureUrl(path: string, campaign: string): string {
  const url = new URL(path, BASE_URL)
  url.searchParams.set("utm_source", "email")
  url.searchParams.set("utm_medium", "nurture")
  url.searchParams.set("utm_campaign", campaign)
  return url.toString()
}

function formatMoney(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount)
}

function parsePrefNumber(value: string | undefined): number | undefined {
  if (!value) return undefined
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : undefined
}

export function estimatePreferencesFromResults(results: SavedEstimate = {}): string[] {
  const prefs: string[] = []
  if (typeof results.annualPension === "number" && Number.isFinite(results.annualPension)) {
    prefs.push(`est_annual:${Math.round(results.annualPension)}`)
  }
  if (typeof results.monthlyPension === "number" && Number.isFinite(results.monthlyPension)) {
    prefs.push(`est_monthly:${Math.round(results.monthlyPension)}`)
  }
  if (typeof results.retirementAge === "number" && Number.isFinite(results.retirementAge)) {
    prefs.push(`est_age:${Math.round(results.retirementAge)}`)
  }
  if (typeof results.yearsOfService === "number" && Number.isFinite(results.yearsOfService)) {
    prefs.push(`est_yos:${results.yearsOfService}`)
  }
  if (typeof results.group === "string" && results.group.trim()) {
    prefs.push(`est_group:${encodeURIComponent(results.group.trim())}`)
  }
  return prefs
}

export function mergeEstimatePreferences(existing: string[], results: SavedEstimate = {}): string[] {
  const kept = existing.filter((pref) => !pref.startsWith(ESTIMATE_PREF_PREFIX))
  return [...kept, ...estimatePreferencesFromResults(results)]
}

export function parseEstimatePreferences(preferences: string[] = []): SavedEstimate {
  const read = (key: string) => {
    const match = preferences.find((pref) => pref.startsWith(`${key}:`))
    return match ? match.slice(key.length + 1) : undefined
  }
  const groupRaw = read("est_group")
  let group: string | undefined
  if (groupRaw) {
    try {
      group = decodeURIComponent(groupRaw)
    } catch {
      group = groupRaw
    }
  }
  return {
    annualPension: parsePrefNumber(read("est_annual")),
    monthlyPension: parsePrefNumber(read("est_monthly")),
    retirementAge: parsePrefNumber(read("est_age")),
    yearsOfService: parsePrefNumber(read("est_yos")),
    group,
  }
}

export function renderEstimateBlock(estimate: SavedEstimate): string {
  const hasNumbers =
    typeof estimate.annualPension === "number" || typeof estimate.monthlyPension === "number"

  if (!hasNumbers) {
    return `
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:16px 18px;margin:0 0 20px;">
        <p style="margin:0 0 10px;font-weight:700;color:#0f172a;">No saved estimate on this email yet</p>
        <p style="margin:0;line-height:1.7;">Run the free
        <a href="${nurtureUrl("/calculator", "calc_drip_estimate")}" style="color:#2563eb;">state calculator</a>
        or the
        <a href="${nurtureUrl("/teachers", "calc_drip_estimate")}" style="color:#2563eb;">MTRS teacher calculator</a>
        to see your monthly pension. The <strong>$39 Complete Retirement Report</strong> then turns that estimate into a
        printable Option A/B/C comparison for your retirement board.</p>
      </div>`
  }

  const rows = [
    typeof estimate.monthlyPension === "number"
      ? `<tr><td style="padding:6px 0;color:#64748b;">Monthly pension</td><td style="padding:6px 0;text-align:right;font-weight:700;">${formatMoney(estimate.monthlyPension)}</td></tr>`
      : "",
    typeof estimate.annualPension === "number"
      ? `<tr><td style="padding:6px 0;color:#64748b;">Annual pension</td><td style="padding:6px 0;text-align:right;font-weight:700;">${formatMoney(estimate.annualPension)}</td></tr>`
      : "",
    estimate.group
      ? `<tr><td style="padding:6px 0;color:#64748b;">Group</td><td style="padding:6px 0;text-align:right;font-weight:600;">${escapeHtml(estimate.group)}</td></tr>`
      : "",
    typeof estimate.retirementAge === "number"
      ? `<tr><td style="padding:6px 0;color:#64748b;">Retirement age</td><td style="padding:6px 0;text-align:right;font-weight:600;">${estimate.retirementAge}</td></tr>`
      : "",
    typeof estimate.yearsOfService === "number"
      ? `<tr><td style="padding:6px 0;color:#64748b;">Years of service</td><td style="padding:6px 0;text-align:right;font-weight:600;">${estimate.yearsOfService}</td></tr>`
      : "",
  ].join("")

  return `
    <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:16px 18px;margin:0 0 20px;">
      <p style="margin:0 0 10px;font-weight:700;color:#0f172a;">Your saved estimate</p>
      <table width="100%" cellpadding="0" cellspacing="0">${rows}</table>
      <p style="margin:10px 0 0;font-size:13px;color:#64748b;line-height:1.6;">Estimate only, before taxes and COLA. Your retirement board sets the official benefit.</p>
    </div>`
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] ?? char
  )
}

export function hasSavedEstimate(preferences: string[] = []): boolean {
  const estimate = parseEstimatePreferences(preferences)
  return typeof estimate.annualPension === "number" || typeof estimate.monthlyPension === "number"
}

function nurtureHeading(hasEstimate: boolean): string {
  return hasEstimate
    ? "Here is the estimate you asked us to keep"
    : "Turn the checklist into numbers for your board meeting"
}

function nurtureIntro(hasEstimate: boolean): string {
  if (hasEstimate) {
    return `You ran the free calculator and asked us to email the result. Those figures are below so you can
      compare them with a spouse, a union rep, or your own notes.`
  }
  return `You asked for the free Massachusetts retirement checklist. The next step is a pension estimate from the
      <a href="${nurtureUrl("/calculator", DAY1)}" style="color:#2563eb;">state calculator</a> or the
      <a href="${nurtureUrl("/teachers", DAY1)}" style="color:#2563eb;">MTRS teacher calculator</a>.
      The <strong>$39 Complete Retirement Report</strong> then compares Options A, B, and C from that run.`
}

function nurtureFooterReason(preferences: string[] = []): string {
  if (hasSavedEstimate(preferences) || preferences.includes("calculator-results")) {
    return "You're receiving this because you used the free Massachusetts pension calculator at masspension.com."
  }
  return "You're receiving this because you asked for the Massachusetts retirement checklist at masspension.com."
}

export function personalizeNurtureHtml(
  html: string,
  opts: { email: string; preferences?: string[] } = { email: "" }
): string {
  const preferences = opts.preferences ?? []
  const estimate = parseEstimatePreferences(preferences)
  const saved = hasSavedEstimate(preferences)
  return html
    .replace(/\{\{estimateBlock\}\}/g, renderEstimateBlock(estimate))
    .replace(/\{\{nurtureHeading\}\}/g, nurtureHeading(saved))
    .replace(/\{\{nurtureIntro\}\}/g, nurtureIntro(saved))
    .replace(/\{\{nurtureFooterReason\}\}/g, nurtureFooterReason(preferences))
    .replace(/\{\{email\}\}/g, encodeURIComponent(opts.email))
}

export interface NurtureEmail {
  /** Sequence tag stored in subscriber.preferences to prevent resends. */
  tag: string
  /** Days after signup this email becomes eligible to send. */
  dayOffset: number
  subject: string
  html: string
}

const DAY1 = "calc_drip_day1"
const DAY3 = "calc_drip_day3"
const DAY6 = "calc_drip_day6"
const DAY9 = "calc_drip_day9"
const DAY13 = "calc_drip_day13"

export const NURTURE_SEQUENCE: NurtureEmail[] = [
  {
    tag: "nurture-1",
    dayOffset: 1,
    subject: "Your Massachusetts pension estimate, saved",
    html: layout(
      `
      <h1 style="font-size:22px;color:#0f172a;margin:0 0 16px;">{{nurtureHeading}}</h1>
      <p style="line-height:1.7;">{{nurtureIntro}}</p>
      {{estimateBlock}}
      <p style="line-height:1.7;">The free screen shows the option you selected. It does not yet line up Option A, B, and C
      side by side, apply the survivor math, or turn the result into a PDF for your retirement board appointment.</p>
      <p style="margin:24px 0;">${button(nurtureUrl("/checklist", DAY1), "Open the free MA retirement checklist")}</p>
      <p style="line-height:1.7;">Need a fresh run? Use the <a href="${nurtureUrl("/calculator", DAY1)}" style="color:#2563eb;">state calculator</a>
      or the <a href="${nurtureUrl("/teachers", DAY1)}" style="color:#2563eb;">MTRS teacher calculator</a>.</p>
      <p style="line-height:1.7;color:#475569;"><strong>P.S.</strong> If you want the full comparison as a printable PDF, the
      <a href="${nurtureUrl("/calculator", DAY1)}" style="color:#2563eb;">$39 Complete Retirement Report</a> uses the same numbers
      from your calculation. Recalculate, then choose the report on the results screen.</p>
      `,
      { previewText: "Your Massachusetts pension estimate or a free calculator run, plus the checklist." }
    ),
  },
  {
    tag: "nurture-2",
    dayOffset: 3,
    subject: "Option A vs B vs C: the survivor math you cannot undo",
    html: layout(
      `
      <h1 style="font-size:22px;color:#0f172a;margin:0 0 16px;">One choice, locked in for life</h1>
      <p style="line-height:1.7;">At retirement you choose how your pension pays out — and the decision is <strong>permanent</strong>:</p>
      <ul style="line-height:1.8;color:#374151;">
        <li><strong>Option A</strong> — the full amount, but payments stop when you die.</li>
        <li><strong>Option B</strong> — about 1% less; returns any remaining contributions to your beneficiary.</li>
        <li><strong>Option C</strong> — a reduction based on both ages, then 66.67% continues to your survivor for life.</li>
      </ul>
      <p style="line-height:1.7;">Teachers use the published MTRS Option C table, which is not the same as the state Group 1 factors.
      If you have a spouse, Option C can protect household income for decades — or it can be an unnecessary reduction if they
      have their own strong benefits. The only way to know is to see all three options with your ages.</p>
      <p style="line-height:1.7;">The <strong>$39 Complete Retirement Report (Instant PDF)</strong> compares Options A, B, and C
      with survivor math, lifetime totals, and break-even ages from your calculation.</p>
      <p style="margin:24px 0;">${button(nurtureUrl("/calculator", DAY3), "Get my $39 Complete Retirement Report")}</p>
      <p style="line-height:1.7;">Massachusetts teacher? Start from the <a href="${nurtureUrl("/teachers", DAY3)}" style="color:#2563eb;">MTRS calculator</a> so Option C uses the teacher table.</p>
      `,
      { previewText: "Your pension option is permanent — compare A, B, and C with your numbers." }
    ),
  },
  {
    tag: "nurture-3",
    dayOffset: 6,
    subject: "The $13,000 COLA cap — and Social Security after WEP/GPO repeal",
    html: layout(
      `
      <h1 style="font-size:22px;color:#0f172a;margin:0 0 16px;">Two income rules that change the plan</h1>
      <p style="line-height:1.7;">Massachusetts applies a <strong>3% cost-of-living adjustment</strong> each year — but only to the
      <strong>first $13,000</strong> of your pension. That caps the annual increase at about <strong>$390 ($32.50/month)</strong>,
      and only if the Legislature grants the COLA that year. Every dollar above $13,000 stays flat.</p>
      <p style="line-height:1.7;">Social Security is the other half. With WEP and GPO repealed under the Social Security Fairness Act,
      many Massachusetts public employees now receive the Social Security they earned from other work, or a spouse's benefit,
      without those old offsets. That restored income can change when you claim, and it can change your tax bill.</p>
      <p style="line-height:1.7;">The free calculator estimates the pension. The <strong>$39 Complete Retirement Report</strong>
      turns your Option A/B/C comparison and COLA illustration into a PDF you can keep. Pair it with the free
      <a href="${nurtureUrl("/social-security", DAY6)}" style="color:#2563eb;">Social Security</a> and
      <a href="${nurtureUrl("/resources/cola", DAY6)}" style="color:#2563eb;">COLA</a> pages when you plan claiming and spending.</p>
      <p style="margin:24px 0;">${button(nurtureUrl("/calculator", DAY6), "Get my $39 Complete Retirement Report")}</p>
      `,
      { previewText: "COLA stops at $13,000. Restored Social Security can change the rest of the plan." }
    ),
  },
  {
    tag: "nurture-4",
    dayOffset: 9,
    subject: "Your retirement board checklist — and the PDF to take with you",
    html: layout(
      `
      <h1 style="font-size:22px;color:#0f172a;margin:0 0 16px;">File on time, with the right papers</h1>
      <p style="line-height:1.7;">Most Massachusetts retirements are won or lost in the year before the last day: the MSRB or MTRS
      application, the Option A/B/C election, health insurance, and any service buyback. The free checklist walks that
      timeline at 1 year, 6 months, and 90 days.</p>
      <p style="line-height:1.7;">Bring numbers, not guesses, to the board appointment. The <strong>$39 one-time Complete Retirement Report</strong> is a printable PDF of your estimate, Options A/B/C with survivor math, and lifetime totals. If you want to rerun ages, salaries, and claiming dates as often as you like, Premium is <strong>$6.99/month</strong>.</p>
      <p style="margin:24px 0 12px;">${button(nurtureUrl("/calculator", DAY9), "Get the $39 report for my board meeting")}</p>
      <p style="margin:0 0 24px;">${secondaryButton(nurtureUrl("/pricing", DAY9), "See Premium at $6.99/month")}</p>
      <p style="line-height:1.7;"><a href="${nurtureUrl("/checklist", DAY9)}" style="color:#2563eb;">Read the free retirement checklist</a></p>
      `,
      { previewText: "A board-meeting PDF for $39 once, or Premium if you want unlimited scenarios." }
    ),
  },
  {
    tag: "nurture-5",
    dayOffset: 13,
    subject: "One PDF, or Premium if you want to keep modeling",
    html: layout(
      `
      <h1 style="font-size:22px;color:#0f172a;margin:0 0 16px;">Pick the tool that matches the decision</h1>
      <p style="line-height:1.7;">Over the past couple of weeks we covered pension estimates, Options A/B/C, COLA and Social
      Security, and the filing timeline. Two paid options sit on top of the free calculator:</p>
      <ul style="line-height:1.8;color:#374151;">
        <li><strong>$39 Complete Retirement Report</strong> — one-time Instant PDF of your calculation: Options A, B, and C
        with survivor math, lifetime totals, break-even ages, and a printable copy for your records.</li>
        <li><strong>Premium at $6.99/month or $69.99/year</strong> — unlimited scenario modeling, Social Security optimization,
        tax-aware planning tools, and downloadable reports while you subscribe. 30-day money-back guarantee.</li>
      </ul>
      <p style="line-height:1.7;">If you already know your retirement date and mainly need the comparison in writing, start with the
      $39 report. If you are still testing ages and claiming dates, Premium is the better fit.</p>
      <p style="margin:24px 0 12px;">${button(nurtureUrl("/calculator", DAY13), "Get the $39 Complete Retirement Report")}</p>
      <p style="margin:0 0 24px;">${secondaryButton(nurtureUrl("/pricing", DAY13), "Compare Premium plans")}</p>
      `,
      { previewText: "$39 once for the PDF, or $6.99/month if you want to keep modeling." }
    ),
  },
]
