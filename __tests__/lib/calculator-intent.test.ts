import {
  HOME_PAGE_TITLE,
  STATE_CALCULATOR_H1,
  STATE_CALCULATOR_TITLE,
} from "@/lib/seo/calculator-intent"
import { blogPosts } from "@/lib/blog-data"

describe("calculator search intent", () => {
  it("lets /calculator own the Groups 1-4 state calculator query", () => {
    expect(STATE_CALCULATOR_TITLE).toBe("Massachusetts State Retirement Calculator (Groups 1–4)")
    expect(STATE_CALCULATOR_H1).toBe(STATE_CALCULATOR_TITLE)
    expect(HOME_PAGE_TITLE.toLowerCase()).not.toContain("retirement calculator")
  })

  it("keeps the competing blog guides on their own intents", () => {
    const options = blogPosts.find((post) => post.id === "understanding-massachusetts-pension-options")
    const groups = blogPosts.find((post) => post.id === "massachusetts-retirement-groups-1-4-complete-guide")
    const planning = blogPosts.find((post) => post.id === "retirement-planning-for-massachusetts-state-employees")

    expect(options?.title).toMatch(/Options A, B, and C/)
    expect(groups?.title).toMatch(/Groups 1–4/)
    expect(planning?.title).toMatch(/Planning Timeline/)
    expect(options?.content).toContain("Massachusetts State Retirement Calculator (Groups 1–4)")
    expect(groups?.content).toContain("MTRS Teacher Retirement Calculator")
  })
})
