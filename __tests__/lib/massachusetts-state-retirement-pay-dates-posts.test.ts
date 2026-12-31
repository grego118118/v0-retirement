import { readFileSync } from "fs"
import { join } from "path"
import { blogPosts } from "@/lib/blog-data"
import {
  PAY_DATES_2026_CALCULATOR_HREF,
  PAY_DATES_2026_TEACHERS_HREF,
  massachusettsStateRetirementPayDates2026Post,
} from "@/lib/blog/massachusetts-state-retirement-pay-dates-2026-post"
import {
  PAY_DATES_2027_CALCULATOR_HREF,
  PAY_DATES_2027_TEACHERS_HREF,
  massachusettsStateRetirementPayDates2027Post,
} from "@/lib/blog/massachusetts-state-retirement-pay-dates-2027-post"

function quickAnswerWordCount(content: string): number {
  const match = content.match(/<strong>Quick answer:<\/strong>\s*([\s\S]*?)<\/p>/)
  if (!match) return 0
  const text = match[1].replace(/<[^>]+>/g, " ")
  return text.trim().split(/\s+/).filter(Boolean).length
}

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

const MSRB_2026_DEPOSITS = [
  "Friday, January 30",
  "Friday, February 27",
  "Tuesday, March 31",
  "Thursday, April 30",
  "Friday, May 29",
  "Tuesday, June 30",
  "Friday, July 31",
  "Monday, August 31",
  "Wednesday, September 30",
  "Friday, October 30",
  "Monday, November 30",
  "Thursday, December 31",
]

const BOSTON_2026_DATES = [
  "Tuesday, January 27",
  "Tuesday, February 24",
  "Tuesday, March 31",
  "Tuesday, April 28",
  "Tuesday, May 26",
  "Tuesday, June 30",
  "Tuesday, July 28",
  "Tuesday, August 25",
  "Tuesday, September 29",
  "Tuesday, October 27",
  "Tuesday, November 24",
  "Tuesday, December 29",
]

const MSRB_2027_DEPOSITS = [
  "Friday, January 29",
  "Friday, February 26",
  "Wednesday, March 31",
  "Friday, April 30",
  "Friday, May 28",
  "Wednesday, June 30",
  "Friday, July 30",
  "Tuesday, August 31",
  "Thursday, September 30",
  "Friday, October 29",
  "Tuesday, November 30",
  "Friday, December 31",
]

describe("Massachusetts retirement pay dates 2026 blog post", () => {
  it("keeps the same slug and uses CTR titles covering MSRB, MTRS, and Boston", () => {
    const ids = blogPosts.map((post) => post.id)
    expect(ids.filter((id) => id === "massachusetts-state-retirement-pay-dates-2026")).toHaveLength(1)
    expect(massachusettsStateRetirementPayDates2026Post.title).toBe(
      "Mass Retirement Pay Schedule 2026: MSRB, MTRS, Boston",
    )
    expect(massachusettsStateRetirementPayDates2026Post.title.length).toBeLessThanOrEqual(60)
    expect(massachusettsStateRetirementPayDates2026Post.description.length).toBeLessThanOrEqual(155)
    expect(massachusettsStateRetirementPayDates2026Post.description).toContain("MSRB")
    expect(massachusettsStateRetirementPayDates2026Post.description).toContain("MTRS")
    expect(massachusettsStateRetirementPayDates2026Post.description).toContain("Boston")
    expect(massachusettsStateRetirementPayDates2026Post.date).toBe("December 31, 2026")
    expect(massachusettsStateRetirementPayDates2026Post.author).toBe("Greg O")
  })

  it("opens with a 40-60 word direct-answer block", () => {
    const words = quickAnswerWordCount(massachusettsStateRetirementPayDates2026Post.content)
    expect(words).toBeGreaterThanOrEqual(40)
    expect(words).toBeLessThanOrEqual(60)
  })

  it("publishes verified 2026 MSRB, MTRS, and Boston dates from official sources", () => {
    const content = massachusettsStateRetirementPayDates2026Post.content
    expect(content).toContain("<table>")
    for (const date of MSRB_2026_DEPOSITS) {
      expect(content).toContain(date)
    }
    for (const date of BOSTON_2026_DATES) {
      expect(content).toContain(date)
    }
    expect(content).toContain("https://www.mass.gov/info-details/pension-payment-calendars-msrb")
    expect(content).toContain("https://www.mass.gov/doc/2026-msrb-pension-payment-calendar/download")
    expect(content).toContain("https://mtrs.state.ma.us/retirees/pension-payment-schedule/")
    expect(content).toContain(
      "https://mtrs.state.ma.us/wp-content/uploads/2025/11/MBS-R005-PPS-012026_FULLSHT.pdf",
    )
    expect(content).toContain(
      "https://www.boston.gov/departments/retirement/when-you-can-expect-your-retirement-check",
    )
  })

  it("matches visible FAQs to the FAQ schema fields and links 2027 dates", () => {
    const content = massachusettsStateRetirementPayDates2026Post.content
    for (const faq of massachusettsStateRetirementPayDates2026Post.faqs) {
      expect(content).toContain(`<h3>${faq.question}</h3>`)
      expect(content).toContain(`<p>${faq.answer}</p>`)
    }
    expect(content).toContain("/blog/massachusetts-state-retirement-pay-dates-2027")
  })

  it("uses pay-dates UTMs and the existing $39 report CTA", () => {
    expect(PAY_DATES_2026_CALCULATOR_HREF).toBe(
      "/calculator?utm_source=blog&utm_medium=organic&utm_campaign=pay-dates",
    )
    expect(PAY_DATES_2026_TEACHERS_HREF).toBe(
      "/teachers?utm_source=blog&utm_medium=organic&utm_campaign=pay-dates",
    )
    expect(massachusettsStateRetirementPayDates2026Post.content).toContain(PAY_DATES_2026_CALCULATOR_HREF)
    expect(massachusettsStateRetirementPayDates2026Post.content).toContain(PAY_DATES_2026_TEACHERS_HREF)
    expect(massachusettsStateRetirementPayDates2026Post.content).toContain("$39 Complete Retirement Report")
  })

  it("keeps public copy free of banned words", () => {
    const copy = publicCopy(massachusettsStateRetirementPayDates2026Post).toLowerCase()
    expect(copy).not.toContain("cheap")
    expect(copy).not.toContain("oravec")
  })
})

