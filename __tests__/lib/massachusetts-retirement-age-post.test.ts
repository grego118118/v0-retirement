import { readFileSync } from "fs"
import { join } from "path"
import { blogPosts } from "@/lib/blog-data"
import {
  MA_RETIREMENT_AGE_CALCULATOR_HREF,
  MA_RETIREMENT_AGE_TEACHERS_HREF,
  massachusettsRetirementAgePost,
} from "@/lib/blog/massachusetts-retirement-age-post"
import { calculateAnnualPension, getBenefitFactor } from "@/lib/pension-calculations"

function percentAppears(content: string, factor: number): boolean {
  const percent = factor * 100
  return [`${percent}%`, `${percent.toFixed(1)}%`, `${percent.toFixed(2)}%`, `${percent.toFixed(3)}%`].some(
    (label) => content.includes(label),
  )
}

describe("Massachusetts retirement age blog post", () => {
  it("is exported and registered in blogPosts with id massachusetts-retirement-age", () => {
    const ids = blogPosts.map((post) => post.id)
    expect(ids.filter((id) => id === "massachusetts-retirement-age")).toHaveLength(1)

    const registered = blogPosts.find((post) => post.id === "massachusetts-retirement-age")
    expect(registered).toBe(massachusettsRetirementAgePost)
    expect(massachusettsRetirementAgePost.id).toBe("massachusetts-retirement-age")
    expect(massachusettsRetirementAgePost.date).toBe("December 24, 2026")
    expect(massachusettsRetirementAgePost.author).toBe("Greg O")
    expect(massachusettsRetirementAgePost.authorTitle).toBe("Retirement Specialist")
    expect(massachusettsRetirementAgePost.category).toBe("Planning")
    expect(massachusettsRetirementAgePost.faqs.length).toBeGreaterThanOrEqual(6)
    expect(massachusettsRetirementAgePost.faqs.length).toBeLessThanOrEqual(7)
  })

  it("keeps public copy free of banned words", () => {
    const publicCopy = [
      massachusettsRetirementAgePost.title,
      massachusettsRetirementAgePost.description,
      massachusettsRetirementAgePost.author,
      massachusettsRetirementAgePost.authorTitle,
      massachusettsRetirementAgePost.content,
      ...massachusettsRetirementAgePost.faqs.flatMap((faq) => [faq.question, faq.answer]),
    ].join("\n")

    expect(publicCopy.toLowerCase()).not.toContain("cheap")
    expect(publicCopy.toLowerCase()).not.toContain("oravec")
  })

  it("publishes clean UTM links, related posts, and the $39 Complete Retirement Report CTA", () => {
    expect(MA_RETIREMENT_AGE_CALCULATOR_HREF).toBe(
      "/calculator?utm_source=blog&utm_medium=organic&utm_campaign=ma_retirement_age",
    )
    expect(MA_RETIREMENT_AGE_TEACHERS_HREF).toBe(
      "/teachers?utm_source=blog&utm_medium=organic&utm_campaign=ma_retirement_age",
    )
    expect(massachusettsRetirementAgePost.content).toContain(MA_RETIREMENT_AGE_CALCULATOR_HREF)
    expect(massachusettsRetirementAgePost.content).toContain(MA_RETIREMENT_AGE_TEACHERS_HREF)
    expect(massachusettsRetirementAgePost.content).toContain("$39 Complete Retirement Report")
    expect(massachusettsRetirementAgePost.content).toContain(
      "/blog/massachusetts-retirement-groups-1-4-complete-guide",
    )
    expect(massachusettsRetirementAgePost.content).toContain(
      "/blog/massachusetts-group-4-retirement-chart",
    )
    expect(massachusettsRetirementAgePost.content).toContain("/blog/mtrs-retirement-chart")
    expect(massachusettsRetirementAgePost.content).toContain(
      "/blog/when-should-a-massachusetts-teacher-retire",
    )
    expect(massachusettsRetirementAgePost.content).toContain(
      "/blog/what-does-vested-in-pension-mean",
    )
  })

  it("includes the post in the blog registry the sitemap reads", () => {
    const ids = blogPosts.map((post) => post.id)
    expect(ids).toContain("massachusetts-retirement-age")
    const sitemap = readFileSync(join(process.cwd(), "app/sitemap.ts"), "utf8")
    expect(sitemap).toContain("blogPosts.map")
    expect(sitemap).toContain("/blog/${post.id}")
  })

  it("publishes age factors that match pension-calculations", () => {
    const content = massachusettsRetirementAgePost.content

    const rows: Array<{
      age: number
      group: "GROUP_1" | "GROUP_2" | "GROUP_4"
      beforeYears: number
      afterUnder30Years: number
      afterThirtyYears: number
    }> = [
      { age: 50, group: "GROUP_4", beforeYears: 20, afterUnder30Years: 28, afterThirtyYears: 30 },
      { age: 51, group: "GROUP_4", beforeYears: 20, afterUnder30Years: 28, afterThirtyYears: 30 },
      { age: 52, group: "GROUP_4", beforeYears: 20, afterUnder30Years: 28, afterThirtyYears: 30 },
      { age: 53, group: "GROUP_4", beforeYears: 20, afterUnder30Years: 28, afterThirtyYears: 30 },
      { age: 54, group: "GROUP_4", beforeYears: 20, afterUnder30Years: 28, afterThirtyYears: 30 },
      { age: 55, group: "GROUP_1", beforeYears: 20, afterUnder30Years: 25, afterThirtyYears: 30 },
      { age: 55, group: "GROUP_2", beforeYears: 20, afterUnder30Years: 20, afterThirtyYears: 30 },
      { age: 55, group: "GROUP_4", beforeYears: 20, afterUnder30Years: 28, afterThirtyYears: 30 },
      { age: 56, group: "GROUP_1", beforeYears: 20, afterUnder30Years: 25, afterThirtyYears: 30 },
      { age: 56, group: "GROUP_2", beforeYears: 20, afterUnder30Years: 20, afterThirtyYears: 30 },
      { age: 56, group: "GROUP_4", beforeYears: 20, afterUnder30Years: 28, afterThirtyYears: 30 },
      { age: 57, group: "GROUP_1", beforeYears: 20, afterUnder30Years: 25, afterThirtyYears: 30 },
      { age: 57, group: "GROUP_2", beforeYears: 20, afterUnder30Years: 20, afterThirtyYears: 30 },
      { age: 57, group: "GROUP_4", beforeYears: 20, afterUnder30Years: 28, afterThirtyYears: 30 },
      { age: 58, group: "GROUP_1", beforeYears: 20, afterUnder30Years: 25, afterThirtyYears: 30 },
      { age: 58, group: "GROUP_2", beforeYears: 20, afterUnder30Years: 20, afterThirtyYears: 30 },
      { age: 59, group: "GROUP_1", beforeYears: 20, afterUnder30Years: 25, afterThirtyYears: 30 },
      { age: 59, group: "GROUP_2", beforeYears: 20, afterUnder30Years: 20, afterThirtyYears: 30 },
      { age: 60, group: "GROUP_1", beforeYears: 30, afterUnder30Years: 25, afterThirtyYears: 30 },
      { age: 60, group: "GROUP_2", beforeYears: 20, afterUnder30Years: 20, afterThirtyYears: 30 },
      { age: 61, group: "GROUP_1", beforeYears: 20, afterUnder30Years: 25, afterThirtyYears: 30 },
      { age: 61, group: "GROUP_2", beforeYears: 20, afterUnder30Years: 20, afterThirtyYears: 30 },
      { age: 62, group: "GROUP_1", beforeYears: 20, afterUnder30Years: 25, afterThirtyYears: 30 },
      { age: 62, group: "GROUP_2", beforeYears: 20, afterUnder30Years: 20, afterThirtyYears: 30 },
      { age: 63, group: "GROUP_1", beforeYears: 20, afterUnder30Years: 25, afterThirtyYears: 30 },
      { age: 64, group: "GROUP_1", beforeYears: 20, afterUnder30Years: 25, afterThirtyYears: 30 },
      { age: 65, group: "GROUP_1", beforeYears: 30, afterUnder30Years: 25, afterThirtyYears: 30 },
      { age: 66, group: "GROUP_1", beforeYears: 20, afterUnder30Years: 25, afterThirtyYears: 30 },
      { age: 67, group: "GROUP_1", beforeYears: 20, afterUnder30Years: 25, afterThirtyYears: 30 },
    ]

    for (const row of rows) {
      const before = getBenefitFactor(row.age, row.group, "before_2012", row.beforeYears)
      expect(before).toBeGreaterThan(0)
      expect(percentAppears(content, before)).toBe(true)

      if (row.group === "GROUP_1" && row.age < 60) {
        expect(getBenefitFactor(row.age, row.group, "after_2012", row.afterUnder30Years)).toBe(0)
        continue
      }

      const under30 = getBenefitFactor(row.age, row.group, "after_2012", row.afterUnder30Years)
      const thirtyPlus = getBenefitFactor(row.age, row.group, "after_2012", row.afterThirtyYears)
      expect(under30).toBeGreaterThan(0)
      expect(thirtyPlus).toBeGreaterThan(0)
      expect(percentAppears(content, under30)).toBe(true)
      expect(percentAppears(content, thirtyPlus)).toBe(true)
    }

    expect(getBenefitFactor(55, "GROUP_1", "before_2012", 10)).toBeCloseTo(0.015, 5)
    expect(getBenefitFactor(65, "GROUP_1", "before_2012", 30)).toBeCloseTo(0.025, 5)
    expect(getBenefitFactor(60, "GROUP_1", "after_2012", 25)).toBeCloseTo(0.0145, 5)
    expect(getBenefitFactor(62, "GROUP_1", "after_2012", 25)).toBeCloseTo(0.0175, 5)
    expect(getBenefitFactor(62, "GROUP_1", "after_2012", 30)).toBeCloseTo(0.01875, 5)
    expect(getBenefitFactor(67, "GROUP_1", "after_2012", 25)).toBeCloseTo(0.025, 5)
    expect(getBenefitFactor(60, "GROUP_2", "before_2012", 20)).toBeCloseTo(0.025, 5)
    expect(getBenefitFactor(62, "GROUP_2", "after_2012", 30)).toBeCloseTo(0.025, 5)
    expect(getBenefitFactor(55, "GROUP_4", "before_2012", 28)).toBeCloseTo(0.025, 5)
    expect(getBenefitFactor(50, "GROUP_4", "after_2012", 28)).toBeCloseTo(0.0145, 5)
    expect(getBenefitFactor(57, "GROUP_4", "after_2012", 28)).toBeCloseTo(0.025, 5)
  })

  it("matches the worked dollar examples to exact pension math", () => {
    expect(calculateAnnualPension(85000, 60, 30, "A", "GROUP_1", "before_2012")).toBeCloseTo(51000, 2)
    expect(calculateAnnualPension(85000, 65, 30, "A", "GROUP_1", "before_2012")).toBeCloseTo(63750, 2)
    expect(63750 - 51000).toBe(12750)

    expect(calculateAnnualPension(85000, 60, 25, "A", "GROUP_1", "after_2012")).toBeCloseTo(30812.5, 2)
    expect(calculateAnnualPension(85000, 65, 25, "A", "GROUP_1", "after_2012")).toBeCloseTo(46750, 2)
    expect(calculateAnnualPension(85000, 67, 25, "A", "GROUP_1", "after_2012")).toBeCloseTo(53125, 2)
    expect(calculateAnnualPension(85000, 62, 25, "A", "GROUP_1", "after_2012")).toBeCloseTo(37187.5, 2)
    expect(calculateAnnualPension(85000, 62, 30, "A", "GROUP_1", "after_2012")).toBeCloseTo(47812.5, 2)

    expect(calculateAnnualPension(110000, 50, 28, "A", "GROUP_4", "after_2012")).toBeCloseTo(44660, 2)
    expect(calculateAnnualPension(110000, 55, 28, "A", "GROUP_4", "after_2012")).toBeCloseTo(67760, 2)
    expect(calculateAnnualPension(110000, 57, 28, "A", "GROUP_4", "after_2012")).toBeCloseTo(77000, 2)

    const content = massachusettsRetirementAgePost.content
    expect(content).toContain("$51,000")
    expect(content).toContain("$4,250")
    expect(content).toContain("$63,750")
    expect(content).toContain("$5,312.50")
    expect(content).toContain("$12,750")
    expect(content).toContain("$30,812.50")
    expect(content).toContain("$2,567.71")
    expect(content).toContain("$46,750")
    expect(content).toContain("$3,895.83")
    expect(content).toContain("$53,125")
    expect(content).toContain("$4,427.08")
    expect(content).toContain("$37,187.50")
    expect(content).toContain("$47,812.50")
    expect(content).toContain("1.75%")
    expect(content).toContain("1.875%")
    expect(content).toContain("$44,660")
    expect(content).toContain("$3,721.67")
    expect(content).toContain("$67,760")
    expect(content).toContain("$5,646.67")
    expect(content).toContain("$77,000")
    expect(content).toContain("$6,416.67")
  })
})
