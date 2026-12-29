import { existsSync } from "fs"
import { join } from "path"
import { blogPosts } from "@/lib/blog-data"
import {
  VESTED_PENSION_CALCULATOR_HREF,
  VESTED_PENSION_TEACHERS_HREF,
  whatDoesVestedInPensionMeanPost,
} from "@/lib/blog/what-does-vested-in-pension-mean-post"
import { mtrsVestingPost } from "@/lib/blog/mtrs-vesting-post"
import { calculateAnnualPension, getBenefitFactor } from "@/lib/pension-calculations"

function quickAnswerWordCount(content: string): number {
  const match = content.match(/<strong>Quick answer:<\/strong>\s*([\s\S]*?)<\/p>/)
  if (!match) return 0
  const text = match[1].replace(/<[^>]+>/g, " ")
  return text.trim().split(/\s+/).filter(Boolean).length
}

describe("What does vested in a pension mean blog post", () => {
  it("uses a unique slug and the refreshed title and meta", () => {
    const ids = blogPosts.map((post) => post.id)
    expect(ids.filter((id) => id === "what-does-vested-in-pension-mean")).toHaveLength(1)
    expect(whatDoesVestedInPensionMeanPost.title).toBe(
      "What Does Vested in a Pension Mean? (MA 10-Year Rule)",
    )
    expect(whatDoesVestedInPensionMeanPost.title.length).toBeLessThanOrEqual(60)
    expect(whatDoesVestedInPensionMeanPost.description.length).toBeLessThanOrEqual(155)
    expect(whatDoesVestedInPensionMeanPost.date).toBe("December 29, 2026")
    expect(whatDoesVestedInPensionMeanPost.author).toBe("Greg O")
    expect(whatDoesVestedInPensionMeanPost.tags).toEqual(
      expect.arrayContaining([
        "what does vested in pension mean",
        "fully vested meaning",
        "deferred vested pension",
      ]),
    )
  })

  it("keeps public copy free of banned words and invented social proof", () => {
    const publicCopy = [
      whatDoesVestedInPensionMeanPost.title,
      whatDoesVestedInPensionMeanPost.description,
      whatDoesVestedInPensionMeanPost.content,
      ...whatDoesVestedInPensionMeanPost.faqs.flatMap((faq) => [faq.question, faq.answer]),
    ].join("\n")

    expect(publicCopy.toLowerCase()).not.toContain("cheap")
    expect(publicCopy).not.toContain("Oravec")
    expect(publicCopy.toLowerCase()).not.toContain("testimonial")
  })

  it("opens with a 40-60 word direct-answer block and the independent MassPension framing", () => {
    const words = quickAnswerWordCount(whatDoesVestedInPensionMeanPost.content)
    expect(words).toBeGreaterThanOrEqual(40)
    expect(words).toBeLessThanOrEqual(60)
    expect(whatDoesVestedInPensionMeanPost.content).toContain("Fully vested means that right is complete")
    expect(whatDoesVestedInPensionMeanPost.content).toContain("10 years of creditable service")
    expect(whatDoesVestedInPensionMeanPost.content).toContain("https://www.mass.gov/info-details/vesting")
    expect(whatDoesVestedInPensionMeanPost.content).toContain(
      "establishment of the right to a retirement allowance",
    )
    expect(whatDoesVestedInPensionMeanPost.content).toContain(
      "MassPension (masspension.com) is an independent Massachusetts public-employee retirement planning tool",
    )
  })

  it("publishes the Massachusetts vesting rules, comparison table, and worked examples", () => {
    const content = whatDoesVestedInPensionMeanPost.content
    expect(content).toContain("10 years")
    expect(content).toContain("no minimum vesting requirements for individuals in Group 4")
    expect(content).toContain("<table>")
    expect(content).toContain("Leaving before 10 years vs. after 10 years")
    expect(content).toContain("When benefits can start: MSERS / state")
    expect(content).toContain("When benefits can start: MTRS")
    expect(content).toContain("Not vested")
    expect(content).toContain("Vested at 10 years")
    expect(content).toContain("Eligible to retire")
    expect(content).toContain("RetirementPlus at 30 years")
    expect(content).toContain("$60,000")
    expect(content).toContain("$1,800")
    expect(content).toContain("$10,500")
    expect(content).toContain("1.5%")
    expect(content).toContain("https://www.mass.gov/info-details/leaving-state-service-msrb")
    expect(content).toContain("https://mtrs.state.ma.us/service/leaving-mtrs-service-prior-retirement/")
    expect(whatDoesVestedInPensionMeanPost.faqs.map((faq) => faq.question)).toEqual([
      "What does fully vested mean?",
      "How many years to be vested in a Massachusetts pension?",
      "Can you cash out a vested pension in Massachusetts?",
      "What is a deferred vested pension?",
      "What happens to my pension if I leave before 10 years?",
      "Is a pension paid for life?",
    ])
  })

  it("matches the illustrative deferred pension to the site formula", () => {
    expect(getBenefitFactor(55, "GROUP_1", "before_2012", 10)).toBeCloseTo(0.015, 5)
    expect(calculateAnnualPension(70000, 55, 10, "A", "GROUP_1", "before_2012")).toBeCloseTo(10500, 2)
  })

  it("uses a dedicated hero image and an inline vesting diagram without replacing the tables", () => {
    expect(whatDoesVestedInPensionMeanPost.image).toBe(
      "/images/blog/what-does-vested-in-pension-mean.svg",
    )
    expect(whatDoesVestedInPensionMeanPost.content).toContain(
      'src="/images/blog/ma-pension-vesting-milestones.svg"',
    )
    expect(whatDoesVestedInPensionMeanPost.content).toContain(
      "Massachusetts pension vesting milestones",
    )
    expect(whatDoesVestedInPensionMeanPost.content).toContain("<table>")
    expect(existsSync(join(process.cwd(), "public/images/blog/what-does-vested-in-pension-mean.svg"))).toBe(true)
    expect(existsSync(join(process.cwd(), "public/images/blog/ma-pension-vesting-milestones.svg"))).toBe(true)
  })

  it("links to the required internal pages, UTMs, and the $39 report", () => {
    const content = whatDoesVestedInPensionMeanPost.content
    expect(VESTED_PENSION_CALCULATOR_HREF).toBe(
      "/calculator?utm_source=blog&utm_medium=internal&utm_campaign=vested-pension",
    )
    expect(VESTED_PENSION_TEACHERS_HREF).toBe(
      "/teachers?utm_source=blog&utm_medium=internal&utm_campaign=vested-pension",
    )
    expect(content).toContain(VESTED_PENSION_CALCULATOR_HREF)
    expect(content).toContain(VESTED_PENSION_TEACHERS_HREF)
    expect(content.split(VESTED_PENSION_CALCULATOR_HREF).length - 1).toBeGreaterThanOrEqual(3)
    expect(content).toContain("/blog/mtrs-vesting")
    expect(content).toContain("/blog/mtrs-retirement-chart")
    expect(content).toContain("/resources/benefit-factors")
    expect(content).toContain("/blog/creditable-service-guide-for-ma-state-employees")
    expect(content).toContain("$39 Complete Retirement Report")
    expect(mtrsVestingPost.content).toContain("/blog/what-does-vested-in-pension-mean")
  })
})
