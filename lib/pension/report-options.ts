/**
 * Option A / B / C amounts for the paid report, using calculatePensionWithOption
 * on the base (Option A) allowance. The free results screen shows only the
 * option the member selected; the report compares all three.
 */

import { calculatePensionWithOption } from "@/lib/pension-calculations"

export interface ReportOptionSet {
  A: { annual: number; monthly: number; description: string }
  B: { annual: number; monthly: number; description: string; reduction: number }
  C: {
    annual: number
    monthly: number
    description: string
    reduction: number
    survivorAnnual: number
    survivorMonthly: number
    beneficiaryAge?: number
  }
}

/** Map a display group label onto the group key the option-factor tables use. */
export function normalizeOptionGroup(group: string | undefined): string {
  const value = (group || "").toUpperCase()
  if (value.includes("GROUP_1") || value.includes("MTRS") || value.includes("TEACHER")) return "GROUP_1"
  if (value.includes("GROUP_4")) return "GROUP_4"
  if (value.includes("GROUP_3")) return "GROUP_3"
  if (value.includes("GROUP_2")) return "GROUP_2"
  if (/\b1\b/.test(value)) return "GROUP_1"
  if (/\b4\b/.test(value)) return "GROUP_4"
  if (/\b3\b/.test(value)) return "GROUP_3"
  if (/\b2\b/.test(value)) return "GROUP_2"
  return group && group.length > 0 ? group : "GROUP_1"
}

export function buildReportOptions(input: {
  baseAnnualPension: number
  retirementAge: number
  retirementGroup: string
  beneficiaryAge?: string | number | null
}): ReportOptionSet {
  const base = Number.isFinite(input.baseAnnualPension) && input.baseAnnualPension > 0
    ? input.baseAnnualPension
    : 0
  const group = normalizeOptionGroup(input.retirementGroup)
  const beneficiary =
    input.beneficiaryAge === undefined || input.beneficiaryAge === null
      ? ""
      : String(input.beneficiaryAge)

  const optionA = calculatePensionWithOption(base, "A", input.retirementAge, beneficiary, group)
  const optionB = calculatePensionWithOption(base, "B", input.retirementAge, beneficiary, group)
  const optionC = calculatePensionWithOption(base, "C", input.retirementAge, beneficiary, group)

  const reductionOf = (pension: number) => (base > 0 ? (base - pension) / base : 0)
  const parsedBeneficiary = Number.parseFloat(beneficiary)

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
      description: optionC.description,
      reduction: reductionOf(optionC.pension),
      survivorAnnual: optionC.survivorPension,
      survivorMonthly: optionC.survivorPension / 12,
      ...(Number.isFinite(parsedBeneficiary) && parsedBeneficiary > 0
        ? { beneficiaryAge: Math.round(parsedBeneficiary) }
        : {}),
    },
  }
}
