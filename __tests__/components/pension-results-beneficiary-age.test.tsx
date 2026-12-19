import { fireEvent, render, screen } from "@testing-library/react"
import PensionResults from "@/components/pension-results"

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
jest.mock("@vercel/analytics", () => ({
  track: jest.fn(),
}))

beforeAll(() => {
  global.IntersectionObserver = class {
    observe() {}
    disconnect() {}
  } as unknown as typeof IntersectionObserver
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
