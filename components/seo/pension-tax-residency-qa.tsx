import Link from "next/link"

const TAX_QUESTION = "Does Massachusetts tax public pensions or Social Security?"
const MOVE_QUESTION =
  "What happens to my Massachusetts state or teacher pension if I move out of state?"

export const PENSION_TAX_RESIDENCY_FAQS = [
  {
    question: TAX_QUESTION,
    answer:
      "Massachusetts does not tax Social Security benefits. Massachusetts also does not tax contributory pensions paid by the Commonwealth or its political subdivisions, including MSERS and MTRS allowances under M.G.L. c. 32, when the member contributed to the system. Federal income tax still applies to the pension. Private pensions are generally taxable in Massachusetts. Confirm your own return with the Massachusetts Department of Revenue.",
  },
  {
    question: MOVE_QUESTION,
    answer:
      "The Massachusetts pension continues after a move. Update your address with the MTRS or your retirement board. MTRS retirees whose permanent residence is outside Massachusetts must complete the Benefit Verification Form that arrives with the 1099-R. Massachusetts still does not tax that Chapter 32 allowance, but the state you live in usually decides whether it taxes the pension. The MTRS cannot withhold another state’s income tax. Federal tax still applies.",
  },
] as const

export function PensionTaxResidencyQa({
  heading = "Tax and moving questions",
}: {
  heading?: string
}) {
  return (
    <section className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-800/50">
      <h2 className="mb-4 text-2xl font-heading font-bold text-mrs-navy-900 dark:text-white">{heading}</h2>
      <div className="space-y-6">
        <div>
          <h3 className="mb-1.5 font-semibold text-mrs-navy-900 dark:text-white">{TAX_QUESTION}</h3>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Massachusetts does not tax Social Security. Massachusetts also does not tax contributory
            pensions paid by the Commonwealth or its political subdivisions, including MSERS and MTRS
            allowances under{" "}
            <a
              href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32"
              className="underline underline-offset-2"
              target="_blank"
              rel="noopener noreferrer"
            >
              M.G.L. c. 32
            </a>
            , when the member contributed. Federal income tax still applies. Private pensions are
            generally taxable in Massachusetts. See the{" "}
            <a
              href="https://www.mass.gov/info-details/massachusetts-tax-information-for-seniors-and-retirees"
              className="underline underline-offset-2"
              target="_blank"
              rel="noopener noreferrer"
            >
              Massachusetts Department of Revenue retiree tax page
            </a>
            . Then estimate the allowance itself in the{" "}
            <Link href="/calculator" className="underline underline-offset-2">
              Groups 1–4 calculator
            </Link>{" "}
            or the{" "}
            <Link href="/teachers" className="underline underline-offset-2">
              MTRS teacher calculator
            </Link>
            .
          </p>
        </div>
        <div>
          <h3 className="mb-1.5 font-semibold text-mrs-navy-900 dark:text-white">{MOVE_QUESTION}</h3>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            The pension continues. Tell the MTRS or your retirement board the new address. If your
            permanent residence is outside Massachusetts, the MTRS sends a Benefit Verification Form
            with the 1099-R, and you must return it to keep payments coming. Massachusetts still does
            not tax that Chapter 32 allowance. The state you live in usually decides whether it taxes
            the pension, and the MTRS cannot withhold another state’s income tax. Federal tax still
            applies. Recheck the dollars in the{" "}
            <Link href="/calculator" className="underline underline-offset-2">
              state calculator
            </Link>{" "}
            or the{" "}
            <Link href="/teachers" className="underline underline-offset-2">
              teacher calculator
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  )
}
