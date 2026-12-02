/**
 * Emails for the checklist + COLA-alert signup.
 * Both include a working unsubscribe link. Only the address that just signed
 * up (or just confirmed) is a recipient — callers must not pass a list.
 */

import { CHECKLIST_DISCLAIMER, CHECKLIST_PHASES } from "@/lib/content/retirement-checklist"

export interface EmailContent {
  subject: string
  html: string
  text: string
}

export interface ConfirmEmailInput {
  email: string
  confirmUrl: string
  unsubscribeUrl: string
  checklistUrl: string
}

export interface ChecklistEmailInput {
  email: string
  unsubscribeUrl: string
  checklistUrl: string
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
}

function layout(bodyHtml: string, unsubscribeUrl: string, email: string): string {
  const safeEmail = escapeHtml(email)
  const safeUnsub = escapeHtml(unsubscribeUrl)
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#f1f5f9;font-family:'Segoe UI',Tahoma,Geneva,Verdana,sans-serif;color:#1f2937;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f1f5f9;padding:24px 12px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden;">
        <tr><td style="background:#0f172a;padding:20px 28px;">
          <span style="color:#ffffff;font-size:18px;font-weight:700;">Mass Pension</span>
          <span style="color:#93c5fd;font-size:13px;"> · Massachusetts Retirement</span>
        </td></tr>
        <tr><td style="padding:28px;">${bodyHtml}</td></tr>
        <tr><td style="padding:20px 28px;border-top:1px solid #e5e7eb;">
          <p style="color:#6b7280;font-size:12px;line-height:1.6;margin:0;">
            This message was sent to ${safeEmail} because you asked for the Massachusetts retirement checklist
            and COLA bill alerts at masspension.com. Independent tool — not affiliated with the Commonwealth,
            the MSRB, the MTRS, or the GIC.<br>
            <a href="${safeUnsub}" style="color:#2563eb;">Unsubscribe</a> ·
            <a href="https://www.masspension.com/checklist" style="color:#2563eb;">Read the checklist</a>
          </p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`
}

function button(href: string, label: string): string {
  return `<a href="${escapeHtml(href)}" style="background:#2563eb;color:#ffffff;padding:12px 24px;text-decoration:none;border-radius:6px;display:inline-block;font-weight:600;">${escapeHtml(label)}</a>`
}

export function buildConfirmEmail(input: ConfirmEmailInput): EmailContent {
  const subject = "Confirm your Mass Pension checklist and COLA alerts"
  const html = layout(
    `
    <h1 style="font-size:22px;color:#0f172a;margin:0 0 16px;">Confirm your email</h1>
    <p style="line-height:1.7;margin:0 0 16px;">You asked for the free Massachusetts retirement checklist and for alerts when the COLA base legislation (H.2812 / S.1817) actually moves. Under current law, a COLA is 3% of the first $13,000 of the allowance — up to $390 a year — and only if the Legislature grants it that year.</p>
    <p style="line-height:1.7;margin:0 0 16px;">Click the button to confirm. We'll then email the checklist (1 year, 6 months, and 90 days out) and add you to COLA alerts. If you don't confirm, we won't add you to the list.</p>
    <p style="margin:24px 0;">${button(input.confirmUrl, "Confirm my email")}</p>
    <p style="line-height:1.7;margin:0 0 8px;color:#475569;font-size:14px;">Or copy this link:<br><a href="${escapeHtml(input.confirmUrl)}" style="color:#2563eb;word-break:break-all;">${escapeHtml(input.confirmUrl)}</a></p>
    <p style="line-height:1.7;margin:16px 0 0;font-size:14px;">The checklist is also free to read, with no email required: <a href="${escapeHtml(input.checklistUrl)}" style="color:#2563eb;">${escapeHtml(input.checklistUrl)}</a></p>
    `,
    input.unsubscribeUrl,
    input.email
  )
  const text = [
    subject,
    "",
    "You asked for the free Massachusetts retirement checklist and COLA bill alerts (H.2812 / S.1817).",
    "Confirm your email and we'll send the checklist and add you to COLA alerts.",
    "If you don't confirm, we won't add you to the list.",
    "",
    `Confirm: ${input.confirmUrl}`,
    `Read it free: ${input.checklistUrl}`,
    "",
    `Unsubscribe: ${input.unsubscribeUrl}`,
  ].join("\n")
  return { subject, html, text }
}

function checklistBodyHtml(checklistUrl: string): string {
  const phases = CHECKLIST_PHASES.map((phase) => {
    const items = phase.items
      .map(
        (item) =>
          `<li style="margin:0 0 12px;"><strong>${escapeHtml(item.title)}</strong><br><span style="color:#374151;">${escapeHtml(item.detail)}</span></li>`
      )
      .join("")
    return `
      <h2 style="font-size:18px;color:#0f172a;margin:28px 0 8px;">${escapeHtml(phase.when)}</h2>
      <p style="line-height:1.6;margin:0 0 12px;color:#475569;">${escapeHtml(phase.summary)}</p>
      <ul style="padding-left:18px;margin:0;">${items}</ul>
    `
  }).join("")

  return `
    <h1 style="font-size:22px;color:#0f172a;margin:0 0 16px;">Your Massachusetts retirement checklist</h1>
    <p style="line-height:1.7;margin:0 0 8px;">You're confirmed. COLA alerts go out only when the Legislature actually moves the base (H.2812 / S.1817). The checklist is below, and always at <a href="${escapeHtml(checklistUrl)}" style="color:#2563eb;">${escapeHtml(checklistUrl)}</a>.</p>
    ${phases}
    <p style="line-height:1.6;margin:28px 0 0;color:#64748b;font-size:13px;">${escapeHtml(CHECKLIST_DISCLAIMER)}</p>
  `
}

function checklistBodyText(): string {
  const phases = CHECKLIST_PHASES.map((phase) => {
    const items = phase.items.map((item) => `• ${item.title}\n  ${item.detail}`).join("\n\n")
    return `${phase.when}\n${phase.summary}\n\n${items}`
  }).join("\n\n")
  return phases
}

export function buildChecklistEmail(input: ChecklistEmailInput): EmailContent {
  const subject = "Your Massachusetts retirement checklist"
  const html = layout(checklistBodyHtml(input.checklistUrl), input.unsubscribeUrl, input.email)
  const text = [
    subject,
    "",
    "You're confirmed for COLA bill alerts. The checklist:",
    "",
    checklistBodyText(),
    "",
    CHECKLIST_DISCLAIMER,
    "",
    `Read online: ${input.checklistUrl}`,
    `Unsubscribe: ${input.unsubscribeUrl}`,
  ].join("\n")
  return { subject, html, text }
}
