/**
 * Lifetime totals and break-even ages for Massachusetts Options A, B, and C.
 *
 * Pure functions. COLA comes from calculateMassachusettsCOLA (3% of the first
 * $13,000 of the allowance, $390 annual cap). Option amounts come from
 * calculatePensionWithOption when a base pension is available.
 *
 * Payment convention: a member who retires at age R and lives through age L
 * receives one payment at each age from R through L, inclusive. The payment at
 * age R + k is the starting allowance after k Massachusetts COLA increases
 * (the first year has no COLA). That matches calculateRetirementBenefitsProjection,
 * which applies COLA only when years in retirement are greater than zero.
 *
 * Option C survivor payments start the year after the member's last payment.
 * The survivor receives two-thirds of the member's then-current allowance
 * (COLA already included) and keeps receiving the Massachusetts COLA until the
 * survivor reaches the scenario age. Option B does not pay a continuing
 * survivor pension; its survivor feature is a lump-sum refund of unrecovered
 * annuity savings, which this estimate cannot price without that balance.
 */

import { calculateMassachusettsCOLA } from "./ma-cola-calculator"
import { calculatePensionWithOption } from "../pension-calculations"

export const DEFAULT_LIFE_EXPECTANCY_AGES = [85, 90, 95] as const

export const LIFETIME_ESTIMATE_DISCLAIMER =
  "This is an estimate, not advice. Confirm the numbers and your option election with your retirement board."

export const COLA_RULE_NOTE =
  "Each total uses the Massachusetts COLA already in this calculator: 3% of the first $13,000 of the annual allowance, capped at $390 a year. The retirement year pays the starting allowance. Each later year adds that COLA, and the increase stays in the allowance."

export const OPTION_B_SURVIVOR_NOTE =
  "Option B does not pay a lifetime survivor pension. If you die before your annuity savings have been paid out through your allowance, the unrecovered balance is refunded to your beneficiary as a lump sum. That balance is not part of this calculation, so it is not included in the Option B total."

const DOLLAR_TIE = 0.5
const MAX_AGE = 120

export interface LifetimeOptionTotals {
  memberTotal: number
  survivorTotal: number
  lifetimeTotal: number
  survivorPaymentYears: number
}

export interface LifetimeScenario {
  lifeExpectancy: number
  memberPaymentYears: number
  options: {
    A: LifetimeOptionTotals
    B: LifetimeOptionTotals
    C: LifetimeOptionTotals
  }
}

export type OptionSide = "A" | "B" | "C" | "tie"

export interface BreakEvenComparison {
  versus: "B" | "C"
  survivorLifeExpectancy: number
  /** Member age at which cumulative household payments cross. Null when they do not. */
  age: number | null
  leaderBefore: OptionSide
  leaderAfter: OptionSide
  explanation: string
}

export interface StartingAnnualAmounts {
  A: number
  B: number
  C: number
  survivorC: number
}

export interface LifetimeOptionAnalysis {
  retirementAge: number
  beneficiaryAgeUsed: number
  beneficiaryAgeProvided: boolean
  usedFormula: boolean
  assumptionNote: string
  optionBSurvivorNote: string
  colaNote: string
  startingAnnual: StartingAnnualAmounts
  scenarios: LifetimeScenario[]
  breakEvens: BreakEvenComparison[]
  whatThisMeans: string
  disclaimer: string
}

export interface LifetimeAnalysisRequest {
  basePension?: number
  retirementAge: number
  retirementGroup?: string
  beneficiaryAge?: number | string | null
  lifeExpectancyAges?: number[]
  fallbackOptions?: {
    A?: number
    B?: number
    C?: number
    survivorC?: number
  }
}

export function formatLifetimeDollars(amount: number): string {
  const rounded = Number.isFinite(amount) ? Math.round(amount) : 0
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(rounded)
}

/** Allowance after `colaYears` Massachusetts COLA increases. Year 0 is the starting allowance. */
export function pensionAfterColaYears(baseAnnual: number, colaYears: number): number {
  if (!Number.isFinite(baseAnnual) || baseAnnual <= 0) return 0
  if (!Number.isFinite(colaYears) || colaYears <= 0) return baseAnnual
  return calculateMassachusettsCOLA(baseAnnual, Math.floor(colaYears)).finalAmount
}

