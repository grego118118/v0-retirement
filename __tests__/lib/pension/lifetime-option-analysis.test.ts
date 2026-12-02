import { calculateMassachusettsCOLA } from "@/lib/pension/ma-cola-calculator"
import { calculatePensionWithOption } from "@/lib/pension-calculations"
import { generatePensionReportHTML, type PensionCalculationData } from "@/lib/pdf/html-templates/pension-report-template"
import {
  accumulateColaPayments,
  analyzeLifetimeOptions,
  findBreakEvenAge,
  formatLifetimeDollars,
  householdTotalAtDeath,
  LIFETIME_ESTIMATE_DISCLAIMER,
  memberPaymentYears,
  pensionAfterColaYears,
  survivorBenefitTotal,
  survivorPaymentYears,
} from "@/lib/pension/lifetime-option-analysis"

describe("COLA accumulation", () => {
  it("reuses calculateMassachusettsCOLA for each year of retirement", () => {
    expect(pensionAfterColaYears(50000, 0)).toBe(50000)
    expect(pensionAfterColaYears(50000, 1)).toBe(calculateMassachusettsCOLA(50000, 1).finalAmount)
    expect(pensionAfterColaYears(50000, 4)).toBe(calculateMassachusettsCOLA(50000, 4).finalAmount)

    const summed = [0, 1, 2, 3, 4].reduce(
      (total, year) => total + calculateMassachusettsCOLA(50000, year).finalAmount,
      0
    )
    expect(accumulateColaPayments(50000, 5)).toBeCloseTo(summed, 5)
  })

  it("adds the $390 cap each year when the allowance is above the $13,000 base", () => {
    // 3% of the full $80,000 would be $2,400. Massachusetts COLA adds $390.
    expect(pensionAfterColaYears(80000, 1) - 80000).toBeCloseTo(390, 5)
    expect(pensionAfterColaYears(80000, 2) - pensionAfterColaYears(80000, 1)).toBeCloseTo(390, 5)

    // Years 0, 1, and 2: 50,000 + 50,390 + 50,780.
    expect(accumulateColaPayments(50000, 3)).toBeCloseTo(151170, 5)
  })

  it("applies 3% when the allowance is under the $13,000 base", () => {
    expect(pensionAfterColaYears(10000, 1) - 10000).toBeCloseTo(300, 5)
    // 10,000 + 10,300 + 10,609 + 10,927.27
    expect(accumulateColaPayments(10000, 4)).toBeCloseTo(41836.27, 1)
  })

  it("returns zero for empty or invalid inputs", () => {
    expect(accumulateColaPayments(0, 10)).toBe(0)
    expect(accumulateColaPayments(-1000, 10)).toBe(0)
    expect(accumulateColaPayments(50000, 0)).toBe(0)
    expect(accumulateColaPayments(50000, -3)).toBe(0)
    expect(pensionAfterColaYears(Number.NaN, 2)).toBe(0)
    expect(memberPaymentYears(65, 64)).toBe(0)
  })
})

describe("survivor payout years", () => {
  it("pays the survivor for the age gap when the member lives to the scenario age", () => {
    // Retire at 65, beneficiary is 62, both live through 85: three survivor years.
    expect(
      survivorPaymentYears({
        retirementAge: 65,
        deathAge: 85,
        beneficiaryAgeAtRetirement: 62,
        survivorLifeExpectancy: 85,
      })
    ).toBe(3)
  })

  it("pays nothing after the member dies when the beneficiary is the same age", () => {
    expect(
      survivorPaymentYears({
        retirementAge: 65,
        deathAge: 85,
        beneficiaryAgeAtRetirement: 65,
        survivorLifeExpectancy: 85,
      })
    ).toBe(0)
  })

  it("counts the years a same-age survivor outlives an early death", () => {
    // Member dies at the end of age 65. Survivor, also 65 at retirement, lives through 85.
    expect(
      survivorPaymentYears({
        retirementAge: 65,
        deathAge: 65,
        beneficiaryAgeAtRetirement: 65,
        survivorLifeExpectancy: 85,
      })
    ).toBe(20)
  })
})

