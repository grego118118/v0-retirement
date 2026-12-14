/**
 * MTRS (Massachusetts Teachers' Retirement System) calculations.
 *
 * Teachers are Group 1 members under M.G.L. c. 32. Membership Tier 1
 * (effective membership before April 2, 2012) uses the same Group 1 age
 * factors as the MSRB table in lib/pension-calculations.ts.
 *
 * Membership Tier 2 (effective membership on or after April 2, 2012) does
 * NOT fall back to that older table at 30 years. MTRS publishes two Tier 2
 * age-factor tables, both topping out at 2.5% at age 67:
 *   - fewer than 30 years of creditable service: 1.45% at age 60, then
 *     +0.15% per year (the general post-2012 Group 1 table)
 *   - 30 or more years: 1.625% at age 60, then +0.125% per year
 *
 * RetirementPlus (Chapter 114 of the Acts of 2000), only when the member
 * retires with at least 30 years of creditable service:
 *   - Tier 1: +2% of average salary for each full year of service over 24
 *   - Tier 2: +2% of average salary for each full year of service over 23
 * Partial years are not rounded up for the RetirementPlus percentage.
 * The pension percentage uses full years and full months (one decimal) and
 * drops a partial month. The combined benefit is capped at 80% of average
 * salary. Tier 2 average salary is the highest 5 consecutive years; Tier 1
 * is the highest 3. This module applies the caller's average as given.
 *
 * Sources (these agree; no conflicting rule was found):
 * - MTRS, "RetirementPlus", https://mtrs.state.ma.us/service/retirementplus/
 * - MTRS, "Membership Tier 1 vs. Tier 2",
 *   https://mtrs.state.ma.us/members/membership-tier-chart/
 * - MTRS, "Your MTRS Benefits" booklet (web edition dated April 1, 2026),
 *   Appendix C Option A age-factor table and RetirementPlus percentage table,
 *   https://mtrs.state.ma.us/wp-content/uploads/2025/08/YrMTRSBenefitsBooklet_04012026_WEB.pdf
 * - MTRS, "The Retirement percentage chart: Membership Tier 2",
 *   https://mtrs.state.ma.us/wp-content/uploads/2018/03/retirementpercentagechart-tier2.pdf
 * - PERAC / MTRS Actuarial Valuation Report as of January 1, 2025, section 10
 *   "Summary of Plan Provisions" (mass.gov): +2% for each full year above 24,
 *   or above 23 for members hired on or after April 2, 2012; Tier 2 benefit
 *   rate reduced 0.15% per year under 67 with fewer than 30 years, and 0.125%
 *   per year under 67 with 30 or more years.
 *   https://www.mass.gov/doc/mass-teachers-retirement-system-valuation-report-2025/download
 */

import {
  getBenefitFactor,
  calculatePensionWithOption,
  checkEligibility,
  MAX_PENSION_PERCENTAGE_OF_SALARY,
} from "@/lib/pension-calculations"

import { calculateMTRSOptionC } from "@/lib/mtrs-option-c"

export const RETIREMENT_PLUS_MIN_YOS = 30
export const RETIREMENT_PLUS_BONUS_PER_YEAR = 0.02
/** Tier 1 (membership before April 2, 2012). */
export const RETIREMENT_PLUS_BONUS_THRESHOLD_YEARS = 24
/** Tier 2 (membership on or after April 2, 2012). */
export const RETIREMENT_PLUS_TIER2_THRESHOLD_YEARS = 23