/** Sum of annual payments over `paymentYears`, with COLA applied after the first year. */
export function accumulateColaPayments(baseAnnual: number, paymentYears: number): number {
  if (!Number.isFinite(baseAnnual) || baseAnnual <= 0) return 0
  if (!Number.isFinite(paymentYears) || paymentYears <= 0) return 0

  const years = Math.floor(paymentYears)
  let total = 0
  for (let yearIndex = 0; yearIndex < years; yearIndex++) {
    total += pensionAfterColaYears(baseAnnual, yearIndex)
  }
  return total
}

export function memberPaymentYears(retirementAge: number, throughAge: number): number {
  if (!Number.isFinite(retirementAge) || !Number.isFinite(throughAge)) return 0
  return Math.max(0, Math.round(throughAge) - Math.round(retirementAge) + 1)
}

/**
 * Years the survivor is paid after the member's last payment year.
 * Both people are assumed to live through `survivorLifeExpectancy`.
 */
export function survivorPaymentYears(params: {
  retirementAge: number
  deathAge: number
  beneficiaryAgeAtRetirement: number
  survivorLifeExpectancy: number
}): number {
  const memberYears = memberPaymentYears(params.retirementAge, params.deathAge)
  if (memberYears <= 0) return 0
  const beneficiaryAgeWhenSurvivorStarts =
    Math.round(params.beneficiaryAgeAtRetirement) + memberYears
  return Math.max(
    0,
    Math.round(params.survivorLifeExpectancy) - beneficiaryAgeWhenSurvivorStarts + 1
  )
}

/** Option C survivor dollars after the member's death, with COLA continuing. */
export function survivorBenefitTotal(params: {
  memberAnnual: number
  survivorAnnual: number
  memberPaymentYears: number
  survivorPaymentYears: number
}): number {
  const { memberAnnual, survivorAnnual, memberPaymentYears: memberYears, survivorPaymentYears: survivorYears } =
    params
  if (survivorYears <= 0 || survivorAnnual <= 0 || memberAnnual <= 0 || memberYears <= 0) return 0

  const memberAtLastYear = pensionAfterColaYears(memberAnnual, memberYears - 1)
  const ratio = survivorAnnual / memberAnnual
  return accumulateColaPayments(memberAtLastYear * ratio, survivorYears)
}

export function householdTotalAtDeath(params: {
  retirementAge: number
  deathAge: number
  memberAnnual: number
  survivorAnnual: number
  beneficiaryAgeAtRetirement: number
  survivorLifeExpectancy: number
}): LifetimeOptionTotals & { total: number } {
  const years = memberPaymentYears(params.retirementAge, params.deathAge)
  if (years <= 0 || params.memberAnnual <= 0) {
    return { memberTotal: 0, survivorTotal: 0, lifetimeTotal: 0, survivorPaymentYears: 0, total: 0 }
  }

  const memberTotal = accumulateColaPayments(params.memberAnnual, years)
  const survivorYears = survivorPaymentYears({
    retirementAge: params.retirementAge,
    deathAge: params.deathAge,
    beneficiaryAgeAtRetirement: params.beneficiaryAgeAtRetirement,
    survivorLifeExpectancy: params.survivorLifeExpectancy,
  })
  const survivorTotal = survivorBenefitTotal({
    memberAnnual: params.memberAnnual,
    survivorAnnual: params.survivorAnnual,
    memberPaymentYears: years,
    survivorPaymentYears: survivorYears,
  })
  const lifetimeTotal = memberTotal + survivorTotal
  return {
    memberTotal,
    survivorTotal,
    lifetimeTotal,
    survivorPaymentYears: survivorYears,
    total: lifetimeTotal,
  }
}

export interface BreakEvenInput {
  retirementAge: number
  optionAAnnual: number
  otherAnnual: number
  otherSurvivorAnnual: number
  beneficiaryAgeAtRetirement: number
  survivorLifeExpectancy: number
  versus: "B" | "C"
}