describe("break-even age", () => {
  it("crosses from Option C to Option A at the hand-computed age", () => {
    // Retirement 65. A $20,000, C $10,000, survivor $10,000, same-age beneficiary, horizon 67.
    // Die at 65: A = 20,000; C = 10,000 + two survivor years (10,000 + 10,300) = 30,300.
    // Die at 66: A = 40,390; C = 20,300 + one survivor year of 10,300 = 30,600.
    const at65 = householdTotalAtDeath({
      retirementAge: 65,
      deathAge: 65,
      memberAnnual: 10000,
      survivorAnnual: 10000,
      beneficiaryAgeAtRetirement: 65,
      survivorLifeExpectancy: 67,
    })
    expect(at65.memberTotal).toBeCloseTo(10000, 5)
    expect(at65.survivorTotal).toBeCloseTo(20300, 5)
    expect(at65.lifetimeTotal).toBeCloseTo(30300, 5)

    const optionAAt65 = householdTotalAtDeath({
      retirementAge: 65,
      deathAge: 65,
      memberAnnual: 20000,
      survivorAnnual: 0,
      beneficiaryAgeAtRetirement: 65,
      survivorLifeExpectancy: 67,
    })
    expect(optionAAt65.lifetimeTotal).toBeCloseTo(20000, 5)
    expect(at65.lifetimeTotal).toBeGreaterThan(optionAAt65.lifetimeTotal)

    const result = findBreakEvenAge({
      retirementAge: 65,
      optionAAnnual: 20000,
      otherAnnual: 10000,
      otherSurvivorAnnual: 10000,
      beneficiaryAgeAtRetirement: 65,
      survivorLifeExpectancy: 67,
      versus: "C",
    })

    expect(result.age).toBe(66)
    expect(result.leaderBefore).toBe("C")
    expect(result.leaderAfter).toBe("A")
    expect(result.explanation).toMatch(/cross at age 66/i)
    expect(result.explanation).toMatch(/survivor is assumed to live to age 67/i)
  })

  it("does not cross Option A and Option B when B is only a smaller member pension", () => {
    const result = findBreakEvenAge({
      retirementAge: 65,
      optionAAnnual: 50000,
      otherAnnual: 49500,
      otherSurvivorAnnual: 0,
      beneficiaryAgeAtRetirement: 62,
      survivorLifeExpectancy: 85,
      versus: "B",
    })

    expect(result.age).toBeNull()
    expect(result.leaderBefore).toBe("A")
    expect(result.explanation).toMatch(/do not cross/i)
    expect(result.explanation).toMatch(/lump-sum contribution refund/i)
  })

  it("keeps the survivor COLA on two-thirds of the member allowance at death", () => {
    // Two member years on a $10,000 Option C pension. Survivor starts at 2/3 of year 2.
    const total = survivorBenefitTotal({
      memberAnnual: 10000,
      survivorAnnual: 10000 * (2 / 3),
      memberPaymentYears: 2,
      survivorPaymentYears: 1,
    })
    const memberInSecondYear = pensionAfterColaYears(10000, 1)
    expect(total).toBeCloseTo(memberInSecondYear * (2 / 3), 5)
  })
})

