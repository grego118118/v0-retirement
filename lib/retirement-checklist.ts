/**
 * Massachusetts retirement filing checklist.
 *
 * Facts below are drawn from public MSRB, MTRS, GIC, PERAC, and SSA pages
 * and are written so a member can act on them. Boards differ — municipal
 * systems are not the MSRB — and anything that varies by board, hire date,
 * or employer is hedged and linked.
 *
 * Reviewed against:
 * - MSRB superannuation application (form revised December 12, 2025)
 * - MSRB pre-retirement checklist (mass.gov)
 * - MTRS "Apply for Retirement" and service-purchase pages
 * - GIC retired municipal teacher enrollment guidance
 * - SSA Social Security Fairness Act page (WEP and GPO repeal, signed January 5, 2025)
 */

export interface ChecklistLink {
  href: string
  label: string
}

export interface ChecklistSection {
  id: string
  title: string
  /** One accurate sentence shown before someone signs up. */
  summary: string
  paragraphs: string[]
  bullets?: string[]
  links: ChecklistLink[]
}

/** Fired after a successful checklist signup so the on-page gate can open. */
export const CHECKLIST_UNLOCK_EVENT = "mp-checklist-unlock"
export const CHECKLIST_STORAGE_KEY = "mp-checklist"

export const CHECKLIST_DISCLAIMER =
  "Independent planning checklist from MassPension. Not affiliated with the Massachusetts State Retirement Board (MSRB), the Massachusetts Teachers' Retirement System (MTRS), PERAC, the Group Insurance Commission, or the Commonwealth. Your retirement board's determination controls. Rules, forms, and deadlines change — use the official links and ask your board before you rely on a date or a dollar figure."

