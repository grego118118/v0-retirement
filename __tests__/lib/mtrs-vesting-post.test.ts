import { blogPosts } from "@/lib/blog-data"
import { mtrsRetirementChartPost } from "@/lib/blog/mtrs-retirement-chart-post"
import { mtrsVestingPost } from "@/lib/blog/mtrs-vesting-post"
import { existsSync, readFileSync } from "fs"
import { join } from "path"

describe("MTRS vesting blog post", () => {
  it("uses a unique slug and the requested title", () => {
    const ids = blogPosts.map((post) => post.id)
    expect(ids.filter((id) => id === "mtrs-vesting")).toHaveLength(1)
    expect(mtrsVestingPost.category).toBe("Teacher Retirement")
    expect(mtrsVestingPost.author).toBe("Greg O")
    expect(mtrsVestingPost.title).toBe(
      "MTRS Vesting: 10-Year Rule, Deferred Retirement & Refunds Explained",
    )
    expect(mtrsVestingPost.tags).toEqual(
      expect.arrayContaining([
        "mtrs vesting",
        "massachusetts teacher pension vesting",
        "leave teaching before retirement",
      ]),
    )
  })

  it("keeps public copy free of banned words and invented social proof", () => {
    const publicCopy = [
      mtrsVestingPost.title,
      mtrsVestingPost.description,
      mtrsVestingPost.content,
      ...mtrsVestingPost.faqs.flatMap((faq) => [faq.question, faq.answer]),
    ].join("\n")

    expect(publicCopy.toLowerCase()).not.toContain("cheap")
    expect(publicCopy).not.toContain("Oravec")
    expect(publicCopy.toLowerCase()).not.toContain("testimonial")
  })

  it("publishes the verified vesting, refund, and RetirementPlus facts", () => {
    const content = mtrsVestingPost.content
    expect(content).toContain("10 years of creditable service")
    expect(content).toContain("age 55")
    expect(content).toContain("age 60")
    expect(content).toContain("20+ years at any age")
    expect(content).toContain("January 1, 1978")
    expect(content).toContain("3%")
    expect(content).toContain("two years")
    expect(content).toContain("April 1")
    expect(content).toContain("72")
    expect(content).toContain("https://mtrs.state.ma.us/service/retirementplus/")
    expect(content).toContain("does not")
    expect(content).toContain("M.G.L. c. 32, § 3(8)(a)")
    expect(content).toContain("July 9, 2010")
    expect(content).toContain("807 CMR 3.04")
    expect(content).toContain("July 3, 2014")
    expect(content).toContain("Peace Corps")
    expect(content).toContain("<table>")
    expect(content).toContain("Tier 1")
    expect(content).toContain("Tier 2")
    expect(content).toContain("https://www.mass.gov/info-details/vesting")
    expect(content).toContain("https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32/Section10")
    expect(mtrsVestingPost.faqs.length).toBeGreaterThanOrEqual(4)
  })

  it("uses a dedicated hero image and an inline tier diagram without replacing the tables", () => {
    expect(mtrsVestingPost.image).toBe("/images/blog/mtrs-vesting.svg")
    expect(mtrsVestingPost.content).toContain('src="/images/blog/mtrs-vesting-tier-timeline.svg"')
    expect(mtrsVestingPost.content).toContain("MTRS vesting timeline comparing Tier 1")
    expect(mtrsVestingPost.content).toContain("<table>")
    expect(existsSync(join(process.cwd(), "public/images/blog/mtrs-vesting.svg"))).toBe(true)
    expect(existsSync(join(process.cwd(), "public/images/blog/mtrs-vesting-tier-timeline.svg"))).toBe(true)
  })

  it("links to the required internal pages and the $39 report", () => {
    const content = mtrsVestingPost.content
    expect(content).toContain("/blog/mtrs-retirement-chart")
    expect(content).toContain("/teachers")
    expect(content).toContain("/blog/what-does-vested-in-pension-mean")
    expect(content).toContain("/blog/when-should-a-massachusetts-teacher-retire")
    expect(content).toContain("/blog/buying-back-mtrs-service")
    expect(content).toContain("/blog/retirementplus-explained-massachusetts-teachers")
    expect(content).toContain("/resources/benefit-factors")
    expect(content).toContain("$39 Complete Retirement Report")
  })

  it("adds reciprocal links from the chart guide", () => {
    expect(mtrsRetirementChartPost.content).toContain("/blog/mtrs-vesting")
    expect(mtrsRetirementChartPost.relatedPosts).toContain("mtrs-vesting")
  })
})

describe("vesting guides in the teachers hub and sitemap source", () => {
  it("lists the MTRS vesting guide on /teachers", () => {
    const teachersPage = readFileSync(join(process.cwd(), "app/teachers/page.tsx"), "utf8")
    expect(teachersPage).toContain("/blog/mtrs-vesting")
  })

  it("includes both new posts in the blog registry the sitemap reads", () => {
    const ids = blogPosts.map((post) => post.id)
    expect(ids).toContain("mtrs-vesting")
    expect(ids).toContain("what-does-vested-in-pension-mean")
    const sitemap = readFileSync(join(process.cwd(), "app/sitemap.ts"), "utf8")
    expect(sitemap).toContain("blogPosts.map")
    expect(sitemap).toContain("/blog/${post.id}")
  })
})