describe("analyzeLifetimeOptions", () => {
  it("uses the option formulas and defaults to ages 85, 90, and 95", () => {
    const analysis = analyzeLifetimeOptions({
      basePension: 100000,
      retirementAge: 60,
      retirementGroup: "GROUP_1",
      beneficiaryAge: 58,
    })

    const optionA = calculatePensionWithOption(100000, "A", 60, "58", "GROUP_1")
    const optionB = calculatePensionWithOption(100000, "B", 60, "58", "GROUP_1")
    const optionC = calculatePensionWithOption(100000, "C", 60, "58", "GROUP_1")

    expect(analysis.usedFormula).toBe(true)
    expect(analysis.beneficiaryAgeProvided).toBe(true)
    expect(analysis.startingAnnual).toEqual({
      A: optionA.pension,
      B: optionB.pension,
      C: optionC.pension,
      survivorC: optionC.survivorPension,
    })
    // Group 1, ages 60 and 58, uses the 0.9065 factor.
    expect(analysis.startingAnnual.C).toBeCloseTo(90650, 5)
    expect(analysis.startingAnnual.survivorC).toBeCloseTo(60433.333, 2)

    expect(analysis.scenarios.map((scenario) => scenario.lifeExpectancy)).toEqual([85, 90, 95])
    expect(analysis.scenarios[0].options.C.survivorPaymentYears).toBe(2)
    expect(analysis.scenarios[1].options.A.lifetimeTotal).toBeGreaterThan(analysis.scenarios[0].options.A.lifetimeTotal)
    expect(analysis.scenarios[2].options.A.lifetimeTotal).toBeGreaterThan(analysis.scenarios[1].options.A.lifetimeTotal)
    expect(analysis.scenarios[0].options.A.lifetimeTotal).toBeGreaterThan(analysis.scenarios[0].options.B.lifetimeTotal)

    const optionCBreakEvens = analysis.breakEvens.filter((item) => item.versus === "C")
    expect(optionCBreakEvens).toHaveLength(3)
    expect(analysis.breakEvens.filter((item) => item.versus === "B")).toHaveLength(1)
    expect(analysis.breakEvens.find((item) => item.versus === "B")?.age).toBeNull()
    expect(analysis.whatThisMeans).toContain(formatLifetimeDollars(analysis.scenarios[0].options.A.lifetimeTotal))
    expect(analysis.disclaimer).toBe(LIFETIME_ESTIMATE_DISCLAIMER)
    expect(analysis.assumptionNote).toMatch(/age of 58/)
  })

  it("states the same-age assumption when beneficiary age was not collected", () => {
    const analysis = analyzeLifetimeOptions({
      basePension: 60000,
      retirementAge: 65,
      retirementGroup: "GROUP_1",
    })

    expect(analysis.beneficiaryAgeProvided).toBe(false)
    expect(analysis.beneficiaryAgeUsed).toBe(65)
    expect(analysis.assumptionNote).toMatch(/was not collected/i)
    expect(analysis.assumptionNote).toMatch(/same age as you at retirement \(age 65\)/)
    expect(analysis.scenarios[0].options.C.survivorPaymentYears).toBe(0)
  })

  it("accepts a beneficiary age string and a custom life expectancy", () => {
    const analysis = analyzeLifetimeOptions({
      basePension: 60000,
      retirementAge: 65,
      retirementGroup: "GROUP_1 (MTRS Teacher)",
      beneficiaryAge: "62",
      lifeExpectancyAges: [80],
    })

    expect(analysis.beneficiaryAgeUsed).toBe(62)
    expect(analysis.scenarios).toHaveLength(1)
    expect(analysis.scenarios[0].lifeExpectancy).toBe(80)
    // Normalized group label still selects the Group 1 age-65 factor (0.93).
    expect(analysis.startingAnnual.C).toBeCloseTo(60000 * 0.93, 5)
  })

  it("falls back to saved option amounts when there is no base pension", () => {
    const analysis = analyzeLifetimeOptions({
      retirementAge: 65,
      beneficiaryAge: 62,
      fallbackOptions: { A: 40000, B: 39600, C: 36000, survivorC: 24000 },
    })

    expect(analysis.usedFormula).toBe(false)
    expect(analysis.startingAnnual).toEqual({
      A: 40000,
      B: 39600,
      C: 36000,
      survivorC: 24000,
    })
  })
})

describe("paid report HTML gate", () => {
  const data: PensionCalculationData = {
    currentAge: 65,
    plannedRetirementAge: 65,
    retirementGroup: "GROUP_1",
    serviceEntry: "before_2012",
    averageSalary: 80000,
    yearsOfService: 30,
    projectedYearsAtRetirement: 30,
    basePension: 50000,
    benefitFactor: 0.025,
    totalBenefitPercentage: 62.5,
    cappedAt80Percent: false,
    options: {
      A: { annual: 1, monthly: 1, description: "Option A: Full Allowance (100%)" },
      B: { annual: 1, monthly: 1, description: "Option B", reduction: 0.01 },
      C: {
        annual: 1,
        monthly: 1,
        description: "Option C",
        reduction: 0.07,
        survivorAnnual: 1,
        survivorMonthly: 1,
        beneficiaryAge: 62,
      },
    },
    calculationDate: "2026-01-15",
  }

  it("keeps lifetime dollars out of the free PDF", () => {
    const html = generatePensionReportHTML(data, { includeLifetimeInsight: false })

    expect(html).toContain('<div class="option-amount">$1</div>')
    expect(html).not.toContain("Lifetime dollars and break-even age")
    expect(html).not.toContain("This is an estimate, not advice.")
    expect(html).not.toContain("What this means")
  })

  it("adds the lifetime section only for the paid report and prices options from the formulas", () => {
    const html = generatePensionReportHTML(data, { includeLifetimeInsight: true })

    expect(html).toContain("Lifetime dollars and break-even age")
    expect(html).toContain("What this means")
    expect(html).toContain("This is an estimate, not advice.")
    expect(html).toContain("Confirm the numbers and your option election with your retirement board.")
    expect(html).toContain("Live to 85")
    expect(html).toContain("Live to 90")
    expect(html).toContain("Live to 95")
    expect(html).toContain("A vs B")
    expect(html).toContain("A vs C")
    expect(html).toContain('<div class="option-amount">$50,000</div>')
    expect(html).not.toContain('<div class="option-amount">$1</div>')
    expect(html).toContain("age of 62")
  })
})
