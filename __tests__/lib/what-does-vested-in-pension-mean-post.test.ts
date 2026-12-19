import { existsSync } from "fs"
import { join } from "path"
import { blogPosts } from "@/lib/blog-data"
import { whatDoesVestedInPensionMeanPost } from "@/lib/blog/what-does-vested-in-pension-mean-post"

function quickAnswerWordCount(content: string): number {
  const match = content.match(/<strong>Quick answer:<\/strong>\s*([\s\S]*?)<\/p>/)
  if (!match) return 0
  const text = match[1].replace(/<[^>]+>/g, " ")
  return text.trim().split(/\s+/).filter(Boolean).length
}

describe("What does vested in a pension mean blog post", () => {
  it("uses a unique slug and the requested title", () => {
    const ids = blogPosts.map((post) => post.id)
    expect(ids.filter((id) => id === "what-does-vested-in-pension-mean")).toHaveLength(1)
    expect(whatDoesVestedInPensionMeanPost.title).toBe(
      "What Does Vested in a Pension Mean? Fully Vested & Massachusetts Rules",
    )
    expect(whatDoesVestedInPensionMeanPost.author).toBe("Greg O")
    expect(whatDoesVestedInPensionMeanPost.tags).toEqual(
      expect.arrayContaining([
        "what does vested in pension mean",
        "what does vested mean pension",
        "definition of fully vested",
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

  it("opens with a 40-60 word PERAC lead and the independent MassPension framing", () => {
    const words = quickAnswerWordCount(whatDoesVestedInPensionMeanPost.content)
    expect(words).toBeGreaterThanOrEqual(40)
    expect(words).toBeLessThanOrEqual(60)
    expect(whatDoesVestedInPensionMeanPost.content).toContain("https://www.mass.gov/info-details/vesting")
    expect(whatDoesVestedInPensionMeanPost.content).toContain(
      "establishment of the right to a retirement allowance",
    )
    expect(whatDoesVestedInPensionMeanPost.content).toContain(
      "MassPension (masspension.com) is an independent Massachusetts public-employee retirement planning tool",
    )
  })

  it("publishes the Massachusetts vesting rules and comparison tables", () => {
    const content = whatDoesVestedInPensionMeanPost.content
    expect(content).toContain("10 years")
    expect(content).toContain("no minimum vesting requirements for individuals in Group 4")
    expect(content).toContain("<table>")
    expect(content).toContain("Not vested")
    expect(content).toContain("Vested at 10 years")
    expect(content).toContain("Eligible to retire")
    expect(content).toContain("RetirementPlus at 30 years")
    expect(content).toContain("definition of fully vested")
    expect(whatDoesVestedInPensionMeanPost.faqs.length).toBeGreaterThanOrEqual(4)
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

  it("links to the required internal pages and the $39 report", () => {
    const content = whatDoesVestedInPensionMeanPost.content
    expect(content).toContain("/blog/mtrs-vesting")
    expect(content).toContain("/blog/mtrs-retirement-chart")
    expect(content).toContain("/teachers")
    expect(content).toContain("/resources/benefit-factors")
    expect(content).toContain("/blog/creditable-service-guide-for-ma-state-employees")
    expect(content).toContain("$39 Complete Retirement Report")
  })
})