describe("Massachusetts retirement pay dates 2027 blog post", () => {
  it("registers the 2027 slug once official MSRB and MTRS dates exist", () => {
    const ids = blogPosts.map((post) => post.id)
    expect(ids.filter((id) => id === "massachusetts-state-retirement-pay-dates-2027")).toHaveLength(1)
    expect(massachusettsStateRetirementPayDates2027Post.title.length).toBeLessThanOrEqual(60)
    expect(massachusettsStateRetirementPayDates2027Post.description.length).toBeLessThanOrEqual(155)
    expect(massachusettsStateRetirementPayDates2027Post.date).toBe("December 31, 2026")
  })

  it("opens with a 40-60 word direct-answer block", () => {
    const words = quickAnswerWordCount(massachusettsStateRetirementPayDates2027Post.content)
    expect(words).toBeGreaterThanOrEqual(40)
    expect(words).toBeLessThanOrEqual(60)
  })

  it("publishes verified 2027 MSRB and MTRS dates and omits unpublished Boston dates", () => {
    const content = massachusettsStateRetirementPayDates2027Post.content
    expect(content).toContain("<table>")
    for (const date of MSRB_2027_DEPOSITS) {
      expect(content).toContain(date)
    }
    expect(content).toContain("https://www.mass.gov/doc/2027-msrb-pension-payment-calendar-0/download")
    expect(content).toContain(
      "https://mtrs.state.ma.us/wp-content/uploads/2026/11/MBS-R005-PPS-012027_FULLSHT.pdf",
    )
    expect(content).toContain("Boston Retirement System 2027 dates are left out")
    expect(content).not.toContain("Tuesday, January 26")
    expect(content).not.toContain("January 26, 2027")
    expect(content).not.toContain("Tuesday, February 23")
  })

  it("matches visible FAQs to the FAQ schema fields", () => {
    const content = massachusettsStateRetirementPayDates2027Post.content
    for (const faq of massachusettsStateRetirementPayDates2027Post.faqs) {
      expect(content).toContain(`<h3>${faq.question}</h3>`)
      expect(content).toContain(`<p>${faq.answer}</p>`)
    }
  })

  it("uses pay-dates UTMs and the existing $39 report CTA", () => {
    expect(PAY_DATES_2027_CALCULATOR_HREF).toBe(
      "/calculator?utm_source=blog&utm_medium=organic&utm_campaign=pay-dates",
    )
    expect(PAY_DATES_2027_TEACHERS_HREF).toBe(
      "/teachers?utm_source=blog&utm_medium=organic&utm_campaign=pay-dates",
    )
    expect(massachusettsStateRetirementPayDates2027Post.content).toContain(PAY_DATES_2027_CALCULATOR_HREF)
    expect(massachusettsStateRetirementPayDates2027Post.content).toContain(PAY_DATES_2027_TEACHERS_HREF)
    expect(massachusettsStateRetirementPayDates2027Post.content).toContain("$39 Complete Retirement Report")
  })
})

describe("pay-dates guides in the blog registry the sitemap reads", () => {
  it("includes both posts in blogPosts and conversion paths", () => {
    const ids = blogPosts.map((post) => post.id)
    expect(ids).toContain("massachusetts-state-retirement-pay-dates-2026")
    expect(ids).toContain("massachusetts-state-retirement-pay-dates-2027")
    const sitemap = readFileSync(join(process.cwd(), "app/sitemap.ts"), "utf8")
    expect(sitemap).toContain("blogPosts.map")
    const conversion = readFileSync(join(process.cwd(), "lib/seo/organic-conversion-paths.ts"), "utf8")
    expect(conversion).toContain("/blog/massachusetts-state-retirement-pay-dates-2026")
    expect(conversion).toContain("/blog/massachusetts-state-retirement-pay-dates-2027")
    const llms = readFileSync(join(process.cwd(), "public/llms.txt"), "utf8")
    expect(llms).toContain("/blog/massachusetts-state-retirement-pay-dates-2026")
    expect(llms).toContain("/blog/massachusetts-state-retirement-pay-dates-2027")
  })
})
