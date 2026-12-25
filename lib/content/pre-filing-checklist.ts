/**
 * One-page MTRS / MSERS pre-filing checklist.
 * Shared by the estimate email, the results screen, and the paid PDF so the
 * five application-delay items stay identical. Wording follows official MTRS
 * and MSRB application instructions; the board's packet still controls.
 */

export interface PreFilingChecklistItem {
  id: string
  title: string
  detail: string
}

export const PRE_FILING_CHECKLIST_TITLE =
  "Free 1-Page MTRS/MSERS Pre-Filing Checklist"

export const PRE_FILING_CHECKLIST_HEADING =
  "Email My Estimate + Free 1-Page Pre-Filing Checklist (Avoid the 5 Application Delays)"

export const PRE_FILING_CHECKLIST_INTRO =
  "These five items are the usual reasons an MTRS or MSRB retirement application is returned or delayed. Confirm every line against the packet from your board before you file."

export const PRE_FILING_CHECKLIST_ITEMS: PreFilingChecklistItem[] = [
  {
    id: "ink-signatures",
    title: "Ink signatures in every required place",
    detail:
      "Sign the application in ink. Photocopies and digital signatures are not accepted. After you sign the Option A/B/C selection, your spouse (if you are married) and the witness must sign the acknowledgment on or after your signature date. MTRS requires the spouse and witness to sign after the member; MSRB requires an original member signature plus a witness on the Option Selection Form.",
  },
  {
    id: "final-employment-date",
    title: "Final date of employment",
    detail:
      "If you are an MTRS teacher retiring at the end of a June school year, list June 30 as the last date of employment — not the last classroom day and not the final paycheck date. Mid-year retirees list the actual last day worked. MSRB members list the last day on payroll that matches the retirement date on the application.",
  },
  {
    id: "direct-deposit",
    title: "Direct deposit and joint-account signatures",
    detail:
      "Direct deposit is mandatory. Attach a voided check or the board's official account verification. If the account is joint, every other account holder must complete and sign the joint-holder section (MTRS Section 5B; MSRB Direct Deposit Part 4).",
  },
  {
    id: "w4p",
    title: "Federal W-4P withholding",
    detail:
      "Complete IRS Form W-4P, including your Social Security number and signature. MTRS asks for page 1 of the W-4P. If the form is missing, federal tax is withheld as if you were single with no adjustments.",
  },
  {
    id: "post-retirement-work",
    title: "Post-retirement public employment limits",
    detail:
      "Check and sign the working-after-retirement acknowledgment (MSRB Working in Retirement §91 Acknowledgement; MTRS post-retirement public employment acknowledgment). Massachusetts public work after retirement is limited by hours and earnings under M.G.L. c. 32, § 91.",
  },
]

export const PRE_FILING_CHECKLIST_DISCLAIMER =
  "Mass Pension is an independent planning site. It is not the Massachusetts Teachers' Retirement System, the Massachusetts State Retirement Board, or the Commonwealth. Your board's application packet controls."

export function preFilingChecklistPlainText(): string {
  const lines = [
    PRE_FILING_CHECKLIST_TITLE,
    PRE_FILING_CHECKLIST_INTRO,
    "",
    ...PRE_FILING_CHECKLIST_ITEMS.map(
      (item, index) => `${index + 1}. ${item.title}: ${item.detail}`,
    ),
    "",
    PRE_FILING_CHECKLIST_DISCLAIMER,
  ]
  return lines.join("\n")
}

export function preFilingChecklistHtml(): string {
  const items = PRE_FILING_CHECKLIST_ITEMS.map(
    (item, index) => `
      <li style="margin: 0 0 12px;">
        <strong>${index + 1}. ${item.title}.</strong>
        ${item.detail}
      </li>`,
  ).join("")

  return `
    <div class="pre-filing-checklist" style="background-color:#f8fafc;padding:20px;border-radius:8px;border-left:4px solid #1e40af;margin:24px 0;">
      <h3 style="margin-top:0;color:#1e40af;">${PRE_FILING_CHECKLIST_TITLE}</h3>
      <p style="margin-top:0;">${PRE_FILING_CHECKLIST_INTRO}</p>
      <ol style="padding-left:20px;margin:12px 0 0;">
        ${items}
      </ol>
      <p style="font-size:12px;color:#64748b;margin-bottom:0;">${PRE_FILING_CHECKLIST_DISCLAIMER}</p>
    </div>
  `
}
