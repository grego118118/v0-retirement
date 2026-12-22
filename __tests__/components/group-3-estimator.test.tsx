import { fireEvent, render, screen } from "@testing-library/react"
import Group3CalculatorPage from "@/app/calculator/group-3/page"

test("public Group 3 entry point uses final compensation and clears stale results on edit", () => {
  render(<Group3CalculatorPage />)
  fireEvent.click(screen.getByRole("checkbox"))
  fireEvent.change(screen.getByLabelText("First covered membership"), { target: { value: "before_2012" } })
  fireEvent.change(screen.getByLabelText("Age at retirement (last birthday)"), { target: { value: "50" } })
  fireEvent.change(screen.getByLabelText("Full years of confirmed State Police service"), { target: { value: "20" } })
  fireEvent.change(screen.getByLabelText("Regular compensation for the final 12 months ($)"), { target: { value: "100000" } })
  fireEvent.click(screen.getByRole("button", { name: "Estimate Option A pension" }))
  expect(screen.getByText("$5,000.00 per month")).toBeInTheDocument()
  fireEvent.change(screen.getByLabelText("First covered membership"), { target: { value: "after_2012" } })
  expect(screen.queryByText("$5,000.00 per month")).not.toBeInTheDocument()
  fireEvent.click(screen.getByRole("button", { name: "Estimate Option A pension" }))
  expect(screen.getByText("$4,166.67 per month")).toBeInTheDocument()
  fireEvent.click(screen.getByRole("checkbox"))
  expect(screen.queryByText("$4,166.67 per month")).not.toBeInTheDocument()
})