export function findBreakEvenAge(input: BreakEvenInput): BreakEvenComparison {
  const retirementAge = Math.round(input.retirementAge)
  const survivorLifeExpectancy = Math.round(input.survivorLifeExpectancy)
  const beneficiaryAge = Math.round(input.beneficiaryAgeAtRetirement)
  const ageGap = retirementAge - beneficiaryAge
  const limit = Math.min(
    MAX_AGE,
    Math.max(retirementAge, survivorLifeExpectancy + Math.max(0, ageGap))
  )

  let first: OptionSide | null = null
  let crossAge: number | null = null
  let leaderAfter: OptionSide = "tie"

  for (let age = retirementAge; age <= limit; age++) {
    const optionA = householdTotalAtDeath({
      retirementAge,
      deathAge: age,
      memberAnnual: input.optionAAnnual,
      survivorAnnual: 0,
      beneficiaryAgeAtRetirement: beneficiaryAge,
      survivorLifeExpectancy,
    }).lifetimeTotal
    const other = householdTotalAtDeath({
      retirementAge,
      deathAge: age,
      memberAnnual: input.otherAnnual,
      survivorAnnual: input.otherSurvivorAnnual,
      beneficiaryAgeAtRetirement: beneficiaryAge,
      survivorLifeExpectancy,
    }).lifetimeTotal
    const leader = leaderOf(optionA, other, input.versus)
    leaderAfter = leader

    if (first == null || first === "tie") {
      first = leader
      continue
    }
    if (leader === "tie" || leader !== first) {
      crossAge = age
      break
    }
  }

  const leaderBefore: OptionSide = first ?? "tie"
  if (crossAge == null) leaderAfter = leaderBefore

  return {
    versus: input.versus,
    survivorLifeExpectancy,
    age: crossAge,
    leaderBefore,
    leaderAfter: crossAge == null ? leaderBefore : leaderAfter,
    explanation: breakEvenExplanation({
      versus: input.versus,
      age: crossAge,
      leaderBefore,
      leaderAfter: crossAge == null ? leaderBefore : leaderAfter,
      survivorLifeExpectancy,
    }),
  }
}

export function analyzeLifetimeOptions(request: LifetimeAnalysisRequest): LifetimeOptionAnalysis {
  const retirementAge = Math.round(request.retirementAge)
  const providedBeneficiaryAge = parseAge(request.beneficiaryAge)
  const beneficiaryAgeProvided = providedBeneficiaryAge != null
  const beneficiaryAgeUsed = providedBeneficiaryAge ?? retirementAge
  const horizons = normalizeHorizons(request.lifeExpectancyAges)
  const resolved = resolveOptionAnnuals(request)
  const safeRetirementAge = Number.isFinite(retirementAge) ? retirementAge : 0

  const scenarios = horizons.map((lifeExpectancy) =>
    buildScenario({
      retirementAge: safeRetirementAge,
      lifeExpectancy,
      beneficiaryAge: beneficiaryAgeUsed,
      starting: resolved.amounts,
    })
  )

  const breakEvens: BreakEvenComparison[] = []
  const primaryHorizon = horizons[0]
  breakEvens.push(
    findBreakEvenAge({
      retirementAge: safeRetirementAge,
      optionAAnnual: resolved.amounts.A,
      otherAnnual: resolved.amounts.B,
      otherSurvivorAnnual: 0,
      beneficiaryAgeAtRetirement: beneficiaryAgeUsed,
      survivorLifeExpectancy: primaryHorizon,
      versus: "B",
    })
  )
  for (const lifeExpectancy of horizons) {
    breakEvens.push(
      findBreakEvenAge({
        retirementAge: safeRetirementAge,
        optionAAnnual: resolved.amounts.A,
        otherAnnual: resolved.amounts.C,
        otherSurvivorAnnual: resolved.amounts.survivorC,
        beneficiaryAgeAtRetirement: beneficiaryAgeUsed,
        survivorLifeExpectancy: lifeExpectancy,
        versus: "C",
      })
    )
  }

  const assumptionNote = beneficiaryAgeProvided
    ? `Survivor payments use your beneficiary's age of ${beneficiaryAgeUsed} at retirement. Your beneficiary is assumed to live to the same age as you in each scenario. After you die, Option C pays two-thirds of the pension you were receiving, and the Massachusetts COLA continues on that amount.`
    : `Beneficiary age was not collected. This estimate assumes your beneficiary is the same age as you at retirement (age ${safeRetirementAge}) and lives to the same age as you in each scenario. Enter a beneficiary age on the calculator for a survivor total that uses their age.`

  const analysis: LifetimeOptionAnalysis = {
    retirementAge: safeRetirementAge,
    beneficiaryAgeUsed,
    beneficiaryAgeProvided,
    usedFormula: resolved.usedFormula,
    assumptionNote,
    optionBSurvivorNote: OPTION_B_SURVIVOR_NOTE,
    colaNote: COLA_RULE_NOTE,
    startingAnnual: resolved.amounts,
    scenarios,
    breakEvens,
    whatThisMeans: "",
    disclaimer: LIFETIME_ESTIMATE_DISCLAIMER,
  }
  analysis.whatThisMeans = buildWhatThisMeans(analysis)
  return analysis
}

