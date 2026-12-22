/**
 * Narrow ordinary service-retirement Option A estimate, not a general Group 3
 * eligibility determination. See M.G.L. c.32 §§26(3)(c), 28A and MSRB chart.
 */
export const GROUP_3_ESTIMATE_PATH = "/calculator/group-3"
export const GROUP_3_CHART = "https://www.mass.gov/doc/state-police-retirement-percentage-charts/download"
export const GROUP_3_UNSUPPORTED = "Group 3 State Police use separate retirement rules. Use the dedicated Group 3 Option A estimator or request an individual retirement board estimate. This calculation is not supported here."

export function isGroup3(group: unknown): boolean {
  return typeof group === "string" && (/\bgroup[\s_-]*3\b/i.test(group) || /^\s*3\s*$/.test(group) || /^\s*(massachusetts\s+)?state police\s*$/i.test(group))
}

export interface Group3EstimateInput {
  serviceEntry: string
  retirementAge: number
  serviceYears: number
  serviceMonths: number
  finalCompensationCents: number
  confirmedScope: boolean
}
export type Group3Estimate = { ok: true; annualCents: number; monthlyCents: number; percentage: number; capped: boolean } | { ok: false; error: string }

export function estimateGroup3(input: Group3EstimateInput): Group3Estimate {
  const { serviceEntry, retirementAge, serviceYears, serviceMonths, finalCompensationCents, confirmedScope } = input
  const fail = (error: string): Group3Estimate => ({ ok: false, error })
  if (confirmedScope !== true) return fail("Confirm all scope conditions or contact the retirement board.")
  if (serviceEntry !== "before_2012" && serviceEntry !== "after_2012") return fail("Select the correct membership period.")
  if (!Number.isInteger(retirementAge) || retirementAge < 18 || retirementAge >= 55) return fail("Retirement at or after age 55 needs an individual retirement board calculation.")
  if (!Number.isInteger(serviceYears) || serviceYears < 20 || serviceYears > 50 || !Number.isInteger(serviceMonths) || serviceMonths < 0 || serviceMonths > 11 || serviceYears > retirementAge - 18) return fail("Enter at least 20 full years of confirmed State Police service and valid full months consistent with your age.")
  if (!Number.isSafeInteger(finalCompensationCents) || finalCompensationCents <= 0 || finalCompensationCents > 100_000_000) return fail("Enter your final 12-month pensionable regular compensation, not your highest 3- or 5-year salary.")
  // Accrual in basis points × 12 avoids floating-point rounding on partial years.
  const extraMonths = (serviceYears - 20) * 12 + serviceMonths
  const raw = serviceEntry === "before_2012" ? 6000 * 12 + extraMonths * 300 : 5000 * 12 + extraMonths * 250
  const capped = raw >= 7500 * 12
  const numerator = Math.min(raw, 7500 * 12)
  const annual = finalCompensationCents * numerator / 120_000
  return { ok: true, annualCents: Math.round(annual), monthlyCents: Math.round(annual / 12), percentage: numerator / 1200, capped }
}
