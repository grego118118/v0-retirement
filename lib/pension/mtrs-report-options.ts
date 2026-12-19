/**
 * Paid teacher-report option amounts. Option C must use the published MTRS /
 * PERAC closer-birthday table, not the state Group 1 MSRB lookup.
 */

import { calculatePensionWithOption } from "@/lib/pension-calculations"
import { calculateMTRSOptionC } from "@/lib/mtrs-option-c"
import { formatWholeDollars } from "@/lib/pension/format-dollars"
import type { ReportOptionSet } from "@/lib/pension/report-options"

export function isTeacherRetirementGroup(group: string | undefined): boolean {
  return typeof group === "string" && /\b(mtrs|teach(?:er|ers|ing))\b/i.test(group)
}

export function buildMTRSReportOptions(input: {
  baseAnnualPension: number
  retirementAge: number
  optionCMemberAge?: string | number | null
  beneficiaryAge?: string | number | null
}): ReportOptionSet | null {
  const base = Number.isFinite(input.baseAnnualPension) && input.baseAnnualPension > 0
    ? input.baseAnnualPension
    : 0
  const optionC = calculateMTRSOptionC(
    base,
    input.retirementAge,
    input.optionCMemberAge,
    input.beneficiaryAge,
  )
  if (!optionC) return null

  const optionA = calculatePensionWithOption(base, "A", input.retirementAge, "", "GROUP_1")
  const optionB = calculatePensionWithOption(base, "B", input.retirementAge, "", "GROUP_1")
  const reductionOf = (pension: number) => (base > 0 ? (base - pension) / base : 0)

  return {
    A: {
      annual: optionA.pension,
      monthly: optionA.pension / 12,
      description: optionA.description,
    },
    B: {
      annual: optionB.pension,
      monthly: optionB.pension / 12,
      description: optionB.description,
      reduction: reductionOf(optionB.pension),
    },
    C: {
      annual: optionC.pension,
      monthly: optionC.pension / 12,
      description: `Option C: Joint & Survivor (66.67%) - Member: ${formatWholeDollars(optionC.pension)}/year, Survivor: ${formatWholeDollars(optionC.survivorPension)}/year (ages ${optionC.memberAge}/${optionC.beneficiaryAge})`,
      reduction: reductionOf(optionC.pension),
      survivorAnnual: optionC.survivorPension,
      survivorMonthly: optionC.survivorPension / 12,
      beneficiaryAge: optionC.beneficiaryAge,
    },
  }
}

export function teacherReportOptionsMatch(
  options: ReportOptionSet,
  expected: ReportOptionSet,
): boolean {
  const close = (left: number, right: number) => Math.abs(left - right) < 0.02
  return close(options.A.annual, expected.A.annual)
    && close(options.B.annual, expected.B.annual)
    && close(options.C.annual, expected.C.annual)
    && close(options.C.survivorAnnual, expected.C.survivorAnnual)
}