export function normalizeRetirementGroup(group?: string): string {
  if (!group) return "GROUP_2"
  const match = group.toUpperCase().match(/GROUP_[1-4]/)
  return match ? match[0] : group
}

function resolveOptionAnnuals(request: LifetimeAnalysisRequest): {
  amounts: StartingAnnualAmounts
  usedFormula: boolean
} {
  const base = positiveNumber(request.basePension)
  const age = Math.round(request.retirementAge)
  if (base > 0 && age > 0 && age < MAX_AGE) {
    const group = normalizeRetirementGroup(request.retirementGroup)
    const beneficiaryAge = parseAge(request.beneficiaryAge)
    const beneficiaryAgeStr = beneficiaryAge != null ? String(beneficiaryAge) : ""
    const optionA = calculatePensionWithOption(base, "A", age, beneficiaryAgeStr, group)
    const optionB = calculatePensionWithOption(base, "B", age, beneficiaryAgeStr, group)
    const optionC = calculatePensionWithOption(base, "C", age, beneficiaryAgeStr, group)
    return {
      usedFormula: true,
      amounts: {
        A: optionA.pension,
        B: optionB.pension,
        C: optionC.pension,
        survivorC: optionC.survivorPension,
      },
    }
  }

  return {
    usedFormula: false,
    amounts: {
      A: positiveNumber(request.fallbackOptions?.A),
      B: positiveNumber(request.fallbackOptions?.B),
      C: positiveNumber(request.fallbackOptions?.C),
      survivorC: positiveNumber(request.fallbackOptions?.survivorC),
    },
  }
}

function buildScenario(params: {
  retirementAge: number
  lifeExpectancy: number
  beneficiaryAge: number
  starting: StartingAnnualAmounts
}): LifetimeScenario {
  const totalsFor = (memberAnnual: number, survivorAnnual: number): LifetimeOptionTotals => {
    const result = householdTotalAtDeath({
      retirementAge: params.retirementAge,
      deathAge: params.lifeExpectancy,
      memberAnnual,
      survivorAnnual,
      beneficiaryAgeAtRetirement: params.beneficiaryAge,
      survivorLifeExpectancy: params.lifeExpectancy,
    })
    return {
      memberTotal: result.memberTotal,
      survivorTotal: result.survivorTotal,
      lifetimeTotal: result.lifetimeTotal,
      survivorPaymentYears: result.survivorPaymentYears,
    }
  }

  return {
    lifeExpectancy: params.lifeExpectancy,
    memberPaymentYears: memberPaymentYears(params.retirementAge, params.lifeExpectancy),
    options: {
      A: totalsFor(params.starting.A, 0),
      B: totalsFor(params.starting.B, 0),
      C: totalsFor(params.starting.C, params.starting.survivorC),
    },
  }
}

