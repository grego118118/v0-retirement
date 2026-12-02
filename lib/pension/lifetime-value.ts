/**
 * Paid-report lifetime dollars and option break-even.
 *
 * Formulas (whole years of age):
 * - Allowance at offset k years after retirement = Massachusetts COLA applied
 *   k times to the starting annual allowance (k = 0 in the retirement year).
 *   calculateMassachusettsCOLA is 3% of the first $13,000, capped at $390.
 *   For an allowance that stays at or above $13,000 that is base + 390 * k.
 * - Member total through age T = sum of the allowance at every age from
 *   retirement through T, inclusive.
 * - Option C survivor fraction = survivor allowance at retirement / member
 *   Option C allowance at retirement (2/3 in the option math).
 * - If the member dies at age D, the survivor's first check is two-thirds of
 *   the member's Option C allowance in the year of death (COLAs already
 *   granted stay in that starting amount). Later survivor years get the same
 *   capped COLA. Survivor checks run from the year after death through the
 *   survivor's illustrated lifespan age.
 * - Break-even age of a higher option over a lower one is the youngest age D
 *   at death where the higher option's member total exceeds the lower
 *   option's member total plus any survivor checks through the survivor's
 *   illustrated lifespan. Option A and Option B pay no continuing pension, so
 *   their survivor add-on is $0. Option A is larger than Option B every year.
 */

import { calculateMassachusettsCOLA } from "@/lib/pension/ma-cola-calculator"

export const LIFETIME_MILESTONE_AGES = [75, 80, 85, 90, 95] as const

export const LIFE_EXPECTANCY_SOURCE =
  "Social Security Administration 2023 period life table (2026 Trustees Report), unisex average of male and female remaining years, rounded to the nearest year"

export const COLA_ASSUMPTION =
  "Massachusetts COLA as modeled on this site: 3% of the first $13,000 of the annual allowance, capped at $390, once for each completed year after retirement, assumed granted every year"

export const LIFETIME_DISCLAIMER =
  "Life expectancy is a population average from the Social Security Administration 2023 period life table (the 2026 Trustees Report): the average of male and female remaining years at the starting age, rounded to the nearest year. It is not a prediction of how long you or your survivor will live. COLA uses the Massachusetts rule already modeled here — 3% of the first $13,000 of the annual allowance, capped at $390 in a year it is granted — and this illustration assumes a COLA is granted every year. The Legislature approves each year's COLA separately, and a skipped year lowers every total. Option B pays no continuing survivor pension; any lump-sum return of unused annuity savings depends on your contribution balance, which this estimate does not include. Figures are estimates for comparison, not an official Massachusetts State Retirement Board calculation."

/**
 * Remaining life expectancy in years. Index 0 is exact age 20.
 * Male then female, SSA 2023 period life table.
 */
const MALE_LE_FROM_20 = [
  56.69, 55.76, 54.83, 53.9, 52.98, 52.06, 51.14, 50.23, 49.32, 48.41,
  47.5, 46.6, 45.7, 44.81, 43.91, 43.02, 42.13, 41.24, 40.36, 39.47,
  38.59, 37.71, 36.83, 35.95, 35.08, 34.21, 33.34, 32.48, 31.62, 30.76,
  29.9, 29.05, 28.21, 27.38, 26.55, 25.73, 24.92, 24.12, 23.34, 22.56,
  21.79, 21.04, 20.29, 19.56, 18.83, 18.12, 17.41, 16.71, 16.02, 15.34,
  14.66, 14.0, 13.34, 12.69, 12.05, 11.42, 10.8, 10.19, 9.61, 9.04,
  8.5, 7.97, 7.46, 6.97, 6.5, 6.04, 5.61, 5.2, 4.81, 4.45,
  4.11, 3.8, 3.5, 3.23, 2.99, 2.77, 2.58, 2.41, 2.27, 2.15,
  2.04,
]

const FEMALE_LE_FROM_20 = [
  61.74, 60.77, 59.8, 58.83, 57.86, 56.9, 55.93, 54.97, 54.0, 53.04,
  52.08, 51.13, 50.18, 49.23, 48.28, 47.34, 46.39, 45.45, 44.51, 43.58,
  42.64, 41.71, 40.78, 39.86, 38.93, 38.01, 37.1, 36.18, 35.27, 34.36,
  33.45, 32.55, 31.66, 30.77, 29.89, 29.01, 28.14, 27.28, 26.42, 25.57,
  24.73, 23.9, 23.08, 22.27, 21.46, 20.66, 19.87, 19.08, 18.3, 17.53,
  16.76, 16.01, 15.26, 14.53, 13.81, 13.1, 12.41, 11.73, 11.08, 10.44,
  9.82, 9.22, 8.64, 8.08, 7.54, 7.02, 6.53, 6.05, 5.61, 5.19,
  4.8, 4.44, 4.1, 3.79, 3.5, 3.23, 2.99, 2.77, 2.57, 2.39,
  2.23,
]