/**
 * Tier 2 Group 1 age factors (teachers are Group 1). Re-checked December 2026.
 *
 * Fewer than 30 years: 2.5% at age 67, minus 0.15% for each year under 67.
 * Age 60 = 1.45%. Superannuation is not available before age 60.
 *
 * MTRS states the age-60 anchors directly: without 30 years the factor is
 * 0.0145; with 30 years it is 0.01625.
 * https://mtrs.state.ma.us/members/membership-tier-chart/
 *
 * The year-by-year Group 1 columns are in "Your MTRS Benefits" (April 1, 2026
 * edition), Appendix C, Option A age factor table — Tier 2, "with less than
 * 30 years" and "with 30 years or more":
 * https://mtrs.state.ma.us/wp-content/uploads/2025/08/YrMTRSBenefitsBooklet_04012026_WEB.pdf
 *
 * The January 1, 2025 MTRS actuarial valuation, section 10, states the same
 * steps for members hired on or after April 2, 2012: 0.15% per year under 67
 * with fewer than 30 years, and 0.125% per year under 67 with 30 or more.
 * https://www.mass.gov/doc/mass-teachers-retirement-system-valuation-report-2025/download
 */
export const MTRS_TIER2_FACTORS_UNDER_30: Record<number, number> = {
  60: 0.0145,
  61: 0.016,
  62: 0.0175,
  63: 0.019,
  64: 0.0205,
  65: 0.022,
  66: 0.0235,
  67: 0.025,
}

/**
 * Tier 2 Group 1, 30 or more years. 2.5% at age 67, minus 0.125% per year
 * under 67. Age 60 = 1.625% (0.01625), which the MTRS tier chart states for
 * the 30-year case. This is not the pre-2012 Group 1 table (2.0% at age 60,
 * 2.5% at 65). Same sources as MTRS_TIER2_FACTORS_UNDER_30.
 */
export const MTRS_TIER2_FACTORS_30_PLUS: Record<number, number> = {
  60: 0.01625,
  61: 0.0175,
  62: 0.01875,
  63: 0.02,
  64: 0.02125,
  65: 0.0225,
  66: 0.02375,
  67: 0.025,
}

export interface MTRSInput {
  age: number
  yearsOfService: number
  averageSalary: number
  /** "before_2012" | "after_2012" (hired before/on-or-after April 2, 2012) */
  serviceEntry: string
  /** Explicitly include the RetirementPlus enhancement for an eligible participant */
  retirementPlus: boolean
  /** "A" | "B" | "C" */
  option: string
  /** Ages on the birthdays nearest to the retirement date, for Option C only. */
  optionCMemberAge?: string
  beneficiaryAge?: string
}

export interface MTRSResult {
  eligible: boolean
  eligibilityMessage: string
  baseFactor: number
  basePercentage: number
  retirementPlusPercentage: number
  /** 24 for Tier 1, 23 for Tier 2. */
  retirementPlusThresholdYears: number
  totalPercentage: number
  cappedAt80: boolean
  /** Years used in the percentage (full years and full months). */
  serviceYearsCounted: number
  baseAnnualPension: number
  annualPension: number
  monthlyPension: number
  survivorAnnualPension: number
  survivorMonthlyPension: number
  optionDescription: string
  optionWarning: string
  retirementPlusApplied: boolean
  /** True when the Tier 2 30-year age-factor table was used. */
  usedTier2ThirtyYearTable: boolean
}

export function retirementPlusThresholdYears(serviceEntry: string): number {
  return serviceEntry === "after_2012"
    ? RETIREMENT_PLUS_TIER2_THRESHOLD_YEARS
    : RETIREMENT_PLUS_BONUS_THRESHOLD_YEARS
}

/**
 * MTRS counts full years and full months toward the benefit percentage and
 * drops a partial month. 32.6549 years (32 years, 6 months, and extra days)
 * is counted as 32.6. See the Jane Educator example in the MTRS benefits booklet.
 */
export function mtrsServiceYearsForPercentage(yearsOfService: number): number {
  if (!Number.isFinite(yearsOfService) || yearsOfService <= 0) return 0
  return Math.floor(yearsOfService * 10) / 10
}

/**
 * Age factor for an MTRS superannuation estimate.
 * Tier 2 never uses the pre-April 2, 2012 Group 1 table, including at 30+ years.
 */
