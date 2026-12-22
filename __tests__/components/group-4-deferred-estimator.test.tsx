import {fireEvent, render, screen} from "@testing-library/react"
import Group4DeferredPage from "@/app/calculator/group-4/deferred/page"

test("the public entry point uses separate dates and returns the official case 8 amount", () => {
  render(<Group4DeferredPage />)
  fireEvent.click(screen.getByRole("checkbox"))
  for (const [name,value] of [
    ["Date of birth","1960-10-01"],
    ["Date you left Group 4 service","2005-09-30"],
    ["Benefit start date","2005-10-01"],
    ["Average annual regular compensation ($)","47000"],
    ["Full years of creditable service","20"],
  ]) fireEvent.change(screen.getByLabelText(name), {target:{value}})
  fireEvent.click(screen.getByRole("button",{name:"Estimate monthly pension"}))
  expect(screen.getByText("$391.67 per month")).toBeInTheDocument()
  expect(screen.getByText(/Group 1 factor: 0.5%/)).toBeInTheDocument()
  fireEvent.change(screen.getByLabelText("Benefit start date"), {target:{value:"2015-10-01"}})
  expect(screen.queryByText("$391.67 per month")).not.toBeInTheDocument()
  fireEvent.click(screen.getByRole("button",{name:"Estimate monthly pension"}))
  expect(screen.getByRole("alert")).toHaveTextContent(/age 55/)
})