const LIFE_TABLE_START_AGE = 20

export interface LifeExpectancy {
  age: number
  maleRemainingYears: number
  femaleRemainingYears: number
  unisexRemainingYears: number
  /** Age + rounded unisex remaining years. The age used as "lives to" in the illustration. */
  illustratedAge: number
}

export function lifeExpectancyAtAge(age: number): LifeExpectancy {
  const rounded = Math.round(age)
  const clamped = Math.min(
    LIFE_TABLE_START_AGE + MALE_LE_FROM_20.length - 1,
    Math.max(LIFE_TABLE_START_AGE, rounded)
  )
  const index = clamped - LIFE_TABLE_START_AGE
  const maleRemainingYears = MALE_LE_FROM_20[index]
  const femaleRemainingYears = FEMALE_LE_FROM_20[index]
  const unisexRemainingYears = (maleRemainingYears + femaleRemainingYears) / 2
  return {
    age: rounded,
    maleRemainingYears,
    femaleRemainingYears,
    unisexRemainingYears,
    illustratedAge: rounded + Math.round(unisexRemainingYears),
  }
}

/** Annual allowance received at `age`. No COLA in the retirement year. */
export function annualAllowanceAtAge(
  baseAnnual: number,
  retirementAge: number,
  age: number
): number {
  if (!Number.isFinite(baseAnnual) || baseAnnual <= 0) return 0
  const start = Math.round(retirementAge)
  const at = Math.round(age)
  if (at < start) return 0
  const yearsOfCola = at - start
  if (yearsOfCola <= 0) return baseAnnual
  return calculateMassachusettsCOLA(baseAnnual, yearsOfCola).finalAmount
}

/** Sum of allowances from retirement age through `throughAge`, inclusive. */
export function cumulativeAllowance(
  baseAnnual: number,
  retirementAge: number,
  throughAge: number
): number {
  const start = Math.round(retirementAge)
  const end = Math.round(throughAge)
  if (end < start) return 0
  let total = 0
  for (let age = start; age <= end; age++) {
    total += annualAllowanceAtAge(baseAnnual, start, age)
  }
  return total
}

export interface SurvivorPayoutInput {
  optionCAnnual: number
  survivorAnnualAtRetirement: number
  retirementAge: number
  beneficiaryAgeAtRetirement: number
  memberDeathAge: number
  survivorThroughAge: number
}

/**
 * Dollars the Option C survivor collects after the member's death, through
 * `survivorThroughAge`. The first survivor year starts from two-thirds of the
 * member's COLA-adjusted Option C allowance in the year of death.
 */
export function survivorPayoutAfterDeath(input: SurvivorPayoutInput): number {
  const start = Math.round(input.retirementAge)
  const deathAge = Math.round(input.memberDeathAge)
  const beneficiaryAge = Math.round(input.beneficiaryAgeAtRetirement)
  const throughAge = Math.round(input.survivorThroughAge)

  if (
    deathAge < start ||
    !Number.isFinite(input.optionCAnnual) ||
    input.optionCAnnual <= 0 ||
    !Number.isFinite(input.survivorAnnualAtRetirement) ||
    input.survivorAnnualAtRetirement <= 0
  ) {
    return 0
  }

  const fraction = input.survivorAnnualAtRetirement / input.optionCAnnual
  const memberAtDeath = annualAllowanceAtAge(input.optionCAnnual, start, deathAge)
  const survivorStart = memberAtDeath * fraction
  const survivorAgeAtDeath = beneficiaryAge + (deathAge - start)
  const firstCollectAge = survivorAgeAtDeath + 1
  if (firstCollectAge > throughAge || survivorStart <= 0) return 0

  let total = 0
  for (let age = firstCollectAge; age <= throughAge; age++) {
    const yearsOfCola = age - firstCollectAge
    total +=
      yearsOfCola === 0
        ? survivorStart
        : calculateMassachusettsCOLA(survivorStart, yearsOfCola).finalAmount
  }
  return total
}

export interface BreakEvenResult {
  higherOption: "A" | "B" | "C"
  lowerOption: "A" | "B" | "C"
  /** Youngest whole age at death where the higher option's total is larger. */
  age: number | null
  higherTotalAtAge: number | null
  lowerHouseholdAtAge: number | null
  higherTotalYearBefore: number | null
  lowerHouseholdYearBefore: number | null
}

export interface MilestoneTotal {
  age: number
  total: number
}

