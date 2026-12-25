import calculationResultsTemplate from "@/lib/email/templates/calculation-results"

const base = {
  name: "Pat",
  email: "pat@example.com",
  calculationType: "pension" as const,
  results: {
    monthlyPension: 3294,
    annualPension: 39533,
    retirementAge: 60,
    yearsOfService: 30,
    group: "MTRS (Teacher)",
  },
  calculationDate: "December 19, 2026",
  dashboardUrl: "https://www.masspension.com/dashboard",
  supportUrl: "https://www.masspension.com/contact",
}

describe("calculation results email", () => {
  it("keeps the state calculator link for non-teacher results", () => {
    const email = calculationResultsTemplate({
      ...base,
      calculatorUrl: "https://www.masspension.com/calculator",
      results: { ...base.results, group: "GROUP_1" },
    })

    expect(email.html).toContain("https://www.masspension.com/calculator")
    expect(email.html).not.toContain("https://www.masspension.com/teachers")
    expect(email.text).toContain("Calculator: https://www.masspension.com/calculator")
    expect(email.html).toContain("Free 1-Page MTRS/MSERS Pre-Filing Checklist")
    expect(email.html).toContain("June 30")
    expect(email.html).toContain("W-4P")
    expect(email.html).toContain("Section 5B")
    expect(email.text).toContain("Ink signatures in every required place")
  })

  it("points teacher results at /teachers and mentions the $39 report", () => {
    const email = calculationResultsTemplate({
      ...base,
      calculatorUrl: "https://www.masspension.com/teachers",
      isTeacherCalculation: true,
    })

    expect(email.html).toContain("https://www.masspension.com/teachers")
    expect(email.html).not.toContain('href="https://www.masspension.com/calculator"')
    expect(email.html).toContain("$39 Complete Retirement Report")
    expect(email.html).toContain("Options A, B, and C")
    expect(email.text).toContain("Teacher Calculator: https://www.masspension.com/teachers")
    expect(email.text).toContain("$39 Complete Retirement Report")
  })
})
