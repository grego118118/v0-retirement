/**
 * Massachusetts public-employee retirement checklist.
 * Shared by the free /checklist page and the post-confirmation email so the
 * copy cannot drift. Wording is a planning aid; the retirement board's
 * estimate and the health plan's notice control.
 */

export interface ChecklistItem {
  id: string
  title: string
  detail: string
}

export interface ChecklistPhase {
  id: string
  when: string
  summary: string
  items: ChecklistItem[]
}

export interface FilingBoard {
  id: string
  who: string
  where: string
  detail: string
  href: string
}

export const FILING_BOARDS: FilingBoard[] = [
  {
    id: "msrb",
    who: "State employees",
    where: "Massachusetts State Retirement Board (MSRB)",
    detail:
      "Groups 1–4 in the state system file here. The MSRB calculates the allowance. Your agency payroll office does not.",
    href: "https://www.mass.gov/orgs/massachusetts-state-retirement-board",
  },
  {
    id: "mtrs",
    who: "Teachers",
    where: "Massachusetts Teachers' Retirement System (MTRS)",
    detail:
      "MTRS members file with the Teachers' Retirement System. RetirementPlus is part of that benefit formula. It is a separate question from buying creditable service.",
    href: "https://mtrs.state.ma.us/",
  },
  {
    id: "local",
    who: "Cities, towns, counties, and authorities",
    where: "Your local retirement board",
    detail:
      "Municipal, county, housing, and authority employees file with the board that holds their account. PERAC oversees those boards. The local board still does the calculation and takes the application.",
    href: "https://www.mass.gov/orgs/public-employee-retirement-administration-commission",
  },
]