export interface SurvivorScenario {
  memberDeathAge: number
  optionA: number
  optionB: number
  optionC: number
  optionCSurvivorPortion: number
}

export interface LifetimeAnalysis {
  retirementAge: number
  beneficiaryAge: number
  beneficiaryAgeAssumedSameAsMember: boolean
  member: LifeExpectancy
  survivor: LifeExpectancy
  milestones: {
    A: MilestoneTotal[]
    B: MilestoneTotal[]
    C: MilestoneTotal[]
  }
  throughLifeExpectancy: { A: number; B: number; C: number; age: number }
  /** Option with the largest member-only total if the member lives to the illustrated age. */
  highestIfMemberLives: "A" | "B" | "C"
  survivorScenarios: SurvivorScenario[]
  breakEvens: {
    aOvertakesC: BreakEvenResult
    aOvertakesB: BreakEvenResult
    bOvertakesC: BreakEvenResult
  }
  disclaimer: string
  colaAssumption: string
  lifeExpectancySource: string
}

export interface LifetimeAnalysisInput {
  retirementAge: number
  /** Survivor's age when the member retires. Omitted means same age as the member. */
  beneficiaryAge?: number
  optionAAnnual: number
  optionBAnnual: number
  optionCAnnual: number
  optionCSurvivorAnnual: number
}

function finitePositive(value: number | undefined): boolean {
  return typeof value === "number" && Number.isFinite(value) && value >= 0
}

export function analyzeLifetimeOptions(input: LifetimeAnalysisInput): LifetimeAnalysis | null {
  if (!Number.isFinite(input.retirementAge)) return null
  const retirementAge = Math.round(input.retirementAge)
  if (retirementAge < 20 || retirementAge > 90) return null
  if (
    !finitePositive(input.optionAAnnual) ||
    !finitePositive(input.optionBAnnual) ||
    !finitePositive(input.optionCAnnual) ||
    !finitePositive(input.optionCSurvivorAnnual)
  ) {
    return null
  }

  const beneficiaryProvided =
    typeof input.beneficiaryAge === "number" &&
    Number.isFinite(input.beneficiaryAge) &&
    input.beneficiaryAge > 0
  const beneficiaryAge = beneficiaryProvided ? Math.round(input.beneficiaryAge as number) : retirementAge

  const member = lifeExpectancyAtAge(retirementAge)
  const survivor = lifeExpectancyAtAge(beneficiaryAge)

  const milestones = {
    A: LIFETIME_MILESTONE_AGES.map((age) => ({
      age,
      total: cumulativeAllowance(input.optionAAnnual, retirementAge, age),
    })),
    B: LIFETIME_MILESTONE_AGES.map((age) => ({
      age,
      total: cumulativeAllowance(input.optionBAnnual, retirementAge, age),
    })),
    C: LIFETIME_MILESTONE_AGES.map((age) => ({
      age,
      total: cumulativeAllowance(input.optionCAnnual, retirementAge, age),
    })),
  }

  const throughLifeExpectancy = {
    age: member.illustratedAge,
    A: cumulativeAllowance(input.optionAAnnual, retirementAge, member.illustratedAge),
    B: cumulativeAllowance(input.optionBAnnual, retirementAge, member.illustratedAge),
    C: cumulativeAllowance(input.optionCAnnual, retirementAge, member.illustratedAge),
  }

  const ranking: Array<["A" | "B" | "C", number]> = [
    ["A", throughLifeExpectancy.A],
    ["B", throughLifeExpectancy.B],
    ["C", throughLifeExpectancy.C],
  ]
  ranking.sort((left, right) => right[1] - left[1])
  const highestIfMemberLives = ranking[0][0]

  const survivorScenarios: SurvivorScenario[] = LIFETIME_MILESTONE_AGES.filter(
    (age) => age >= retirementAge
  ).map((memberDeathAge) => {
    const survivorPortion = survivorPayoutAfterDeath({
      optionCAnnual: input.optionCAnnual,
      survivorAnnualAtRetirement: input.optionCSurvivorAnnual,
      retirementAge,
      beneficiaryAgeAtRetirement: beneficiaryAge,
      memberDeathAge,
      survivorThroughAge: survivor.illustratedAge,
    })
    return {
      memberDeathAge,
      optionA: cumulativeAllowance(input.optionAAnnual, retirementAge, memberDeathAge),
      optionB: cumulativeAllowance(input.optionBAnnual, retirementAge, memberDeathAge),
      optionC:
        cumulativeAllowance(input.optionCAnnual, retirementAge, memberDeathAge) + survivorPortion,
      optionCSurvivorPortion: survivorPortion,
    }
  })

  const aOvertakesC = findBreakEvenAge({
    higherOption: "A",
    lowerOption: "C",
    higherAnnual: input.optionAAnnual,
    lowerAnnual: input.optionCAnnual,
    retirementAge,
    beneficiaryAge,
    survivorThroughAge: survivor.illustratedAge,
    optionCAnnual: input.optionCAnnual,
    optionCSurvivorAnnual: input.optionCSurvivorAnnual,
    lowerPaysSurvivor: true,
  })

  const bOvertakesC = findBreakEvenAge({
    higherOption: "B",
    lowerOption: "C",
    higherAnnual: input.optionBAnnual,
    lowerAnnual: input.optionCAnnual,
    retirementAge,
    beneficiaryAge,
    survivorThroughAge: survivor.illustratedAge,
    optionCAnnual: input.optionCAnnual,
    optionCSurvivorAnnual: input.optionCSurvivorAnnual,
    lowerPaysSurvivor: true,
  })

  const aOvertakesB = findBreakEvenAge({
    higherOption: "A",
    lowerOption: "B",
    higherAnnual: input.optionAAnnual,
    lowerAnnual: input.optionBAnnual,
    retirementAge,
    beneficiaryAge,
    survivorThroughAge: survivor.illustratedAge,
    optionCAnnual: input.optionCAnnual,
    optionCSurvivorAnnual: 0,
    lowerPaysSurvivor: false,
  })

  return {
    retirementAge,
    beneficiaryAge,
    beneficiaryAgeAssumedSameAsMember: !beneficiaryProvided,
    member,
    survivor,
    milestones,
    throughLifeExpectancy,
    highestIfMemberLives,
    survivorScenarios,
    breakEvens: { aOvertakesC, aOvertakesB, bOvertakesC },
    disclaimer: LIFETIME_DISCLAIMER,
    colaAssumption: COLA_ASSUMPTION,
    lifeExpectancySource: LIFE_EXPECTANCY_SOURCE,
  }
}

