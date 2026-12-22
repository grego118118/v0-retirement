import { render, screen, within } from "@testing-library/react"
import BenefitFactorsPage from "@/app/resources/benefit-factors/page"
import { blogPosts } from "@/lib/blog-data"
import { getBenefitFactor } from "@/lib/pension-calculations"

jest.mock("next/script", () => ({ __esModule: true, default: (props: React.ComponentProps<"script">) => <script {...props} /> }))

test("three standard MSERS schedules render all official rows, including precise 30-year factors", () => {
  const { container } = render(<BenefitFactorsPage />)
  const tables = screen.getAllByRole("table")
  expect(tables).toHaveLength(3)
  const rows = (table: HTMLElement) => within(table).getAllByRole("row").slice(1).map(row => within(row).getAllByRole("cell").map(cell => cell.textContent))
  expect(rows(tables[0])).toEqual([
    ["65+", "60+", "55+", "2.50%"], ["64","59","54","2.40%"], ["63","58","53","2.30%"],
    ["62","57","52","2.20%"], ["61","56","51","2.10%"], ["60","55","50","2.00%"],
    ["59","—","49","1.90%"], ["58","—","48","1.80%"], ["57","—","47","1.70%"],
    ["56","—","46","1.60%"], ["55","—","45","1.50%"],
  ])
  expect(rows(tables[1])).toEqual([
    ["67+","62+","57+","2.50%"], ["66","61","56","2.35%"], ["65","60","55","2.20%"],
    ["64","59","54","2.05%"], ["63","58","53","1.90%"], ["62","57","52","1.75%"],
    ["61","56","51","1.60%"], ["60","55","50","1.45%"],
  ])
  expect(rows(tables[2])).toEqual([
    ["67+","62+","57+","2.50%"], ["66","61","56","2.375%"], ["65","60","55","2.25%"],
    ["64","59","54","2.125%"], ["63","58","53","2.00%"], ["62","57","52","1.875%"],
    ["61","56","51","1.75%"], ["60","55","50","1.625%"],
  ])
  for (const [index, years] of [[1,29],[2,30]]) {
    for (const row of rows(tables[index])) {
      const [g1,g2,g4,factor] = row
      for (const [group, age] of [["GROUP_1",g1],["GROUP_2",g2],["GROUP_4",g4]]) {
        expect(getBenefitFactor(parseInt(age!), group!, "after_2012", years)).toBeCloseTo(parseFloat(factor!)/100, 10)
      }
    }
  }
  expect(getBenefitFactor(60,"GROUP_1","after_2012",30)*30*100000).toBeCloseTo(48750)
  expect(screen.getByText(/\$48,750 per year/)).toBeInTheDocument()
  const faq = [...container.querySelectorAll('script[type="application/ld+json"]')].map(el=>JSON.parse(el.textContent!)).find(data=>data["@type"]==="FAQPage")
  expect(faq).toBeDefined()
  expect(JSON.stringify(faq)).toContain("distinct from the pre-2012 schedule")
  expect(container.textContent).not.toContain("Also applies to members hired")
  expect(screen.getByRole("link",{name:"limited deferred retirement estimator"})).toHaveAttribute("href","/calculator/group-4/deferred")
})

test("Group 1–4 article no longer conflates factor ages, eligibility or State Police rules", () => {
  const post = blogPosts.find(p => p.id === "massachusetts-retirement-groups-1-4-complete-guide")!
  expect(post.content).toContain("2.250%")
  expect(post.content).toContain("/resources/benefit-factors")
  expect(post.content).toContain("/calculator/group-4/deferred")
  expect(post.content).not.toContain("Minimum retirement age: 50")
  expect(post.content).not.toContain("Flat 2.5%")
  expect(post.content).toContain("separate schedule")
})
