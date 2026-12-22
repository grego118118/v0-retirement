import { render, screen } from "@testing-library/react"
import Group4CalculatorPage from "@/app/calculator/group-4/page"
import Group1CalculatorPage from "@/app/calculator/group-1/page"

test("Group 4 landing page describes exceptions without a blanket age or rate", () => {
  render(<Group4CalculatorPage />)
  expect(screen.getByText(/some retirement paths allow benefits before age 50/i)).toBeInTheDocument()
  expect(screen.getByLabelText("Group 4 deferred retirement")).toBeInTheDocument()
  expect(screen.queryByText("Min. Retirement Age")).not.toBeInTheDocument()
  expect(screen.queryByText("2.0% - 2.5%")).not.toBeInTheDocument()
})

test("other group pages keep their existing facts component", () => {
  render(<Group1CalculatorPage />)
  expect(screen.getByText("Min. Retirement Age")).toBeInTheDocument()
  expect(screen.queryByLabelText("Group 4 deferred retirement")).not.toBeInTheDocument()
})