export const CHECKLIST_PHASES: ChecklistPhase[] = [
  {
    id: "one-year",
    when: "1 year out",
    summary:
      "Find missing service and learn the COLA you will actually be paid. Both get expensive to leave until the last season.",
    items: [
      {
        id: "service",
        title: "Get your creditable-service statement",
        detail:
          "Ask the board that will retire you — MSRB, MTRS, or your local board — for an official statement of creditable service. Read it against every public job, leave, and name change. Months often disappear after a transfer between Massachusetts systems. The statement is the service total the formula uses.",
      },
      {
        id: "buybacks",
        title: "Price service buybacks while you are still working",
        detail:
          "You may be able to purchase service that is not on the statement: military time, repayment of a refunded earlier membership, provisional, temporary, or seasonal public work, certain unpaid leaves, and — for teachers — qualifying out-of-state teaching. The board quotes the cost, and the quote includes interest, so it rises the longer you wait. Get the estimate in writing. One added year at a 2.5% age factor is 2.5% of your highest consecutive three-year average salary, paid every year for life. Compare that to the buyback price before you pay. A purchase that is not paid in full before your retirement date is generally left out of the allowance. The kind of service and the board change the rules; the written estimate is the number that matters.",
      },
      {
        id: "date",
        title: "Test your date against the age factor",
        detail:
          "The percentage in the pension formula steps up on your birthday and tops out at 2.5%. Leaving a few months before a birthday can cost more, over a long retirement, than the pay you would have earned by staying. Run both dates in the calculator with the service total from your statement, then ask the board to confirm the factor for the date you want.",
      },
      {
        id: "cola",
        title: "Budget the COLA you will actually receive",
        detail:
          "On the state and teachers' systems, a COLA is 3% of the first $13,000 of the retirement allowance. That is up to $390 a year, about $32.50 a month, and only if the Legislature grants it that year. It is not automatic. A $70,000 pension and a $25,000 pension get the same $390 in a year the Legislature grants the COLA. Each later grant adds another $390 on top of the allowance. The 3% applies to the $13,000 base, so it does not grow with the size of your pension. Local boards vote their own COLA, up to 3% of whatever base that system uses, and they decide year by year. Ask your board what base it uses. House bill H.2812 and Senate bill S.1817 would raise the $13,000 base. Until a bill passes and is funded, plan on at most $390, and only in a year the Legislature grants the COLA. Social Security, if you receive it, has its own COLA on a separate check.",
      },
    ],
  },
  {
    id: "six-months",
    when: "6 months out",
    summary: "The option choice and health insurance are the two decisions that are painful to undo.",
    items: [
      {
        id: "open-file",
        title: "Open a file with the right board",
        detail:
          "Call MSRB, MTRS, or your local board and ask for the retirement application packet and a counseling appointment. Do this before you give your employer a last day. The retirement board calculates the allowance.",
      },
      {
        id: "option",
        title: "Choose Option A, B, or C from the board's numbers",
        detail:
          "Option A pays you the highest allowance and stops at your death. There is no survivor annuity. Option B pays a little less. If you die before your pension checks have returned the retirement contributions you paid in, the remainder of those contributions goes to your beneficiary as a lump sum. It does not pay them for life. Option C pays a smaller allowance. The reduction depends on your age and your beneficiary's age. After you die, that beneficiary receives two-thirds of your allowance for the rest of their life. You make this choice on the application, and it is built to stay in place. Later changes are narrow — for example if the Option C beneficiary dies, or a divorce is carried out through a domestic relations order. If you are married and you do not leave your spouse the Option C benefit, the board requires your spouse's written acknowledgment. Arrange that signature before the day you file.",
      },
      {
        id: "health",
        title: "Elect retiree health coverage on purpose",
        detail:
          "State employees receive health coverage through the Group Insurance Commission (GIC). Teachers and municipal employees are in the GIC only when their employer participates. Everyone else has a city, town, or authority plan — ask HR which one you have before you assume the GIC rules apply. Retiree coverage is a separate election from the active-employee plan. Filing the pension application does not enroll you. Ask three things and keep the answers: whether you can continue coverage, what share of the premium you will pay as a retiree (it depends on your retirement date and the plan), and the deadline to elect. If you will be 65, enroll in Medicare Parts A and B on Medicare's schedule so the GIC or municipal Medicare plan can pay secondary. A late Medicare enrollment adds a premium penalty the pension does not reimburse.",
      },
    ],
  },
  {
    id: "ninety-days",
    when: "90 days out",
    summary:
      "File the papers, finish anything with a due date, and plan the gap between the last paycheck and the first pension deposit.",
    items: [
      {
        id: "application",
        title: "File the MSRB or MTRS application about 90 days ahead",
        detail:
          "State employees file with the MSRB. Teachers in MTRS file with the Teachers' Retirement System. Everyone else files with their local board. The application needs to be on file before your retirement date. Giving the board about 90 days is what keeps the first payment from slipping while they verify service, salary, and your option. Boards also limit how early they will take an application. Ask for that window when you request the packet, and use the date they give you.",
      },
      {
        id: "documents",
        title: "Finish buybacks and collect the documents",
        detail:
          "Pay any service purchase you elected, or confirm that payroll deductions will finish before your last day. An unfinished buyback is usually omitted from the allowance. Have proof of birth for yourself and, for Option C, for your beneficiary; a marriage certificate if a spouse is part of the option; your beneficiary's Social Security number; and a voided check for direct deposit.",
      },
      {
        id: "cash",
        title: "Plan the first month of cash and the tax withholding",
        detail:
          "Your last paycheck and your first pension deposit are different payments, and health-insurance premiums can come out of one and not the other for a month. Tell payroll your last day of work. The pension is subject to federal income tax, and to Massachusetts income tax if you live in Massachusetts. It is not subject to Social Security or Medicare tax. Set the withholding with the retirement board on the application. Put direct deposit on the application as well. Without it, the first payment waits.",
      },
      {
        id: "cola-budget",
        title: "Put $390, not a percent of your whole pension, in the budget",
        detail:
          "For a state or teacher pension, a COLA the Legislature grants adds up to $390 a year (about $32.50 a month): 3% of the first $13,000, and nothing in a year they do not grant it. If you are in a local system, ask whether the board voted the COLA and on what base. Keep a Social Security COLA, if you have one, on its own line.",
      },
    ],
  },
]

export const CHECKLIST_DISCLAIMER =
  "Mass Pension is an independent planning site. It is not the Massachusetts State Retirement Board, the Massachusetts Teachers' Retirement System, the Group Insurance Commission, PERAC, or the Commonwealth of Massachusetts. Your board's estimate and your health plan's enrollment notice control. The $13,000 COLA base is the figure in effect for the state and teachers' systems; it changes only when the law changes."