export const CHECKLIST_SECTIONS: ChecklistSection[] = [
  {
    id: "when-to-file",
    title: "Which board you file with, and when",
    summary:
      "State employees file with the MSRB, teachers with the MTRS, and city or town employees with their local board — start months ahead, not the week you leave.",
    paragraphs: [
      "There are 104 Massachusetts public retirement systems. State employees in the Massachusetts State Employees' Retirement System file with the Massachusetts State Retirement Board. Massachusetts teachers and certain administrators file with the Massachusetts Teachers' Retirement System. City, town, county, and district employees file with that employer's retirement board, not with the MSRB. If you have service in more than one system, ask both boards which one will calculate the benefit before you file. PERAC publishes the board directory.",
      "MSRB members: the board's superannuation application (form revised December 12, 2025) says that if you are actively employed or on a leave of absence you may file within 120 days before the date you plan to retire. You may also file within 60 days after you separate and use your separation date as your retirement date. If the application arrives more than 60 days after your last day on the payroll, the instructions say the effective date becomes 15 days from the date the board receives it. The MSRB strongly recommends filing at least 30 to 60 days before you leave, and contacting the board several months earlier so staff can review membership, creditable service, what counts as regular compensation, group classification, and whether any raises trip the anti-spiking rules.",
      "The same MSRB instructions say a written request to withdraw the application, change the retirement date, or change the option must be received before the effective date. Once that date has passed, you cannot change the option or the date. In many cases the first regular payment arrives about 120 days after the retirement date and is retroactive to that date. Regular payments are issued on the last business day of the month. An advance against the first payment is something you ask the board about after 90 days — it is not automatic.",
      "MTRS members: the Teachers' Retirement System says to mail the completed, signed application three to four months before your retirement date. It cannot be submitted online or by email. You complete Part 1 and Section 1 of Part 2, your payroll officer completes the rest of Part 2, and you submit both parts together with the required documents. The MTRS says the Notice of Estimated Retirement Benefit typically follows within three to four months after a complete application.",
      "Call the MSRB if, in the five years of creditable service just before retirement, your annual rate of salary doubled between any two consecutive years, or if any year used in your 3-year or 5-year average exceeds the average of the prior two years by more than 10%. Those are the anti-spiking flags printed on the MSRB application. Local boards apply Chapter 32 as well, but their forms and counseling process are their own — use their checklist, not the MSRB packet, if you are not a state employee.",
    ],
    links: [
      {
        href: "https://www.mass.gov/info-details/pre-retirement-checklist",
        label: "MSRB pre-retirement checklist",
      },
      {
        href: "https://www.mass.gov/doc/superannuation-retirement-application/download",
        label: "MSRB superannuation retirement application (PDF)",
      },
      {
        href: "https://www.mass.gov/orgs/massachusetts-state-retirement-board",
        label: "Massachusetts State Retirement Board",
      },
      {
        href: "https://mtrs.state.ma.us/retire/",
        label: "MTRS: Apply for retirement",
      },
      {
        href: "https://www.mass.gov/massachusetts-public-retirement-systems",
        label: "PERAC directory of the 104 retirement systems",
      },
    ],
  },
  {
    id: "documents",
    title: "Documents to gather before you file",
    summary:
      "The MSRB will not process an application with missing signatures, and Option C needs your beneficiary's proof of birth.",
    paragraphs: [
      "Use your own board's current packet. The list below is the MSRB application-process checklist. Teachers should use the MTRS packet instead — the payroll-officer section and the document list are not the same form.",
      "The MSRB says direct deposit is mandatory. A starter or temporary check is not accepted. For checking, attach an original voided check imprinted with your name and address, or the bank's signed account-verification letter. For savings, the bank letter is required; a deposit slip is not accepted.",
    ],
    bullets: [
      "Fully completed superannuation retirement application",
      "Retirement option selection form, including a witness signature on that form",
      "IRS Form W-4P for federal income-tax withholding",
      "Working-in-retirement (Chapter 32, section 91) acknowledgement",
      "Direct-deposit authorization",
      "Authorization for filing information electronically",
      "Proof of birth: a copy of your birth certificate, or a currently valid passport",
      "Veterans: a copy of your discharge papers (DD-214)",
      "Option C: a copy of the beneficiary's birth certificate, plus a copy of the marriage certificate if the beneficiary is your spouse",
      "Signatures on every page the packet marks as required. The MSRB says an application with a missing signature cannot be processed",
    ],
    links: [
      {
        href: "https://www.mass.gov/info-details/all-forms-msrb",
        label: "MSRB forms",
      },
      {
        href: "https://mtrs.state.ma.us/members/retirement-overview/",
        label: "MTRS retirement overview and checklist",
      },
    ],
  },
  {
    id: "options",
    title: "Choose Option A, B, or C before the effective date",
    summary:
      "The option is chosen on the application and, under the MSRB's instructions, cannot be changed after your retirement date.",
    paragraphs: [
      "Chapter 32, section 12 gives three allowances. The descriptions below are the ones printed on the MSRB option form. Your board calculates the dollar reduction. Do not use a flat percentage from a calculator — including ours — as the official cut. Age, your beneficiary's age, and your annuity savings balance all move the number.",
      "Option A pays the full allowance and provides no survivor retirement benefit. The MSRB form says that at your death you relinquish the contributions and interest credited to your account. Your estate receives a prorated allowance for the days you lived in the month of death.",
      "Option B pays a reduced allowance for life. If you die and there is still a balance of deposits and interest in the annuity savings account, that balance is paid in a lump sum to your beneficiary or estate. The annuity portion is drawn down each month. If the account is already depleted, the form says there is no survivor benefit. You can name more than one beneficiary; the shares have to add to 100 percent.",
      "Option C pays a reduced allowance for your life. After your death the named beneficiary receives two-thirds of your allowance for their life. If that beneficiary dies first, the MSRB form says your allowance reverts to Option A. An eligible beneficiary may be a spouse, a former spouse who is unmarried on your retirement date, a child, a parent, or a sibling. Option C requires the beneficiary's birth certificate and, for a spouse, the marriage certificate.",
      "Put the choice in writing on the option form before the effective date. The MSRB says that after the effective date you may not change the option. Teachers: confirm the same three choices on the current MTRS application before you sign it.",
    ],
    links: [
      {
        href: "https://www.mass.gov/doc/superannuation-retirement-application/download",
        label: "MSRB option provisions (in the retirement application)",
      },
      {
        href: "https://mtrs.state.ma.us/retire/",
        label: "MTRS retirement application instructions",
      },
      {
        href: "https://www.masspension.com/resources/options",
        label: "MassPension: compare Options A, B, and C",
      },
    ],
  },
  {
    id: "buybacks",
    title: "Buy back service, and fix your group, before you retire",
    summary:
      "Service purchases generally have to be paid in full before your retirement date, and the price rises with interest while you wait.",
    paragraphs: [
      "Creditable service you can purchase depends on the system. Common cases include a refund you took from a Massachusetts contributory system, other Massachusetts public service when you were not a member, and certain military service. Teachers may also be able to purchase Massachusetts substitute or part-time teaching, out-of-state public-school teaching, some nonpublic teaching, and a limited amount of vocational work experience. Caps and interest rates differ by type of service. The MTRS table is the authority for teachers; the MSRB service-purchase pages are the authority for state employees. A local board will have its own.",
      "The MTRS says you generally must be an active member when you apply to purchase (Peace Corps service, and in some cases a refund buyback, are treated differently — read their current exceptions rather than assuming you qualify). It also says the purchase must be paid in full before the retirement date. A late payment can push that date back, and the benefit is retroactive only to the retirement date, so a delay costs you a month of pension. Interest is added monthly, so an invoice you set aside gets more expensive. Start early. Prior employers are often slow to certify old service.",
      "The MSRB pre-retirement checklist tells members to finish service purchases well in advance of the application. Do not assume a veteran's DD-214 automatically adds free service. Ask the board what, if anything, is creditable and what you would have to pay.",
      "Group classification is a separate step from a buyback. The MSRB says that if you want service classified in Group 2 or Group 4, or classified for a correctional-officer 20/50 benefit under Chapter 32, sections 28M or 28N, you file a separate Application for Group Classification. If you want that decided within six months of retirement, their checklist says to submit it for each position. Group 1 is the general classification. Group 3 is the State Police. Teachers are MTRS members, not Group 1–4 state employees. If a divorce divides the pension, the board has to review and accept a domestic relations order before it can pay anyone else. That review takes time; start it before you file to retire.",
    ],
    links: [
      {
        href: "https://mtrs.state.ma.us/members/types-purchasable-service-application-forms/",
        label: "MTRS: types of purchasable service",
      },
      {
        href: "https://www.mass.gov/info-details/pre-retirement-checklist",
        label: "MSRB checklist: service purchases and group classification",
      },
      {
        href: "https://www.mass.gov/massachusetts-public-retirement-systems",
        label: "Find a local retirement board",
      },
    ],
  },
  {
    id: "health",
    title: "Health insurance: GIC, your city or town, and Medicare",
    summary:
      "Retiree health is not automatic, and many municipal employees are not in the Group Insurance Commission at all.",
    paragraphs: [
      "Confirm who insures you before you give notice. State employees are generally in the Group Insurance Commission. A city, town, or district may insure retirees itself, or it may participate in the GIC. Retired municipal teachers are eligible for GIC coverage only if their municipality participates in the GIC's retired municipal teacher (RMT) program, they will receive a pension from the Teachers' Retirement Board, and they have at least GIC basic life insurance or health insurance through that municipality on the retirement date. That last condition is on the GIC's own RMT enrollment page — teachers whose district is not in the program need their district's retiree plan instead.",
      "For participating RMT districts, the GIC says to apply up to two months before your retirement date and no later than the 15th of the month in which you retire. The 2026–2027 retired municipal teacher benefits guide says the GIC recommends applying about two months before the official retirement date, that coverage begins on the first day of the third month following retirement, and that an application received more than 60 days after the official retirement date waits until the next annual enrollment. Those two pages describe the same window in slightly different words. Follow the current GIC form, not a paraphrase, and expect a gap of about two months unless your municipality bridges it. Ask. Do not assume the GIC starts on your retirement date.",
      "State-employee retiree premiums, the years of service required for the Commonwealth's share, and the enrollment deadline are set by the GIC and have changed with retirement date. This checklist does not quote a premium percentage because the share that applies to you depends on when you retire and how much creditable service you have. Call the GIC or your agency benefits coordinator and ask for your share and the last day they will take an application.",
      "At 65, GIC retirees are generally required to enroll in Medicare Parts A and B and move to a GIC Medicare plan. Missing your Medicare window can mean a late-enrollment penalty and a coverage gap. Confirm the month you need to enroll with both the GIC and Social Security. Your pension does not come from Social Security, so Medicare enrollment is a separate filing.",
      "After retirement, public employment is limited. Chapter 32, section 91 is what the MSRB makes you acknowledge on the application. The hour and earnings limits, and the exceptions, are specific and they change. Read the acknowledgement in your packet and ask the board before you accept another public job. A limit you have seen quoted — including the often-cited 960 hours — is not a substitute for the section that applies to your system this year.",
    ],
    links: [
      {
        href: "https://www.mass.gov/orgs/group-insurance-commission",
        label: "Group Insurance Commission",
      },
      {
        href: "https://www.mass.gov/how-to/how-to-enroll-in-or-change-gic-benefits-as-a-gic-retired-municipal-teacher",
        label: "GIC: enroll as a retired municipal teacher",
      },
      {
        href: "https://www.mass.gov/doc/2026-2027-retired-municipal-teacher-benefit-guide/download",
        label: "GIC 2026–2027 retired municipal teacher benefits guide (PDF)",
      },
      {
        href: "https://www.medicare.gov/",
        label: "Medicare",
      },
    ],
  },
  {
    id: "social-security",
    title: "Social Security, the WEP/GPO repeal, and taxes",
    summary:
      "The Windfall Elimination Provision and Government Pension Offset were repealed on January 5, 2025. That does not create Social Security credits for your Massachusetts service.",
    paragraphs: [
      "Most Massachusetts public employees did not pay Social Security tax on their public wages. The Social Security Fairness Act, signed on January 5, 2025, repealed the Windfall Elimination Provision and the Government Pension Offset. If you earned Social Security on other work, or you are due a spouse or survivor benefit, those benefits are no longer reduced because of your Massachusetts pension. The repeal does not add Social Security credits for the years you worked in a non-covered Massachusetts job. You still need your own earnings record, or a spouse's, for a Social Security check.",
      "The Social Security Administration has been adjusting benefits and paying retroactive amounts. How far along your case is, and whether you need to file anything, is individual. Check your account at ssa.gov rather than waiting on a letter that may already have gone out. MassPension's Social Security page can estimate the benefit; the official number comes from SSA.",
      "Your pension is still subject to federal income tax. The MSRB application includes Form W-4P so you can set federal withholding. Massachusetts generally does not tax pensions paid by its own contributory retirement systems, but that is a tax rule, not a promise from this site — confirm the current treatment with the Department of Revenue or a tax professional before you count on it. A retroactive Social Security payment can change your federal return for the year you receive it. This is not tax advice.",
    ],
    links: [
      {
        href: "https://www.ssa.gov/benefits/retirement/social-security-fairness-act.html",
        label: "SSA: Social Security Fairness Act",
      },
      {
        href: "https://www.ssa.gov/myaccount/",
        label: "my Social Security account",
      },
      {
        href: "https://www.mass.gov/orgs/massachusetts-department-of-revenue",
        label: "Massachusetts Department of Revenue",
      },
      {
        href: "https://www.masspension.com/social-security",
        label: "MassPension Social Security estimator",
      },
    ],
  },
]

export const CHECKLIST_OFFICIAL_LINKS: ChecklistLink[] = [
  {
    href: "https://www.mass.gov/orgs/massachusetts-state-retirement-board",
    label: "Massachusetts State Retirement Board",
  },
  {
    href: "https://mtrs.state.ma.us/",
    label: "Massachusetts Teachers' Retirement System",
  },
  {
    href: "https://www.mass.gov/orgs/public-employee-retirement-administration-commission",
    label: "PERAC",
  },
  {
    href: "https://www.mass.gov/orgs/group-insurance-commission",
    label: "Group Insurance Commission",
  },
]