interface BreakEvenSearch {
  higherOption: "A" | "B" | "C"
  lowerOption: "A" | "B" | "C"
  higherAnnual: number
  lowerAnnual: number
  retirementAge: number
  beneficiaryAge: number
  survivorThroughAge: number
  optionCAnnual: number
  optionCSurvivorAnnual: number
  lowerPaysSurvivor: boolean
}

function householdAtDeath(
  memberAnnual: number,
  search: BreakEvenSearch,
  deathAge: number,
  includeSurvivor: boolean
): { memberTotal: number; household: number } {
  const memberTotal = cumulativeAllowance(memberAnnual, search.retirementAge, deathAge)
  if (!includeSurvivor) return { memberTotal, household: memberTotal }
  const survivorPortion = survivorPayoutAfterDeath({
    optionCAnnual: search.optionCAnnual,
    survivorAnnualAtRetirement: search.optionCSurvivorAnnual,
    retirementAge: search.retirementAge,
    beneficiaryAgeAtRetirement: search.beneficiaryAge,
    memberDeathAge: deathAge,
    survivorThroughAge: search.survivorThroughAge,
  })
  return { memberTotal, household: memberTotal + survivorPortion }
}

function findBreakEvenAge(search: BreakEvenSearch): BreakEvenResult {
  const empty: BreakEvenResult = {
    higherOption: search.higherOption,
    lowerOption: search.lowerOption,
    age: null,
    higherTotalAtAge: null,
    lowerHouseholdAtAge: null,
    higherTotalYearBefore: null,
    lowerHouseholdYearBefore: null,
  }

  if (search.higherAnnual <= 0 && search.lowerAnnual <= 0) return empty

  // Last member age at which the survivor is still within the illustrated lifespan.
  // Past this age the survivor add-on is $0, so a strictly higher annual allowance
  // has already finished any crossover.
  const lastAge = Math.max(
    search.retirementAge,
    search.retirementAge + (search.survivorThroughAge - search.beneficiaryAge)
  )
  const searchEnd = Math.min(lastAge + 1, 110)

  let previousHigher: number | null = null
  let previousLower: number | null = null

  for (let deathAge = search.retirementAge; deathAge <= searchEnd; deathAge++) {
    const higher = householdAtDeath(search.higherAnnual, search, deathAge, false)
    const lower = householdAtDeath(search.lowerAnnual, search, deathAge, search.lowerPaysSurvivor)
    if (higher.household > lower.household) {
      return {
        higherOption: search.higherOption,
        lowerOption: search.lowerOption,
        age: deathAge,
        higherTotalAtAge: higher.household,
        lowerHouseholdAtAge: lower.household,
        higherTotalYearBefore: previousHigher,
        lowerHouseholdYearBefore: previousLower,
      }
    }
    previousHigher = higher.household
    previousLower = lower.household
  }

  return empty
}
