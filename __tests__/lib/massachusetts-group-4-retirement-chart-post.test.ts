import { blogPosts } from "@/lib/blog-data"
import {
  GROUP_4_CHART_CALCULATOR_HREF,
  GROUP_4_CHART_DEFERRED_HREF,
  massachusettsGroup4RetirementChartPost,
} from "@/lib/blog/massachusetts-group-4-retirement-chart-post"
import { estimateGroup4Deferred } from "@/lib/group-4-deferred-retirement"
import { calculateAnnualPension, getBenefitFactor } from "@/lib/pension-calculations"

describe("Massachusetts Group 4 retirement chart blog post", () => {
  it("is exported in blogPosts with the expected slug, title, FAQs, and UTM links", () => {
    const ids = blogPosts.map((post) => post.id)
    expect(ids.filter((id) => id === "massachusetts-group-4-retirement-chart")).toHaveLength(1)

    const registered = blogPosts.find((post) => post.id === "massachusetts-group-4-retirement-chart")
    expect(registered).toBe(massachusettsGroup4RetirementChartPost)
    expect(massachusettsGroup4RetirementChartPost.title).toBe(
      "Massachusetts Group 4 Retirement Chart: Pre- and Post-2012 Age Factors",
    )
    expect(massachusettsGroup4RetirementChartPost.category).toBe("Retirement Groups")
    expect(massachusettsGroup4RetirementChartPost.author).toBe("Greg O")
    expect(massachusettsGroup4RetirementChartPost.faqs.length).toBeGreaterThanOrEqual(5)
    expect(massachusettsGroup4RetirementChartPost.content).toContain(GROUP_4_CHART_CALCULATOR_HREF)
    expect(massachusettsGroup4RetirementChartPost.content).toContain(GROUP_4_CHART_DEFERRED_HREF)
    expect(GROUP_4_CHART_CALCULATOR_HREF).toBe(
      "/calculator?utm_source=blog&utm_medium=organic&utm_campaign=group4_chart",
    )
    expect(GROUP_4_CHART_DEFERRED_HREF).toBe(
      "/calculator/group-4/deferred?utm_source=blog&utm_medium=organic&utm_campaign=group4_chart",
    )
    expect(massachusettsGroup4RetirementChartPost.content).toContain(
      "/blog/massachusetts-retirement-groups-1-4-complete-guide",
    )
    expect(massachusettsGroup4RetirementChartPost.content).toContain(
      "/blog/understanding-massachusetts-pension-options",
    )
    expect(massachusettsGroup4RetirementChartPost.content).toContain("$39 Complete Retirement Report")
  })

  it("keeps public copy free of banned words", () => {
    const publicCopy = [
      massachusettsGroup4RetirementChartPost.title,
      massachusettsGroup4RetirementChartPost.description,
      massachusettsGroup4RetirementChartPost.author,
      massachusettsGroup4RetirementChartPost.authorTitle,
      massachusettsGroup4RetirementChartPost.content,
      ...massachusettsGroup4RetirementChartPost.faqs.flatMap((faq) => [faq.question, faq.answer]),
      ...massachusettsGroup4RetirementChartPost.tags,
    ].join("\n")

    expect(publicCopy.toLowerCase()).not.toContain("cheap")
    expect(publicCopy).not.toContain("Oravec")
  })

  it("publishes pre-2012 and post-2012 Group 4 age factors that match pension-calculations", () => {
    expect(getBenefitFactor(45, "GROUP_4", "before_2012", 20)).toBeCloseTo(0.015, 5)
    expect(getBenefitFactor(49, "GROUP_4", "before_2012", 20)).toBeCloseTo(0.019, 5)
    expect(getBenefitFactor(50, "GROUP_4", "before_2012", 28)).toBeCloseTo(0.02, 5)
    expect(getBenefitFactor(54, "GROUP_4", "before_2012", 28)).toBeCloseTo(0.024, 5)
    expect(getBenefitFactor(55, "GROUP_4", "before_2012", 28)).toBeCloseTo(0.025, 5)

    expect(getBenefitFactor(50, "GROUP_4", "after_2012", 28)).toBeCloseTo(0.0145, 5)
    expect(getBenefitFactor(50, "GROUP_4", "after_2012", 30)).toBeCloseTo(0.01625, 5)
    expect(getBenefitFactor(55, "GROUP_4", "after_2012", 28)).toBeCloseTo(0.022, 5)
    expect(getBenefitFactor(55, "GROUP_4", "after_2012", 30)).toBeCloseTo(0.0225, 5)
    expect(getBenefitFactor(56, "GROUP_4", "after_2012", 28)).toBeCloseTo(0.0235, 5)
    expect(getBenefitFactor(56, "GROUP_4", "after_2012", 30)).toBeCloseTo(0.02375, 5)
    expect(getBenefitFactor(57, "GROUP_4", "after_2012", 32)).toBeCloseTo(0.025, 5)

    const content = massachusettsGroup4RetirementChartPost.content
    expect(content).toContain("1.1%")
    expect(content).toContain("1.4%")
    expect(content).toContain("1.5%")
    expect(content).toContain("2.0%")
    expect(content).toContain("2.4%")
    expect(content).toContain("2.5%")
    expect(content).toContain("1.45%")
    expect(content).toContain("1.625%")
    expect(content).toContain("2.20%")
    expect(content).toContain("2.25%")
    expect(content).toContain("2.50%")
    expect(content).toContain("2.500%")
  })

  it("matches the worked dollar examples to the calculator and deferred estimator", () => {
    expect(calculateAnnualPension(105000, 50, 28, "A", "GROUP_4", "before_2012")).toBeCloseTo(58800, 2)
    expect(calculateAnnualPension(105000, 55, 28, "A", "GROUP_4", "before_2012")).toBeCloseTo(73500, 2)
    expect(calculateAnnualPension(105000, 55, 32, "A", "GROUP_4", "before_2012")).toBeCloseTo(84000, 2)

    expect(calculateAnnualPension(105000, 55, 28, "A", "GROUP_4", "after_2012")).toBeCloseTo(64680, 2)
    expect(calculateAnnualPension(105000, 55, 30, "A", "GROUP_4", "after_2012")).toBeCloseTo(70875, 2)
    expect(calculateAnnualPension(105000, 57, 32, "A", "GROUP_4", "after_2012")).toBeCloseTo(84000, 2)

    const deferredBase = {
      birthDate: "1960-06-15",
      serviceYears: 20,
      serviceMonths: 0,
      averageCompensationCents: 9_500_000,
      confirmedScope: true,
    }
    const startAt44 = estimateGroup4Deferred({
      ...deferredBase,
      separationDate: "2004-07-01",
      benefitStartDate: "2004-08-01",
    })
    const startAt45 = estimateGroup4Deferred({
      ...deferredBase,
      separationDate: "2004-07-01",
      benefitStartDate: "2005-06-15",
    })
    const startAt56 = estimateGroup4Deferred({
      ...deferredBase,
      separationDate: "2004-07-01",
      benefitStartDate: "2016-06-15",
    })

    expect(startAt44).toMatchObject({ ok: true, startAge: 44, factorGroup: 4, ratePercent: 1.4 })
    expect(startAt45).toMatchObject({ ok: true, startAge: 45, factorGroup: 1, ratePercent: 0.5 })
    expect(startAt56).toMatchObject({ ok: true, startAge: 56, factorGroup: 4, ratePercent: 2.5 })
    expect(95000 * 0.014 * 20).toBe(26600)
    expect(95000 * 0.005 * 20).toBe(9500)
    expect(95000 * 0.025 * 20).toBe(47500)

    const content = massachusettsGroup4RetirementChartPost.content
    expect(content).toContain("$58,800")
    expect(content).toContain("$4,900")
    expect(content).toContain("$73,500")
    expect(content).toContain("$6,125")
    expect(content).toContain("$14,700")
    expect(content).toContain("$84,000")
    expect(content).toContain("$7,000")
    expect(content).toContain("$64,680")
    expect(content).toContain("$5,390")
    expect(content).toContain("$70,875")
    expect(content).toContain("$5,906.25")
    expect(content).toContain("$26,600")
    expect(content).toContain("$9,500")
    expect(content).toContain("$47,500")
  })
})
