import { readFileSync } from "fs"
import { join } from "path"
import { blogPosts } from "@/lib/blog-data"
import {
  RPLUS_TRANSFER_TEACHERS_HREF,
  mtrsRetirementPlus180DayTransferPost,
} from "@/lib/blog/mtrs-retirementplus-180-day-transfer-post"
import {
  OPTION_C_GUIDE_CALCULATOR_HREF,
  OPTION_C_GUIDE_TEACHERS_HREF,
  isOptionCWorthItMassachusettsPost,
} from "@/lib/blog/is-option-c-worth-it-massachusetts-post"
import {
  BUYBACK_GUIDE_CALCULATOR_HREF,
  BUYBACK_GUIDE_TEACHERS_HREF,
  massachusettsPensionServiceCreditBuybackPost,
} from "@/lib/blog/massachusetts-pension-service-credit-buyback-post"
import { mtrsRetirementChartPost } from "@/lib/blog/mtrs-retirement-chart-post"
import { calculateMTRSPension } from "@/lib/mtrs-calculations"
import { getMTRSOptionCFactor } from "@/lib/mtrs-option-c"
import { ORGANIC_CONVERSION_PATHS } from "@/lib/seo/organic-conversion-paths"

function publicCopy(post: {
  title: string
  description: string
  author: string
  authorTitle: string
  content: string
  faqs: Array<{ question: string; answer: string }>
  tags: string[]
}): string {
  return [
    post.title,
    post.description,
    post.author,
    post.authorTitle,
    post.content,
    ...post.faqs.flatMap((faq) => [faq.question, faq.answer]),
    ...post.tags,
  ].join("\n")
}