export function getMTRSBenefitFactor(
  age: number,
  serviceEntry: string,
  yearsOfService: number
): number {
  const wholeAge = Math.floor(age)

  if (serviceEntry !== "after_2012") {
    return getBenefitFactor(wholeAge, "GROUP_1", "before_2012", yearsOfService)
  }

  if (wholeAge < 60) return 0

  const table =
    yearsOfService >= RETIREMENT_PLUS_MIN_YOS
      ? MTRS_TIER2_FACTORS_30_PLUS
      : MTRS_TIER2_FACTORS_UNDER_30

  if (wholeAge >= 67) return table[67]
  return table[wholeAge] ?? 0
}

/**
 * The R+ enhancement: 2% per full year of creditable service beyond the
 * tier's threshold, available only when retiring with 30+ years.
 */
export function calculateRetirementPlusBonus(
  retirementPlus: boolean,
  yearsOfService: number,
  serviceEntry: string = "before_2012"
): number {
  if (!retirementPlus || yearsOfService < RETIREMENT_PLUS_MIN_YOS) return 0
  const bonusYears = Math.floor(yearsOfService) - retirementPlusThresholdYears(serviceEntry)
  return bonusYears > 0 ? bonusYears * RETIREMENT_PLUS_BONUS_PER_YEAR : 0
}

export function calculateMTRSPension(input: MTRSInput): MTRSResult {
  const { age, yearsOfService, averageSalary, serviceEntry, retirementPlus, option } = input

  const eligibility = checkEligibility(age, yearsOfService, "GROUP_1", serviceEntry)
  const serviceYearsCounted = mtrsServiceYearsForPercentage(yearsOfService)
  const usedTier2ThirtyYearTable = serviceEntry === "after_2012" && yearsOfService >= RETIREMENT_PLUS_MIN_YOS

  const baseFactor = getMTRSBenefitFactor(age, serviceEntry, yearsOfService)
  const basePercentage = baseFactor * serviceYearsCounted
  const retirementPlusPercentage = calculateRetirementPlusBonus(
    retirementPlus,
    yearsOfService,
    serviceEntry
  )

  const uncappedPercentage = basePercentage + retirementPlusPercentage
  const cappedAt80 = uncappedPercentage > MAX_PENSION_PERCENTAGE_OF_SALARY
  const totalPercentage = Math.min(uncappedPercentage, MAX_PENSION_PERCENTAGE_OF_SALARY)

  const baseAnnualPension = averageSalary * totalPercentage

  const optionC = option === "C"
    ? calculateMTRSOptionC(baseAnnualPension, age, input.optionCMemberAge, input.beneficiaryAge)
    : null
  const optionResult = option === "C"
    ? {
        pension: optionC?.pension ?? 0,
        survivorPension: optionC?.survivorPension ?? 0,
        description: "Option C – Joint & Survivor",
        warning: optionC
          ? ""
          : "Option C needs both ages at the birthdays closest to retirement and a matching published MTRS factor.",
      }
    : calculatePensionWithOption(baseAnnualPension, option, age, "", "GROUP_1")

  return {
    eligible: eligibility.eligible,
    eligibilityMessage: eligibility.message,
    baseFactor,
    basePercentage,
    retirementPlusPercentage,
    retirementPlusThresholdYears: retirementPlusThresholdYears(serviceEntry),
    totalPercentage,
    cappedAt80,
    serviceYearsCounted,
    baseAnnualPension,
    annualPension: optionResult.pension,
    monthlyPension: optionResult.pension / 12,
    survivorAnnualPension: optionResult.survivorPension,
    survivorMonthlyPension: optionResult.survivorPension / 12,
    optionDescription: optionResult.description,
    optionWarning: optionResult.warning,
    retirementPlusApplied: retirementPlusPercentage > 0,
    usedTier2ThirtyYearTable,
  }
}
