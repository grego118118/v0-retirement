import { blogPosts } from "@/lib/blog-data"
import {
  MTRS_CHART_BLOG_HREF,
  mtrsRetirementChartPost,
} from "@/lib/blog/mtrs-retirement-chart-post"
import { calculateMTRSPension, getMTRSBenefitFactor } from "@/lib/mtrs-calculations"
import { TEACHERS_PAGE_DESCRIPTION, TEACHERS_PAGE_TITLE } from "@/lib/teachers-seo"

describe("MTRS retirement chart blog post", () => {
  it("uses a unique slug and the teacher-guide conventions", () => {
    const ids = blogPosts.map((post) => post.id)
    expect(ids.filter((id) => id === "mtrs-retirement-chart")).toHaveLength(1)
    expect(mtrsRetirementChartPost.category).toBe("Teacher Retirement")
    expect(mtrsRetirementChartPost.author).toBe("Greg O")
    expect(mtrsRetirementChartPost.title.toLowerCase()).toContain("mtrs retirement chart")
  })

  it("keeps public copy free of banned words and invented social proof", () => {
    const publicCopy = [
      mtrsRetirementChartPost.title,
      mtrsRetirementChartPost.description,
      mtrsRetirementChartPost.content,
      ...mtrsRetirementChartPost.faqs.flatMap((faq) => [faq.question, faq.answer]),
    ].join("\n")

    expect(publicCopy.toLowerCase()).not.toContain("cheap")
    expect(publicCopy).not.toContain("Oravec")
    expect(publicCopy.toLowerCase()).not.toContain("testimonial")
  })

  it("links to /teachers with the requested chart-campaign UTMs", () => {
    expect(MTRS_CHART_BLOG_HREF).toBe(
      "/teachers?utm_source=blog&utm_medium=organic&utm_campaign=mtrs_chart",
    )
    expect(mtrsRetirementChartPost.content).toContain(MTRS_CHART_BLOG_HREF)
    expect(mtrsRetirementChartPost.content).toContain("$39 Complete Retirement Report")
  })

  it("publishes the verified Tier 1 and Tier 2 age factors", () => {
    expect(getMTRSBenefitFactor(55, "before_2012", 20)).toBeCloseTo(0.015, 5)
    expect(getMTRSBenefitFactor(60, "before_2012", 25)).toBeCloseTo(0.02, 5)
    expect(getMTRSBenefitFactor(65, "before_2012", 25)).toBeCloseTo(0.025, 5)
    expect(getMTRSBenefitFactor(60, "after_2012", 28)).toBeCloseTo(0.0145, 5)
    expect(getMTRSBenefitFactor(60, "after_2012", 30)).toBeCloseTo(0.01625, 5)
    expect(getMTRSBenefitFactor(67, "after_2012", 20)).toBeCloseTo(0.025, 5)

    expect(mtrsRetirementChartPost.content).toContain("1.5%")
    expect(mtrsRetirementChartPost.content).toContain("1.45%")
    expect(mtrsRetirementChartPost.content).toContain("1.625%")
    expect(mtrsRetirementChartPost.content).toContain("2.5%")
  })

  it("matches the worked Option A examples to the calculator", () => {
    const tier1Regular = calculateMTRSPension({
      age: 62,
      yearsOfService: 25,
      averageSalary: 80000,
      serviceEntry: "before_2012",
      retirementPlus: false,
      option: "A",
    })
    expect(tier1Regular.annualPension).toBeCloseTo(44000, 2)

    const tier1Cap = calculateMTRSPension({
      age: 60,
      yearsOfService: 32,
      averageSalary: 85000,
      serviceEntry: "before_2012",
      retirementPlus: true,
      option: "A",
    })
    expect(tier1Cap.annualPension).toBeCloseTo(68000, 2)
    expect(tier1Cap.totalPercentage).toBeCloseTo(0.8, 5)

    const tier2Under30 = calculateMTRSPension({
      age: 60,
      yearsOfService: 28,
      averageSalary: 60000,
      serviceEntry: "after_2012",
      retirementPlus: true,
      option: "A",
    })
    expect(tier2Under30.annualPension).toBeCloseTo(24360, 2)

    const tier2Thirty = calculateMTRSPension({
      age: 60,
      yearsOfService: 30,
      averageSalary: 63000,
      serviceEntry: "after_2012",
      retirementPlus: true,
      option: "A",
    })
    expect(tier2Thirty.totalPercentage).toBeCloseTo(0.6275, 5)
    expect(tier2Thirty.annualPension).toBeCloseTo(39532.5, 2)

    const tier2Cap = calculateMTRSPension({
      age: 65,
      yearsOfService: 30,
      averageSalary: 100000,
      serviceEntry: "after_2012",
      retirementPlus: true,
      option: "A",
    })
    expect(tier2Cap.annualPension).toBeCloseTo(80000, 2)

    expect(mtrsRetirementChartPost.content).toContain("$44,000 a year")
    expect(mtrsRetirementChartPost.content).toContain("$68,000 a year")
    expect(mtrsRetirementChartPost.content).toContain("$24,360 a year")
    expect(mtrsRetirementChartPost.content).toContain("$39,532.50 a year")
    expect(mtrsRetirementChartPost.content).toContain("$80,000 a year")
  })
})

describe("/teachers SERP copy", () => {
  it("targets the chart and calculator queries within a usable title length", () => {
    expect(TEACHERS_PAGE_TITLE).toBe("MTRS Retirement Chart & Calculator")
    expect(TEACHERS_PAGE_TITLE.length).toBeLessThanOrEqual(60)
    expect(TEACHERS_PAGE_DESCRIPTION.toLowerCase()).toContain("mtrs retirement chart")
    expect(TEACHERS_PAGE_DESCRIPTION.toLowerCase()).toContain(
      "massachusetts teacher retirement calculator",
    )
    expect(TEACHERS_PAGE_DESCRIPTION).toContain("$39 Complete Retirement Report PDF")
    expect(TEACHERS_PAGE_DESCRIPTION.length).toBeLessThanOrEqual(170)
  })
})