describe("MassPension conversion upgrade #2 guides", () => {
  it("registers the three new guides once in blogPosts and the sitemap source", () => {
    const ids = blogPosts.map((post) => post.id)
    for (const id of [
      "mtrs-retirementplus-180-day-transfer",
      "is-option-c-worth-it-massachusetts",
      "massachusetts-pension-service-credit-buyback",
    ]) {
      expect(ids.filter((value) => value === id)).toHaveLength(1)
    }
    const sitemap = readFileSync(join(process.cwd(), "app/sitemap.ts"), "utf8")
    expect(sitemap).toContain("blogPosts.map")
    expect(sitemap).toContain("/llms.txt")
  })

  it("keeps public copy free of banned words", () => {
    for (const post of [
      mtrsRetirementPlus180DayTransferPost,
      isOptionCWorthItMassachusettsPost,
      massachusettsPensionServiceCreditBuybackPost,
    ]) {
      const copy = publicCopy(post).toLowerCase()
      expect(copy).not.toContain("cheap")
      expect(copy).not.toContain("oravec")
    }
  })

  it("publishes RetirementPlus transfer rules, tables, CTAs, and FAQ schema fields", () => {
    expect(mtrsRetirementPlus180DayTransferPost.faqs.length).toBeGreaterThanOrEqual(5)
    expect(mtrsRetirementPlus180DayTransferPost.content).toContain("<table>")
    expect(mtrsRetirementPlus180DayTransferPost.content).toContain("180 days")
    expect(mtrsRetirementPlus180DayTransferPost.content).toContain("July 1, 2022")
    expect(mtrsRetirementPlus180DayTransferPost.content).toContain("11%")
    expect(mtrsRetirementPlus180DayTransferPost.content).toContain("$39 Complete Retirement Report")
    expect(mtrsRetirementPlus180DayTransferPost.content).toContain(RPLUS_TRANSFER_TEACHERS_HREF)
    expect(RPLUS_TRANSFER_TEACHERS_HREF).toBe(
      "/teachers?utm_source=blog&utm_medium=organic&utm_campaign=rplus_180_day",
    )
    expect(calculateMTRSPension({
      age: 60,
      yearsOfService: 32,
      averageSalary: 85000,
      serviceEntry: "before_2012",
      retirementPlus: true,
      option: "A",
    }).annualPension).toBeCloseTo(68000, 2)
    expect(mtrsRetirementPlus180DayTransferPost.content).toContain("$68,000")
    expect(mtrsRetirementPlus180DayTransferPost.content).toContain("$39,532.50")
  })

  it("publishes Option C break-even math that matches the MTRS factor table", () => {
    expect(getMTRSOptionCFactor(62, 62)).toBeCloseTo(0.9034, 4)
    expect(getMTRSOptionCFactor(62, 57)).toBeCloseTo(0.8844, 4)
    expect(getMTRSOptionCFactor(62, 52)).toBeCloseTo(0.8661, 4)

    const optionA = calculateMTRSPension({
      age: 62,
      yearsOfService: 25,
      averageSalary: 80000,
      serviceEntry: "before_2012",
      retirementPlus: false,
      option: "A",
    }).annualPension
    expect(optionA).toBeCloseTo(44000, 2)

    const sameAge = calculateMTRSPension({
      age: 62,
      yearsOfService: 25,
      averageSalary: 80000,
      serviceEntry: "before_2012",
      retirementPlus: false,
      option: "C",
      optionCMemberAge: "62",
      beneficiaryAge: "62",
    })
    expect(sameAge.annualPension).toBeCloseTo(39749.6, 2)
    expect(sameAge.survivorAnnualPension).toBeCloseTo(26499.733, 2)

    const content = isOptionCWorthItMassachusettsPost.content
    expect(content).toContain("$39,749.60")
    expect(content).toContain("$26,499.73")
    expect(content).toContain("$38,913.60")
    expect(content).toContain("$38,108.40")
    expect(content).toContain("two-thirds")
    expect(content).toContain("pop")
    expect(content).toContain(OPTION_C_GUIDE_CALCULATOR_HREF)
    expect(content).toContain(OPTION_C_GUIDE_TEACHERS_HREF)
    expect(content).toContain("$39 Complete Retirement Report")
    expect(isOptionCWorthItMassachusettsPost.faqs.length).toBeGreaterThanOrEqual(5)
  })

  it("publishes the combined MTRS and state buyback guide", () => {
    const content = massachusettsPensionServiceCreditBuybackPost.content
    expect(content).toContain("M.G.L. c. 32, § 4(1)(h)")
    expect(content).toContain("7.0%")
    expect(content).toContain("3.5%")
    expect(content).toContain("10 years")
    expect(content).toContain(BUYBACK_GUIDE_CALCULATOR_HREF)
    expect(content).toContain(BUYBACK_GUIDE_TEACHERS_HREF)
    expect(content).toContain("$39 Complete Retirement Report")
    expect(massachusettsPensionServiceCreditBuybackPost.faqs.length).toBeGreaterThanOrEqual(5)
  })

  it("adds a Tier 1 vs Tier 2 comparison table to the MTRS chart", () => {
    expect(mtrsRetirementChartPost.content).toContain("Tier 1 (before April 2, 2012)")
    expect(mtrsRetirementChartPost.content).toContain("Tier 2, fewer than 30 years")
    expect(mtrsRetirementChartPost.content).toContain("1.875%")
    expect(mtrsRetirementChartPost.content).toContain("/blog/mtrs-retirementplus-180-day-transfer")
  })

  it("puts the new guides on the organic conversion path list", () => {
    expect(ORGANIC_CONVERSION_PATHS).toEqual(
      expect.arrayContaining([
        "/blog/mtrs-retirementplus-180-day-transfer",
        "/blog/is-option-c-worth-it-massachusetts",
        "/blog/massachusetts-pension-service-credit-buyback",
      ]),
    )
  })
})

describe("llms.txt AEO index", () => {
  it("indexes the core tools, statutory scope, and new guides", () => {
    const llms = readFileSync(join(process.cwd(), "public/llms.txt"), "utf8")
    for (const path of [
      "/teachers",
      "/calculator",
      "/resources/benefit-factors",
      "/resources/groups",
      "/social-security",
      "/methodology",
      "/faq",
      "/blog/mtrs-retirement-chart",
      "/blog/massachusetts-group-4-retirement-chart",
      "/blog/mtrs-retirementplus-180-day-transfer",
      "/blog/is-option-c-worth-it-massachusetts",
      "/blog/massachusetts-pension-service-credit-buyback",
    ]) {
      expect(llms).toContain(`https://www.masspension.com${path}`)
    }
    expect(llms).toContain("M.G.L. Chapter 32")
    expect(llms).toContain("RetirementPlus")
    expect(llms).toContain("Social Security Fairness Act")
    expect(llms).toContain("$39")
    expect(llms.toLowerCase()).not.toContain("cheap")
    expect(llms.toLowerCase()).not.toContain("oravec")
  })
})
