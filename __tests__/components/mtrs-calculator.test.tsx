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
const report = () => screen.getByRole("button", { name: /get my report/i })

function setup() {
  render(<MTRSCalculator />)
  field(/age at retirement/i, "60")
  field(/years of creditable service/i, "30")
  field(/average of your highest/i, "63000")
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

test("editing or clearing inputs removes old actions and uses the recalculated figures for both payloads", async () => {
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
      fireEvent.click(report())
      fireEvent.change(screen.getByPlaceholderText("you@example.com"), { target: { value: "test@example.invalid" } })
      fireEvent.click(screen.getByRole("button", { name: /email my results/i }))
    })
    const requests = new Map(fetch.mock.calls.map(([url, init]) => [url, JSON.parse(init.body)]))
    const paid = requests.get("/api/report/checkout").reportData
    const email = requests.get("/api/email/calculation-results").results
    expect(email.yearsOfService).toBe(29)
    expect(paid.yearsOfService).toBe(29)
    expect(paid.serviceEntry).toBe("after_2012")
    expect(email.annualPension).toBeCloseTo(26491.5)
    expect(paid.basePension).toBeCloseTo(email.annualPension)
  } finally {
    global.fetch = originalFetch
  }
})

test("editing inputs aborts an outdated checkout request", async () => {
  setup()
  calculate()
  const originalFetch = global.fetch
  const fetch = jest.fn().mockImplementation(() => new Promise(() => {}))
  global.fetch = fetch
  try {
    fireEvent.click(report())
    expect(fetch).toHaveBeenCalledTimes(1)
    const { signal } = fetch.mock.calls[0][1]
    expect(signal.aborted).toBe(false)
    field(/age at retirement/i, "61")
    expect(signal.aborted).toBe(true)
    expect(screen.queryByRole("button", { name: /get my report|starting checkout/i })).not.toBeInTheDocument()
  } finally {
    global.fetch = originalFetch
  }
})
