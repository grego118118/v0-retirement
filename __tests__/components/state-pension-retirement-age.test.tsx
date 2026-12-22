import { fireEvent, render, screen } from "@testing-library/react"
import PensionCalculator from "@/components/pension-calculator"

jest.setTimeout(8000)

beforeAll(() => {
  global.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} }
  global.IntersectionObserver = class {
    observe() {}
    disconnect() {}
  } as unknown as typeof IntersectionObserver
  Element.prototype.scrollIntoView = jest.fn()
  window.scrollTo = jest.fn()
})

beforeEach(() => {
  localStorage.clear()
  sessionStorage.clear()
})

const age = () => screen.getByLabelText(/Age at Retirement:/i)
const enterAge = (value: string) => fireEvent.change(age(), { target: { value } })

function choose(group: 1 | 4) {
  fireEvent.keyDown(screen.getByLabelText(/Employee Group:/i), { key: "ArrowDown" })
  fireEvent.click(screen.getByRole("option", { name: new RegExp(`^Group ${group} —`) }))
}

function servicePeriod(tier: 1 | 2) {
  fireEvent.keyDown(screen.getByLabelText(/Service Entry Period:/i), { key: "ArrowDown" })
  fireEvent.click(screen.getByRole("option", { name: tier === 1 ? "Before April 2, 2012" : "On or after April 2, 2012" }))
}

function fillServiceAndSalary() {
  fireEvent.change(screen.getByLabelText(/Years of Service:/i), { target: { value: "30" } })
  for (let i = 1; i <= 3; i++) {
    fireEvent.change(screen.getByLabelText(new RegExp(`Highest Salary - Year ${i}`)), { target: { value: "80000" } })
  }
  fireEvent.click(screen.getAllByRole("button", { name: "Calculate My Pension" })[0])
}

test("selecting Group 1 preserves a typed age of 65 in the estimate", async () => {
  render(<PensionCalculator />)
  servicePeriod(1)
  enterAge("65")
  choose(1)
  expect(age()).toHaveValue(65)
  expect(screen.queryByText(/Suggested age/)).not.toBeInTheDocument()
  fillServiceAndSalary()
  expect((await screen.findAllByText(/\$60,000(?:\.00)?(?: per year)?/, undefined, { timeout: 4500 })).length).toBeGreaterThan(0)
})

test("suggested ages can change by group, but a typed age matching an old suggestion is preserved", () => {
  render(<PensionCalculator />)
  choose(1)
  expect(age()).toHaveValue(60)
  expect(screen.getAllByText(/Suggested age/)[0]).toBeInTheDocument()
  choose(4)
  expect(age()).toHaveValue(50)
  choose(1)
  expect(age()).toHaveValue(60)
  enterAge("61")
  enterAge("60")
  choose(4)
  expect(age()).toHaveValue(60)
  expect(screen.queryByText(/Suggested age/)).not.toBeInTheDocument()
})

test("Group 1 age 59 stays in the form and fails the post-2012 eligibility check", async () => {
  render(<PensionCalculator />)
  servicePeriod(2)
  enterAge("59")
  choose(1)
  expect(age()).toHaveValue(59)
  fillServiceAndSalary()
  expect((await screen.findAllByText(/Group 1 requires min age 60/, undefined, { timeout: 4500 })).length).toBeGreaterThan(0)
})

test("Group 4 shows the deferred-retirement limitation without changing other groups", () => {
  render(<PensionCalculator />)
  choose(1)
  expect(screen.queryByLabelText("Group 4 deferred retirement")).not.toBeInTheDocument()
  choose(4)
  const warnings = screen.getAllByLabelText("Group 4 deferred retirement")
  expect(warnings).toHaveLength(2) // mobile and desktop layouts
  warnings.forEach((warning) => expect(warning).toHaveTextContent("does not ask when you left service"))
  screen.getAllByRole("link", { name: /PERAC’s examples/ }).forEach((link) => {
    expect(link).toHaveAttribute("href", "https://www.mass.gov/info-details/formulas-restrictions-and-variations")
  })
  choose(1)
  expect(screen.queryByLabelText("Group 4 deferred retirement")).not.toBeInTheDocument()
})
