/**
 * Worked examples from MTRS publications.
 *
 * Tier 1 and Tier 2 Option A figures are taken from the benefit-estimate
 * worksheet in "Your MTRS Benefits" (Appendix C) and the Membership Tier 2
 * retirement-percentage chart. Veteran benefit ($300 in those worksheets) is
 * not part of this pension formula and is excluded here.
 *
 * Sources: see the header comment in lib/mtrs-calculations.ts.
 */

import {
  calculateMTRSPension,
  calculateRetirementPlusBonus,
  getMTRSBenefitFactor,
  mtrsServiceYearsForPercentage,
} from "@/lib/mtrs-calculations"
import { getBenefitFactor } from "@/lib/pension-calculations"

describe("MTRS RetirementPlus and Tier 2 age factors", () => {
  test("Tier 1 worksheet: age 58, 35 years, $65,000, RetirementPlus, Option A", () => {
    // Booklet: factor 0.018 × 35 = 63% + 22% R+ = 85%, capped at 80% → $52,000.
    const result = calculateMTRSPension({
      age: 58,
      yearsOfService: 35,
      averageSalary: 65000,
      serviceEntry: "before_2012",
      retirementPlus: true,
      option: "A",
    })

    expect(result.eligible).toBe(true)
    expect(result.baseFactor).toBeCloseTo(0.018, 5)
    expect(result.retirementPlusPercentage).toBeCloseTo(0.22, 5)
    expect(result.totalPercentage).toBeCloseTo(0.8, 5)
    expect(result.cappedAt80).toBe(true)
    expect(result.annualPension).toBeCloseTo(52000, 2)
    expect(result.usedTier2ThirtyYearTable).toBe(false)
  })

  test("Tier 2 under 30 years: age 60, 28 years, $60,000 does not get RetirementPlus", () => {
    // Booklet: factor 0.0145 × 28 = 40.60%, R+ $0 → $24,360.
    const result = calculateMTRSPension({
      age: 60,
      yearsOfService: 28,
      averageSalary: 60000,
      serviceEntry: "after_2012",
      retirementPlus: true,
      option: "A",
    })

    expect(result.baseFactor).toBeCloseTo(0.0145, 5)
    expect(result.retirementPlusPercentage).toBe(0)
    expect(result.basePercentage).toBeCloseTo(0.406, 5)
    expect(result.annualPension).toBeCloseTo(24360, 2)
    expect(result.usedTier2ThirtyYearTable).toBe(false)
  })

  test("Tier 2 with 30 years: age 60, $63,000 uses the 23-year threshold and the 30-year table", () => {
    // Booklet: factor 0.01625 × 30 = 48.75% + 14% R+ = 62.75% → $39,532.50
    // (the worksheet prints $39,533 before the separate $300 veteran benefit).
    const result = calculateMTRSPension({
      age: 60,
      yearsOfService: 30,
      averageSalary: 63000,
      serviceEntry: "after_2012",
      retirementPlus: true,
      option: "A",
    })

    expect(result.baseFactor).toBeCloseTo(0.01625, 5)
    expect(result.retirementPlusThresholdYears).toBe(23)
    expect(result.retirementPlusPercentage).toBeCloseTo(0.14, 5)
    expect(result.totalPercentage).toBeCloseTo(0.6275, 5)
    expect(result.annualPension).toBeCloseTo(39532.5, 2)
    expect(result.usedTier2ThirtyYearTable).toBe(true)
    // The old pre-2012 factor at age 60 is 2.0%, which this case must not use.
    expect(result.baseFactor).not.toBeCloseTo(0.02, 5)
  })

  test("Tier 2 percentage chart: age 65 with 30 years caps RetirementPlus at 80%", () => {
    // Chart: regular 67.50% + 14% R+ exceeds 80%, so the allowance is 80%.
    const result = calculateMTRSPension({
      age: 65,
      yearsOfService: 30,
      averageSalary: 100000,
      serviceEntry: "after_2012",
      retirementPlus: true,
      option: "A",
    })

    expect(result.baseFactor).toBeCloseTo(0.0225, 5)
    expect(result.basePercentage).toBeCloseTo(0.675, 5)
    expect(result.totalPercentage).toBeCloseTo(0.8, 5)
    expect(result.cappedAt80).toBe(true)
    expect(result.annualPension).toBeCloseTo(80000, 2)
  })

  test("Tier 2 age 67 factor is 2.5% with or without 30 years", () => {
    expect(getMTRSBenefitFactor(67, "after_2012", 20)).toBeCloseTo(0.025, 5)
    expect(getMTRSBenefitFactor(70, "after_2012", 32)).toBeCloseTo(0.025, 5)
    expect(getMTRSBenefitFactor(60, "after_2012", 29)).toBeCloseTo(0.0145, 5)
    expect(getMTRSBenefitFactor(60, "after_2012", 30)).toBeCloseTo(0.01625, 5)
  })

  test("RetirementPlus uses whole years only and the tier threshold", () => {
    // 32.9 years: Tier 2 bonus is based on 32 full years → (32 − 23) × 2% = 18%.
    expect(calculateRetirementPlusBonus(true, 32.9, "after_2012")).toBeCloseTo(0.18, 5)
    expect(calculateRetirementPlusBonus(true, 32.9, "before_2012")).toBeCloseTo(0.16, 5)
    expect(calculateRetirementPlusBonus(true, 29.9, "after_2012")).toBe(0)
    expect(calculateRetirementPlusBonus(false, 35, "after_2012")).toBe(0)
  })

  test("partial months are dropped from the benefit percentage (Jane Educator example)", () => {
    // 32 years, 6 months, and 10 days → 32.6 years counted, not 32.6549.
    expect(mtrsServiceYearsForPercentage(32.6549)).toBeCloseTo(32.6, 5)

    const result = calculateMTRSPension({
      age: 60,
      yearsOfService: 32.6549,
      averageSalary: 100000,
      serviceEntry: "after_2012",
      retirementPlus: true,
      option: "A",
    })

    // 0.01625 × 32.6 = 52.975%, plus 18% R+ = 70.975%.
    expect(result.serviceYearsCounted).toBeCloseTo(32.6, 5)
    expect(result.retirementPlusPercentage).toBeCloseTo(0.18, 5)
    expect(result.totalPercentage).toBeCloseTo(0.01625 * 32.6 + 0.18, 5)
  })

  test("Tier 2 and MSERS Group 1 use the 30-year factor instead of the earlier membership rate", () => {
    const mtrsFactor = getMTRSBenefitFactor(60, "after_2012", 30)
    const earlierFactor = getBenefitFactor(60, "GROUP_1", "before_2012", 30)
    const msersFactor = getBenefitFactor(60, "GROUP_1", "after_2012", 30)
    expect(earlierFactor).toBeCloseTo(0.02, 5)
    expect(msersFactor).toBeCloseTo(0.01625, 5)
    expect(mtrsFactor).toBeCloseTo(0.01625, 5)
    expect(mtrsFactor).not.toBeCloseTo(earlierFactor, 5)
  })

  test("a Tier 2 member under age 60 is not eligible for superannuation", () => {
    const result = calculateMTRSPension({
      age: 59,
      yearsOfService: 30,
      averageSalary: 80000,
      serviceEntry: "after_2012",
      retirementPlus: true,
      option: "A",
    })
    expect(result.eligible).toBe(false)
    expect(result.baseFactor).toBe(0)
  })
})
