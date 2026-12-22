/** @jest-environment node */
import { NextRequest } from "next/server"
import { estimateGroup3, isGroup3 } from "@/lib/group-3-state-police"
import { checkEligibility, getBenefitFactor, calculateAnnualPension, calculateMultiGroupPension } from "@/lib/pension-calculations"
import { GET, POST } from "@/app/api/pension-calculation/route"

const fixture = { serviceEntry: "before_2012", retirementAge: 50, serviceYears: 20, serviceMonths: 0, finalCompensationCents: 10_000_000, confirmedScope: true }

// Official MSRB percentage charts; §§26(3)(c), 28A. No general age factor.
test.each([
  ["before_2012", 20, 0, 60, 6_000_000, 500_000],
  ["before_2012", 20, 1, 60.25, 6_025_000, 502_083],
  ["before_2012", 21, 0, 63, 6_300_000, 525_000],
  ["before_2012", 25, 0, 75, 7_500_000, 625_000],
  ["before_2012", 28, 0, 75, 7_500_000, 625_000],
  ["after_2012", 20, 0, 50, 5_000_000, 416_667],
  ["after_2012", 20, 6, 51.25, 5_125_000, 427_083],
  ["after_2012", 25, 0, 62.5, 6_250_000, 520_833],
  ["after_2012", 30, 0, 75, 7_500_000, 625_000],
  ["after_2012", 31, 0, 75, 7_500_000, 625_000],
])("Group 3 fixture %s %d years %d months", (serviceEntry, serviceYears, serviceMonths, percentage, annualCents, monthlyCents) => {
  expect(estimateGroup3({ ...fixture, serviceEntry, serviceYears, serviceMonths })).toMatchObject({ ok: true, percentage, annualCents, monthlyCents })
})

test.each([
  { confirmedScope: false }, { retirementAge: 55 }, { retirementAge: 66 }, { retirementAge: 50.5 },
  { serviceYears: 19, serviceMonths: 11 }, { serviceMonths: 12 }, { serviceMonths: -1 },
  { retirementAge: 25, serviceYears: 20 }, { finalCompensationCents: 0 }, { finalCompensationCents: NaN },
  { serviceEntry: "unknown" },
])("unsupported inputs have no estimate: %j", (patch) => {
  const result = estimateGroup3({ ...fixture, ...patch })
  expect(result.ok).toBe(false)
  expect(result).not.toHaveProperty("monthlyCents")
})

test.each(["GROUP_3", "Group 3", "3", "State Police"])("legacy aliases %s do not return a general pension", (group) => {
  expect(isGroup3(group)).toBe(true)
  for (const era of ["before_2012", "after_2012"]) {
    expect(checkEligibility(55, 25, group, era).eligible).toBe(false)
    expect(getBenefitFactor(55, group, era, 25)).toBe(0)
    expect(calculateAnnualPension(100000, 55, 25, "A", group, era)).toBe(0)
  }
})

test("mixed Group 3 careers are unsupported regardless of final segment", () => {
  const result = calculateMultiGroupPension([{ group: "GROUP_3", yearsOfService: 20 }, { group: "GROUP_4", yearsOfService: 10 }], 55, 100000)
  expect(result.eligible).toBe(false)
  expect(result.eligibilityMessage).toMatch(/separate retirement rules/)
})
test("GET and POST pension APIs reject Group 3 instead of returning a misleading dollar amount", async () => {
  const url = "https://example.invalid/api/pension-calculation"
  const response = await GET(new NextRequest(url + "?group=GROUP_3&age=50&yearsOfService=25&averageSalary=100000"))
  expect(response.status).toBe(400)
  expect(await response.json()).toMatchObject({ success: false, error: expect.stringMatching(/separate retirement rules/) })
  const post = await POST(new NextRequest(url, { method: "POST", body: JSON.stringify({ group: "Group 3", age: 50, yearsOfService: 25, averageSalary: 100000 }) }))
  expect(post.status).toBe(400)
  expect(await post.json()).not.toHaveProperty("data")
})
