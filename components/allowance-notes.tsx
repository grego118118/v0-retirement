import { calculateVeteranBenefit } from "@/lib/pension-calculations"

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" })

type Props = {
  group: string
  entry?: string
  age: number
  years: number
  option?: string
  annual: number
}

/** A separate comparison. The main estimate excludes the supplement.
 * No veteran status is requested, stored or transmitted. */
export function AllowanceNotes({ group, entry, age, years, option, annual }: Props) {
  const early = entry === "before_2012" && age < 55
  const premium = option === "A" && ["GROUP_1", "GROUP_2", "GROUP_4"].includes(group)
    ? calculateVeteranBenefit(true, age, years) : 0

  if (!(annual > 0) || (!early && !premium)) return null
  return (
    <div className="mx-auto mt-4 max-w-xl space-y-3 text-left text-[15px] leading-relaxed text-slate-800 dark:text-slate-100">
      {early && group === "GROUP_4" && (
        <p>
          This rate assumes qualifying Group 4 service through at least age 45. If you left earlier,
          ask your board to check your separation date and classification before using this estimate.
        </p>
      )}
      {early && group === "GROUP_1" && (
        <p>
          This regular retirement estimate uses your age at your last birthday and assumes at least
          20 years of creditable service. Ask your board about any separate termination allowance.
        </p>
      )}
      {premium > 0 && (
        <details className="rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 dark:border-slate-600 dark:bg-slate-900">
          <summary className="cursor-pointer font-semibold">If you qualify for the veteran benefit</summary>
          <p className="mt-2">
            The estimate above excludes this supplement. It would add {money.format(premium)} a year
            to Option A, bringing your total to <strong>{money.format(annual + premium)} a year</strong>
            {" "}or {money.format((annual + premium) / 12)} a month.
          </p>
          <p className="mt-2">
            Only the supplement rounds partial years up. It pays $15 per credited year, up to $300
            annually, and is added after the 80% cap. Confirm veteran eligibility with your board.
          </p>
        </details>
      )}
    </div>
  )
}
