import { act, fireEvent, render, screen } from "@testing-library/react"

import { MTRSCalculator } from "@/components/mtrs/mtrs-calculator"

jest.mock("@/hooks/use-subscription", () => ({
  useSubscriptionStatus: () => ({ isPremium: false }),
}))
jest.mock("@/components/calculator/advisor-lead-card", () => ({
  AdvisorLeadCard: () => null,
}))

beforeAll(() => {
  global.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  global.IntersectionObserver = class {
    observe() {}
    disconnect() {}
  } as unknown as typeof IntersectionObserver
  Element.prototype.scrollIntoView = jest.fn()
})

const calculate = () => fireEvent.click(screen.getByRole("button", { name: /calculate my teacher pension/i }))
const eligibility = () => screen.getByRole("switch", { name: /I qualify for RetirementPlus/i })
const field = (name: RegExp, value: string) => fireEvent.change(screen.getByLabelText(name), { target: { value } })

function setup(withReportAges = true) {
  render(<MTRSCalculator />)
  field(/age at retirement/i, "60")
  field(/years of creditable service/i, "30")
  field(/average of your highest/i, "63000")
  if (withReportAges) {
    field(/your closer-birthday age/i, "60")
    field(/beneficiary’s closer-birthday age/i, "58")
  }
  fireEvent.keyDown(screen.getAllByRole("combobox")[0], { key: "ArrowDown" })
  fireEvent.click(screen.getByRole("option", { name: /on or after april/i }))
}

test("starts with an unenhanced Tier 2 estimate and recomputes only after an edit", () => {
  setup()
  expect(eligibility()).not.toBeChecked()
  calculate()
  expect(screen.getByText(/\$30,713 per year/)).toBeInTheDocument()

  fireEvent.click(eligibility())
  expect(screen.queryByText(/\$30,713 per year/)).not.toBeInTheDocument()
  expect(screen.queryByRole("button", { name: /get my report/i })).not.toBeInTheDocument()
  expect(screen.queryByRole("button", { name: /email my results/i })).not.toBeInTheDocument()

  calculate()
  expect(screen.getByText(/\$39,533 per year/)).toBeInTheDocument()
  expect(screen.getByText(/full years over 23/i)).toBeInTheDocument()
})

test("editing or clearing inputs removes old actions and uses the recalculated figures for email without offering the paused teacher report", async () => {
  setup()
  fireEvent.click(eligibility())
  calculate()
  expect(screen.getByText(/\$39,533 per year/)).toBeInTheDocument()
  fireEvent.click(eligibility())
  field(/years of creditable service/i, "")
  expect(screen.queryByText(/\$39,533 per year/)).not.toBeInTheDocument()
  expect(screen.getByRole("button", { name: /calculate my teacher pension/i })).toBeDisabled()
  expect(screen.queryByRole("button", { name: /email my results/i })).not.toBeInTheDocument()
  expect(screen.queryByRole("button", { name: /get my report/i })).not.toBeInTheDocument()

  field(/years of creditable service/i, "29")
  calculate()
  const originalFetch = global.fetch
  const fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => ({}) })
  global.fetch = fetch
  try {
    await act(async () => {
      fireEvent.change(screen.getByPlaceholderText("you@example.com"), { target: { value: "test@example.invalid" } })
      fireEvent.click(screen.getByRole("button", { name: /email my results/i }))
    })
    const requests = new Map(fetch.mock.calls.map(([url, init]) => [url, JSON.parse(init.body)]))
    expect(requests.has("/api/report/checkout")).toBe(false)
    const email = requests.get("/api/email/calculation-results").results
    expect(email.yearsOfService).toBe(29)
    expect(email.annualPension).toBeCloseTo(26491.5)
  } finally {
    global.fetch = originalFetch
  }
})


test("calculates the 65/50 survivor estimate without offering paid checkout", () => {
  setup()
  field(/age at retirement/i, "65")
  field(/years of creditable service/i, "20")
  field(/average of your highest/i, "80000")
  field(/your closer-birthday age/i, "65")
  field(/beneficiary’s closer-birthday age/i, "50")
  fireEvent.keyDown(screen.getAllByRole("combobox")[0], { key: "ArrowDown" })
  fireEvent.click(screen.getByRole("option", { name: /before april/i }))
  fireEvent.keyDown(screen.getAllByRole("combobox")[1], { key: "ArrowDown" })
  fireEvent.click(screen.getByRole("option", { name: /option c/i }))
  calculate()
  expect(screen.getByText(/32,964 per year/)).toBeInTheDocument()
  expect(screen.getByText(/21,976/)).toBeInTheDocument()
  expect(screen.queryByRole("button", { name: /get my report/i })).not.toBeInTheDocument()
  field(/beneficiary’s closer-birthday age/i, "")
  calculate()
  expect(screen.getByText(/needs both ages/i)).toBeInTheDocument()
  expect(screen.queryByText(/32,964 per year/)).not.toBeInTheDocument()
})
