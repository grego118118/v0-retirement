import { calculateMassachusettsCOLA } from "@/lib/pension/ma-cola-calculator"
import {
  LIFETIME_DISCLAIMER,
  LIFETIME_MILESTONE_AGES,
  analyzeLifetimeOptions,
  annualAllowanceAtAge,
  cumulativeAllowance,
  lifeExpectancyAtAge,
  survivorPayoutAfterDeath,
} from "@/lib/pension/lifetime-value"
import { buildReportOptions } from "@/lib/pension/report-options"
import { generatePensionReportHTML } from "@/lib/pdf/html-templates/pension-report-template"
import type { PensionCalculationData } from "@/lib/pdf/html-templates/pension-report-template"

/**
 * Closed form for an allowance that stays at or above the $13,000 COLA base:
 * year k (k = 0 at retirement) pays base + 390 * k.
 * Sum through n years = n * base + 390 * n * (n - 1) / 2.
 */
function flatColaCumulative(base: number, retirementAge: number, throughAge: number): number {
  const n = throughAge - retirementAge + 1
  if (n <= 0) return 0
  return n * base + (390 * n * (n - 1)) / 2
}

describe("lifetime value and break-even", () => {
  describe("life expectancy", () => {
    it("uses the SSA 2023 unisex table, rounded to a whole age", () => {
      const at65 = lifeExpectancyAtAge(65)
      expect(at65.maleRemainingYears).toBe(18.12)
      expect(at65.femaleRemainingYears).toBe(20.66)
      expect(at65.unisexRemainingYears).toBeCloseTo(19.39, 2)
      expect(at65.illustratedAge).toBe(84)

      const at60 = lifeExpectancyAtAge(60)
      expect(at60.maleRemainingYears).toBe(21.79)
      expect(at60.femaleRemainingYears).toBe(24.73)
      expect(at60.illustratedAge).toBe(83)
    })

    it("rounds a fractional age before looking up the table", () => {
      expect(lifeExpectancyAtAge(64.6).illustratedAge).toBe(lifeExpectancyAtAge(65).illustratedAge)
    })
  })

  describe("COLA path", () => {
    it("pays the starting allowance in the retirement year and then the capped COLA", () => {
      expect(annualAllowanceAtAge(60000, 65, 65)).toBe(60000)
      expect(annualAllowanceAtAge(60000, 65, 66)).toBe(60390)
      expect(annualAllowanceAtAge(60000, 65, 67)).toBe(60780)
      expect(annualAllowanceAtAge(60000, 65, 64)).toBe(0)
    })

    it("matches calculateMassachusettsCOLA for every year of a capped pension", () => {
      for (let year = 0; year <= 30; year++) {
        const expected = year === 0 ? 60000 : calculateMassachusettsCOLA(60000, year).finalAmount
        expect(annualAllowanceAtAge(60000, 65, 65 + year)).toBe(expected)
      }
    })

    it("applies 3% of the pension itself when the allowance is under $13,000", () => {
      // Year 1: 10,000 * 3% = $300. Year 2: 10,300 * 3% = $309.
      expect(annualAllowanceAtAge(10000, 65, 66)).toBe(10300)
      expect(annualAllowanceAtAge(10000, 65, 67)).toBe(10609)
      expect(annualAllowanceAtAge(10000, 65, 67)).toBe(calculateMassachusettsCOLA(10000, 2).finalAmount)
    })

    it("sums whole years from retirement through the milestone", () => {
      expect(cumulativeAllowance(60000, 65, 65)).toBe(60000)
      expect(cumulativeAllowance(60000, 65, 75)).toBe(flatColaCumulative(60000, 65, 75))
      expect(cumulativeAllowance(60000, 65, 75)).toBe(681450)
      expect(cumulativeAllowance(60000, 65, 70)).toBe(0 + flatColaCumulative(60000, 65, 70))
      expect(cumulativeAllowance(60000, 80, 75)).toBe(0)
    })
  })

  describe("break-even", () => {
    const group1 = {
      retirementAge: 65,
      beneficiaryAge: 65,
      optionAAnnual: 60000,
      optionBAnnual: 59400,
      optionCAnnual: 53400,
      optionCSurvivorAnnual: 35600,
    }

    it("finds the age where Option A total overtakes Option C for a same-age survivor", () => {
      const analysis = analyzeLifetimeOptions(group1)
      expect(analysis).not.toBeNull()
      const result = analysis!
      const cross = result.breakEvens.aOvertakesC

      expect(result.member.illustratedAge).toBe(84)
      expect(result.survivor.illustratedAge).toBe(84)
      expect(result.beneficiaryAgeAssumedSameAsMember).toBe(false)
      expect(result.highestIfMemberLives).toBe("A")

      expect(result.throughLifeExpectancy).toEqual({
        age: 84,
        A: 1274100,
        B: 1262100,
        C: 1142100,
      })

      expect(result.milestones.A.map((row) => row.total)).toEqual([
        681450, 1006800, 1341900, 1686750, 2041350,
      ])
      expect(result.milestones.B.map((row) => row.total)).toEqual([
        674850, 997200, 1329300, 1671150, 2022750,
      ])
      expect(result.milestones.C.map((row) => row.total)).toEqual([
        608850, 901200, 1203300, 1515150, 1836750,
      ])
      expect(result.milestones.A.map((row) => row.age)).toEqual([...LIFETIME_MILESTONE_AGES])

      // Die at 81: survivor still collects, and Option C's household total is larger.
      // Die at 82: Option A's checks have overtaken that household total.
      expect(cross.age).toBe(82)
      expect(cross.higherTotalYearBefore).toBe(1073040)
      expect(cross.lowerHouseholdYearBefore).toBe(1081290)
      expect(cross.higherTotalAtAge).toBe(1139670)
      expect(cross.lowerHouseholdAtAge).toBe(1101300)
      expect(cross.higherTotalAtAge!).toBeGreaterThan(cross.lowerHouseholdAtAge!)
      expect(cross.higherTotalYearBefore!).toBeLessThan(cross.lowerHouseholdYearBefore!)

      expect(result.breakEvens.bOvertakesC.age).toBe(82)
      // Option B has no continuing pension, so A is ahead from the first check.
      expect(result.breakEvens.aOvertakesB.age).toBe(65)
    })

    it("counts survivor checks only after death, with COLA on the allowance being paid", () => {
      const portionAt75 = survivorPayoutAfterDeath({
        optionCAnnual: 53400,
        survivorAnnualAtRetirement: 35600,
        retirementAge: 65,
        beneficiaryAgeAtRetirement: 65,
        memberDeathAge: 75,
        survivorThroughAge: 84,
      })
      // 9 survivor years starting from 2/3 of the COLA-adjusted Option C allowance at 75.
      expect(portionAt75).toBe(357840)

      const analysis = analyzeLifetimeOptions(group1)!
      const at75 = analysis.survivorScenarios.find((row) => row.memberDeathAge === 75)!
      expect(at75.optionCSurvivorPortion).toBe(357840)
      expect(at75.optionC).toBe(at75.optionA - (681450 - 608850) + 357840)
      expect(at75.optionB).toBe(cumulativeAllowance(59400, 65, 75))
      // A and B pay the member only. C's household total includes the survivor.
      expect(at75.optionA).toBe(681450)
      expect(at75.optionC).toBeGreaterThan(at75.optionA)

      const at90 = analysis.survivorScenarios.find((row) => row.memberDeathAge === 90)!
      expect(at90.optionCSurvivorPortion).toBe(0)
      expect(at90.optionC).toBe(cumulativeAllowance(53400, 65, 90))
    })

    it("moves the break-even later when the survivor is younger", () => {
      const sameAge = analyzeLifetimeOptions(group1)!.breakEvens.aOvertakesC.age!
      const younger = analyzeLifetimeOptions({ ...group1, beneficiaryAge: 55 })!
      expect(younger.survivor.illustratedAge).toBeGreaterThan(55)
      expect(younger.breakEvens.aOvertakesC.age!).toBeGreaterThan(sameAge)
    })

    it("does not report a crossover when Option C's own checks already exceed Option A", () => {
      const analysis = analyzeLifetimeOptions({
        retirementAge: 65,
        beneficiaryAge: 65,
        optionAAnnual: 40000,
        optionBAnnual: 39600,
        optionCAnnual: 50000,
        optionCSurvivorAnnual: 33333,
      })!
      expect(analysis.breakEvens.aOvertakesC.age).toBeNull()
      expect(analysis.highestIfMemberLives).toBe("C")
    })

    it("puts the break-even at retirement when there is no survivor pension to catch up", () => {
      const analysis = analyzeLifetimeOptions({
        ...group1,
        optionCSurvivorAnnual: 0,
      })!
      expect(analysis.breakEvens.aOvertakesC.age).toBe(65)
      expect(analysis.survivorScenarios.every((row) => row.optionCSurvivorPortion === 0)).toBe(true)
    })

    it("returns nothing for an age outside a retirement illustration", () => {
      expect(
        analyzeLifetimeOptions({ ...group1, retirementAge: 12 })
      ).toBeNull()
    })

    it("treats a missing beneficiary age as the member's age", () => {
      const analysis = analyzeLifetimeOptions({
        retirementAge: 65,
        optionAAnnual: 60000,
        optionBAnnual: 59400,
        optionCAnnual: 53400,
        optionCSurvivorAnnual: 35600,
      })!
      expect(analysis.beneficiaryAgeAssumedSameAsMember).toBe(true)
      expect(analysis.beneficiaryAge).toBe(65)
      expect(analysis.breakEvens.aOvertakesC.age).toBe(82)
    })

    it("states the life-expectancy and COLA disclaimer", () => {
      const analysis = analyzeLifetimeOptions(group1)!
      expect(analysis.disclaimer).toBe(LIFETIME_DISCLAIMER)
      expect(analysis.disclaimer).toMatch(/population average/i)
      expect(analysis.disclaimer).toMatch(/\$13,000/)
      expect(analysis.disclaimer).toMatch(/\$390/)
      expect(analysis.disclaimer).toMatch(/not a prediction/i)
      expect(analysis.colaAssumption).toMatch(/3%/)
      expect(analysis.lifeExpectancySource).toMatch(/Social Security Administration 2023/)
    })
  })

  describe("report option amounts", () => {
    it("builds A, B, and C from the base allowance with the option-factor tables", () => {
      const options = buildReportOptions({
        baseAnnualPension: 60000,
        retirementAge: 65,
        retirementGroup: "GROUP_1",
        beneficiaryAge: 65,
      })
      expect(options.A.annual).toBe(60000)
      expect(options.B.annual).toBe(59400)
      expect(options.B.reduction).toBeCloseTo(0.01, 5)
      // Group 1 ages 65/65 use the 0.89 factor. Survivor is two-thirds of that.
      expect(options.C.annual).toBe(53400)
      expect(options.C.survivorAnnual).toBe(35600)
      expect(options.C.reduction).toBeCloseTo(0.11, 5)
      expect(options.C.beneficiaryAge).toBe(65)
      expect(options.C.description).toContain("$53,400/year")
      expect(options.C.description).toContain("$35,600/year")
      expect(options.C.description).not.toMatch(/\$\d{4,}\/year/)
    })

    it("treats an MTRS label as Group 1", () => {
      const options = buildReportOptions({
        baseAnnualPension: 60000,
        retirementAge: 65,
        retirementGroup: "GROUP_1 (MTRS Teacher)",
        beneficiaryAge: "65",
      })
      expect(options.C.annual).toBe(53400)
    })
  })

  describe("paid report HTML", () => {
    function sampleReport(): PensionCalculationData {
      const options = buildReportOptions({
        baseAnnualPension: 60000,
        retirementAge: 65,
        retirementGroup: "GROUP_1",
        beneficiaryAge: 65,
      })
      return {
        currentAge: 65,
        plannedRetirementAge: 65,
        retirementGroup: "GROUP_1",
        serviceEntry: "before_2012",
        averageSalary: 80000,
        yearsOfService: 30,
        projectedYearsAtRetirement: 30,
        basePension: 60000,
        benefitFactor: 0.025,
        totalBenefitPercentage: 75,
        cappedAt80Percent: false,
        options,
        calculationDate: "2026-01-15",
      }
    }

    it("prints lifetime totals, the break-even age, and the disclaimer", () => {
      const html = generatePensionReportHTML(sampleReport(), {
        includeCOLAProjections: false,
        includeLifetimeInsight: true,
      })
      expect(html).toContain("Lifetime Dollars and Break-Even")
      expect(html).toContain("Option A total overtakes Option C at age 82")
      expect(html).toContain("If you live to 84, Option A pays you the most")
      expect(html).toContain("$1,274,100")
      expect(html).toContain("$681,450")
      expect(html).toContain("$1,139,670")
      expect(html).toContain("Through 75")
      expect(html).toContain("Through 95")
      expect(html).toContain("You die at")
      expect(html).toContain("population average")
      expect(html).toContain("$13,000")
      expect(html).toContain("$390")
      expect(html).toContain("Starting<br>annual")
      expect(html).toContain("Your checks<br>only")
      expect(html).toContain("Free 1-Page MTRS/MSERS Pre-Filing Checklist")
      expect(html).toContain("June 30")
    })

    it("formats Option C subtext with comma separators", () => {
      const data = sampleReport()
      data.options.C.description =
        "Option C: Joint & Survivor (66.67%) - Member: $47514/year, Survivor: $31676/year (ages 60/58)"
      const html = generatePensionReportHTML(data, {
        includeCOLAProjections: false,
        includeLifetimeInsight: true,
      })
      expect(html).toContain("Member: $47,514/year, Survivor: $31,676/year")
      expect(html).not.toContain("$47514/year")
      expect(html).not.toContain("$31676/year")
    })

    it("keeps the Survivor scenario intro with its table so the paragraph cannot split across pages", () => {
      const html = generatePensionReportHTML(sampleReport(), {
        includeCOLAProjections: false,
        includeLifetimeInsight: true,
      })
      expect(html).toContain('class="keep-together survivor-scenario"')
      expect(html).toContain("page-break-inside: avoid")
      expect(html).toContain("break-inside: avoid")
      expect(html).toMatch(
        /<div class="keep-together survivor-scenario">[\s\S]*Survivor scenario:[\s\S]*<table class="cola-table lifetime-table">[\s\S]*You die at[\s\S]*<\/table>\s*<\/div>/,
      )
      expect(html).toContain('class="section page-break allow-split"')
    })

    it("omits the section when the retirement age cannot be illustrated", () => {
      const data = sampleReport()
      data.plannedRetirementAge = 10
      const html = generatePensionReportHTML(data, {
        includeCOLAProjections: false,
        includeLifetimeInsight: true,
      })
      expect(html).not.toContain("Lifetime Dollars and Break-Even")
    })

    it("keeps the lifetime comparison out unless the paid flag is set", () => {
      const data = sampleReport()
      const byDefault = generatePensionReportHTML(data, { includeCOLAProjections: false })
      const explicitOff = generatePensionReportHTML(data, {
        includeCOLAProjections: false,
        includeLifetimeInsight: false,
      })
      for (const html of [byDefault, explicitOff]) {
        expect(html).toContain("Option A - Full Allowance")
        expect(html).not.toContain("Lifetime Dollars and Break-Even")
        expect(html).not.toContain("Option A total overtakes Option C")
        expect(html).not.toContain("Break-even age")
        expect(html).not.toContain("Free 1-Page MTRS/MSERS Pre-Filing Checklist")
      }
    })
  })
})
