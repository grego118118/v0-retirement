import { fireEvent, render, screen } from "@testing-library/react"
import PensionResults from "@/components/pension-results"
import { track } from "@vercel/analytics"
import { resetFunnelEventDedupeForTests } from "@/lib/analytics/funnel"

const trackMock = track as jest.Mock

jest.mock("@/hooks/use-subscription", () => ({
  useSubscriptionStatus: () => ({ isPremium: false, subscriptionStatus: "free" }),
}))
jest.mock("@/components/calculator/advisor-lead-card", () => ({
  AdvisorLeadCard: () => null,
}))
jest.mock("@/components/retirement-benefits-projection", () => ({
  RetirementBenefitsProjection: () => null,
}))
jest.mock("@/components/calculator/retirement-age-comparison", () => ({
  RetirementAgeComparison: () => null,
}))

beforeAll(() => {
  global.IntersectionObserver = class {
    observe() {}
    disconnect() {}
  } as unknown as typeof IntersectionObserver
  Element.prototype.scrollIntoView = jest.fn()
})

beforeEach(() => {
  trackMock.mockClear()
  resetFunnelEventDedupeForTests()
})

const optionAResult = {
  selectedOption: "Option A: Full Allowance (100%)",
  annualPension: 60000,
  monthlyPension: 5000,
  retirementOption: "A",
  beneficiaryAge: "",
  details: {
    averageSalary: 80000,
    group: "GROUP_1",
    age: 65,
    yearsOfService: 30,
    serviceEntry: "before_2012",
    basePercentage: 75,
    baseAnnualPension: 60000,
    cappedBase: false,
  },
}

test("report checkout asks for spouse or beneficiary age without defaulting to 21", () => {
  render(<PensionResults result={optionAResult} />)

  const field = screen.getByLabelText(/spouse \/ beneficiary age \(for option c\)/i)
  expect(field).toHaveValue("")
  expect(field).not.toHaveValue("21")
  expect(screen.getByText(/used only for Option C Joint & Survivor estimates/i)).toBeInTheDocument()
  expect(screen.getByText(/Leave blank to illustrate the survivor at your retirement age \(65\)/i)).toBeInTheDocument()

  fireEvent.change(field, { target: { value: "58" } })
  expect(field).toHaveValue("58")
})

test("Same age as me copies the retirement age into the report Option C field", () => {
  render(<PensionResults result={optionAResult} />)

  fireEvent.click(screen.getByRole("button", { name: /same age as me/i }))
  expect(screen.getByLabelText(/spouse \/ beneficiary age \(for option c\)/i)).toHaveValue("65")
})

test("result header jumps to the $39 report and email capture", () => {
  render(<PensionResults result={optionAResult} />)

  const reportJump = screen.getByRole("button", { name: /\$39 Complete Retirement Report PDF/i })
  const emailJump = screen.getAllByRole("button", { name: /Email My Estimate/i })[0]
  expect(reportJump.compareDocumentPosition(emailJump) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()

  fireEvent.click(reportJump)
  expect(trackMock).toHaveBeenCalledWith("report_cta_clicked", {
    surface: "calculator",
    placement: "result_header",
  })
  expect(Element.prototype.scrollIntoView).toHaveBeenCalled()

  fireEvent.click(emailJump)
  expect(trackMock).toHaveBeenCalledWith("email_cta_clicked", {
    surface: "calculator",
    placement: "result_header",
  })
})