function buildWhatThisMeans(analysis: LifetimeOptionAnalysis): string {
  const scenario = analysis.scenarios[0]
  if (!scenario || scenario.memberPaymentYears <= 0) {
    return `Your retirement age is ${analysis.retirementAge}. These life-expectancy scenarios do not extend past that age, so the lifetime totals are zero. A life expectancy older than your retirement age is what this comparison uses.`
  }

  const totals = {
    A: scenario.options.A.lifetimeTotal,
    B: scenario.options.B.lifetimeTotal,
    C: scenario.options.C.lifetimeTotal,
  }
  const best = (["A", "B", "C"] as const).reduce((leader, option) =>
    totals[option] > totals[leader] ? option : leader
  )
  const optionCBreakEven = analysis.breakEvens.find(
    (item) => item.versus === "C" && item.survivorLifeExpectancy === scenario.lifeExpectancy
  )

  let summary = `If you live to ${scenario.lifeExpectancy}, the estimated lifetime total is ${formatLifetimeDollars(totals.A)} for Option A, ${formatLifetimeDollars(totals.B)} for Option B, and ${formatLifetimeDollars(totals.C)} for Option C`
  if (scenario.options.C.survivorTotal > 0) {
    summary += `, including ${formatLifetimeDollars(scenario.options.C.survivorTotal)} paid to your survivor`
  }
  summary += `. Option ${best} pays the most in total dollars in that scenario.`

  if (optionCBreakEven?.age != null && optionCBreakEven.leaderBefore === "C" && optionCBreakEven.leaderAfter === "A") {
    summary += ` Option C pays more in total if you die before ${optionCBreakEven.age}, because your survivor keeps receiving a pension. At age ${optionCBreakEven.age} the totals cross, and Option A pays more if you live longer. This assumes your survivor lives to ${scenario.lifeExpectancy}.`
  } else if (optionCBreakEven?.age != null) {
    summary += ` The Option A and Option C totals cross at age ${optionCBreakEven.age}, assuming your survivor lives to ${scenario.lifeExpectancy}. Before that age the leader is ${leaderName(optionCBreakEven.leaderBefore)}. From that age on the leader is ${leaderName(optionCBreakEven.leaderAfter)}.`
  } else if (optionCBreakEven) {
    const leader = optionCBreakEven.leaderBefore === "tie" ? "The two options stay together" : `Option ${optionCBreakEven.leaderBefore} stays ahead`
    summary += ` ${leader} through age ${scenario.lifeExpectancy}, so Option A and Option C do not cross under that survivor horizon.`
  }

  summary +=
    " Option B pays a slightly smaller pension than Option A every year, so its lifetime total stays below Option A. The ages 90 and 95 in the table are the same comparison with a longer life."
  return summary
}

function leaderName(side: OptionSide): string {
  if (side === "tie") return "a tie"
  return `Option ${side}`
}

function breakEvenExplanation(params: {
  versus: "B" | "C"
  age: number | null
  leaderBefore: OptionSide
  leaderAfter: OptionSide
  survivorLifeExpectancy: number
}): string {
  const other = params.versus === "B" ? "Option B" : "Option C"
  if (params.age == null) {
    if (params.leaderBefore === "tie") {
      return `Option A and ${other} pay the same total at every age through ${params.survivorLifeExpectancy}.`
    }
    if (params.versus === "B" && params.leaderBefore === "A") {
      return `Option A and Option B do not cross. Option A pays more at every age through ${params.survivorLifeExpectancy}. Option B's survivor feature is a lump-sum contribution refund, which is not included in these totals.`
    }
    return `Option A and ${other} do not cross by the survivor horizon of age ${params.survivorLifeExpectancy}. ${leaderName(params.leaderBefore)} pays more at every age in this comparison.`
  }

  if (params.versus === "C" && params.leaderBefore === "C" && params.leaderAfter === "A") {
    return `Cumulative payments cross at age ${params.age}. Before that age, Option C pays more in total once survivor payments are counted. From age ${params.age} on, Option A has paid more in total. Your survivor is assumed to live to age ${params.survivorLifeExpectancy}.`
  }

  return `Cumulative payments for Option A and ${other} cross at age ${params.age}. Before that age the leader is ${leaderName(params.leaderBefore)}. From that age on the leader is ${leaderName(params.leaderAfter)}. The survivor horizon is age ${params.survivorLifeExpectancy}.`
}

function leaderOf(optionATotal: number, otherTotal: number, versus: "B" | "C"): OptionSide {
  const diff = optionATotal - otherTotal
  if (Math.abs(diff) < DOLLAR_TIE) return "tie"
  return diff > 0 ? "A" : versus
}

function normalizeHorizons(ages: number[] | undefined): number[] {
  const source = ages && ages.length > 0 ? ages : [...DEFAULT_LIFE_EXPECTANCY_AGES]
  const cleaned = source
    .map((age) => Math.round(age))
    .filter((age) => age >= 50 && age <= MAX_AGE)
  return cleaned.length > 0 ? [...new Set(cleaned)] : [...DEFAULT_LIFE_EXPECTANCY_AGES]
}

function parseAge(value: number | string | null | undefined): number | null {
  if (typeof value === "number" && Number.isFinite(value) && value > 0 && value < MAX_AGE) {
    return Math.round(value)
  }
  if (typeof value === "string" && value.trim()) {
    const parsed = Number.parseInt(value, 10)
    if (Number.isFinite(parsed) && parsed > 0 && parsed < MAX_AGE) return parsed
  }
  return null
}

function positiveNumber(value: number | undefined): number {
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) return 0
  return value
}
