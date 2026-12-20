import { act, fireEvent, render, screen, within } from "@testing-library/react"
import { track } from "@vercel/analytics"

import { MTRSCalculator } from "@/components/mtrs/mtrs-calculator"
import { resetFunnelEventDedupeForTests } from "@/lib/analytics/funnel"

const trackMock = track as jest.Mock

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
  Object.defineProperty(window, "location", {
    configurable: true,
    value: { href: "http://localhost/" },
  })
})

const calculate = () => fireEvent.click(screen.getByRole("button", { name: /calculate my teacher pension/i }))
const eligibility = () => screen.getByRole("switch", { name: /I qualify for RetirementPlus/i })
const field = (name: RegExp, value: string) => fireEvent.change(screen.getByLabelText(name), { target: { value } })
const reportCard = () => document.getElementById("complete-retirement-report") as HTMLElement

function setup(withReportAges = true) {
  trackMock.mockClear()
  resetFunnelEventDedupeForTests()
  render(<MTRSCalculator />)
  field(/age at retirement/i, "60")
  field(/years of creditable service/i, "30")
  field(/average of your highest/i, "63000")
  if (withReportAges) {
    field(/your closer-birthday age/i, "60")
    field(/spouse \/ beneficiary age \(for option c\)/i, "58")
  }
  fireEvent.keyDown(screen.getAllByRole("combobox")[0], { key: "ArrowDown" })
  fireEvent.click(screen.getByRole("option", { name: /on or after april/i }))
}

test("does not default spouse or beneficiary age to 21 and labels the Option C fields clearly", () => {
  render(<MTRSCalculator />)
  const memberAge = screen.getByLabelText(/your closer-birthday age/i)
  const beneficiaryAge = screen.getByLabelText(/spouse \/ beneficiary age \(for option c\)/i)
  expect(memberAge).toHaveValue("")
  expect(beneficiaryAge).toHaveValue("")
  expect(beneficiaryAge).not.toHaveValue("21")
  expect(screen.getByText(/this is not your own age/i)).toBeInTheDocument()
  expect(screen.getByText(/used only for Option C Joint & Survivor estimates/i)).toBeInTheDocument()
  expect(screen.getByLabelText(/age at retirement/i)).toBeInTheDocument()
})

test("starts with an unenhanced Tier 2 estimate and recomputes only after an edit", () => {
  setup()
  expect(eligibility()).not.toBeChecked()
  calculate()
  expect(screen.getByText(/\$30,713 per year/)).toBeInTheDocument()
  expect(screen.queryByText(/RetirementPlus also requires at least 20 years as a teacher/i)).not.toBeInTheDocument()

  fireEvent.click(eligibility())
  expect(screen.queryByText(/\$30,713 per year/)).not.toBeInTheDocument()
  expect(screen.queryByRole("button", { name: /get my report/i })).not.toBeInTheDocument()
  expect(screen.queryByRole("button", { name: /email my estimate/i })).not.toBeInTheDocument()

  calculate()
  expect(screen.getByText(/\$39,533 per year/)).toBeInTheDocument()
  expect(screen.getByText(/full years over 23/i)).toBeInTheDocument()
  expect(screen.getByText(/RetirementPlus also requires at least 20 years as a teacher/i)).toBeInTheDocument()
})

test("editing or clearing inputs removes old actions and uses the recalculated figures for email and the teacher report", async () => {
  setup()
  fireEvent.click(eligibility())
  calculate()
  expect(screen.getByText(/\$39,533 per year/)).toBeInTheDocument()
  expect(screen.getByRole("button", { name: /get my report/i })).toBeInTheDocument()
  expect(screen.getByText(/Exact MTRS Option C survivor factors/i)).toBeInTheDocument()
  fireEvent.click(eligibility())
  field(/years of creditable service/i, "")
  expect(screen.queryByText(/\$39,533 per year/)).not.toBeInTheDocument()
  expect(screen.getByRole("button", { name: /calculate my teacher pension/i })).toBeDisabled()
  expect(screen.queryByRole("button", { name: /email my estimate/i })).not.toBeInTheDocument()
  expect(screen.queryByRole("button", { name: /get my report/i })).not.toBeInTheDocument()

  field(/years of creditable service/i, "29")
  calculate()
  const originalFetch = global.fetch
  const fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => ({ checkoutUrl: "https://checkout.example.invalid/report" }) })
  global.fetch = fetch
  try {
    await act(async () => {
      fireEvent.change(screen.getByPlaceholderText("you@example.com"), { target: { value: "test@example.invalid" } })
      fireEvent.click(screen.getByRole("button", { name: /email my estimate/i }))
    })
    const requests = new Map(fetch.mock.calls.map(([url, init]) => [url, JSON.parse(init.body)]))
    const email = requests.get("/api/email/calculation-results").results
    expect(email.yearsOfService).toBe(29)
    expect(email.annualPension).toBeCloseTo(26491.5)

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /get my report/i }))
    })
    const checkoutCall = fetch.mock.calls.find(([url]) => url === "/api/report/checkout")
    expect(checkoutCall).toBeTruthy()
    const payload = JSON.parse(checkoutCall[1].body).reportData
    expect(payload.retirementGroup).toMatch(/MTRS Teacher/)
    expect(payload.yearsOfService).toBe(29)
    expect(payload.options.C.annual).toBeGreaterThan(0)
  } finally {
    global.fetch = originalFetch
  }
})


test("calculates the 65/50 survivor estimate and offers the paid teacher report", () => {
  setup()
  field(/age at retirement/i, "65")
  field(/years of creditable service/i, "20")
  field(/average of your highest/i, "80000")
  field(/your closer-birthday age/i, "65")
  field(/spouse \/ beneficiary age \(for option c\)/i, "50")
  fireEvent.keyDown(screen.getAllByRole("combobox")[0], { key: "ArrowDown" })
  fireEvent.click(screen.getByRole("option", { name: /before april/i }))
  fireEvent.keyDown(screen.getAllByRole("combobox")[1], { key: "ArrowDown" })
  fireEvent.click(screen.getByRole("option", { name: /option c/i }))
  calculate()
  expect(screen.getByText(/32,964 per year/)).toBeInTheDocument()
  expect(screen.getByText(/21,976/)).toBeInTheDocument()
  expect(screen.getByRole("button", { name: /get my report/i })).toBeInTheDocument()
  field(/spouse \/ beneficiary age \(for option c\)/i, "")
  calculate()
  expect(screen.getByText(/needs both ages/i)).toBeInTheDocument()
  expect(screen.queryByText(/32,964 per year/)).not.toBeInTheDocument()
  expect(screen.queryByRole("button", { name: /get my report/i })).not.toBeInTheDocument()
})

test("shows the $39 teacher report card after a successful estimate even without Option C ages", async () => {
  setup(false)
  calculate()

  expect(screen.getByText(/\$30,713 per year/)).toBeInTheDocument()
  expect(screen.getByRole("heading", { name: /\$39 Complete Retirement Report \(Instant PDF\)/i })).toBeInTheDocument()
  expect(screen.getByRole("button", { name: /Preview sample pages/i })).toBeInTheDocument()
  expect(screen.getByLabelText(/Checkout assurances/i)).toBeInTheDocument()
  expect(screen.getByRole("button", { name: /get my report/i })).toBeDisabled()
  expect(screen.getByText(/Enter both closer-birthday ages above to unlock your personalized Options A\/B\/C report/i)).toBeInTheDocument()
  expect(trackMock).toHaveBeenCalledWith("teacher_report_locked_viewed", { surface: "mtrs" })

  const card = reportCard()
  fireEvent.change(within(card).getByLabelText(/your closer-birthday age/i), { target: { value: "60" } })
  fireEvent.change(within(card).getByLabelText(/spouse \/ beneficiary age \(for option c\)/i), { target: { value: "58" } })

  expect(screen.getByRole("button", { name: /get my report/i })).toBeEnabled()
  expect(screen.queryByText(/Enter both closer-birthday ages above to unlock your personalized Options A\/B\/C report/i)).not.toBeInTheDocument()
  expect(trackMock).toHaveBeenCalledWith("teacher_report_unlocked", { surface: "mtrs" })

  const originalFetch = global.fetch
  const fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => ({ checkoutUrl: "https://checkout.example.invalid/report" }) })
  global.fetch = fetch
  try {
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /get my report/i }))
    })
    const checkoutCall = fetch.mock.calls.find(([url]) => url === "/api/report/checkout")
    expect(checkoutCall).toBeTruthy()
    const payload = JSON.parse(checkoutCall[1].body).reportData
    expect(payload.retirementGroup).toMatch(/MTRS Teacher/)
    expect(payload.optionCMemberAge).toBe(60)
    expect(payload.options.C.beneficiaryAge).toBe(58)
    expect(payload.options.C.annual).toBeGreaterThan(0)
  } finally {
    global.fetch = originalFetch
  }
})


test("accepts the MTRS 15.2-year example and rounds only the veteran credit", () => {
  render(<MTRSCalculator />)
  field(/age at retirement/i, "55")
  field(/years of creditable service/i, "15.2")
  field(/average of your highest/i, "50000")
  const service = screen.getByLabelText(/years of creditable service/i) as HTMLInputElement
  expect(service.validity.stepMismatch).toBe(false)
  expect(service.checkValidity()).toBe(true)
  calculate()
  expect(screen.getByText(/\$11,400 per year/)).toBeInTheDocument()
  expect(screen.getByText(/would add \$240\.00 a year/)).toBeInTheDocument()
  expect(screen.getByText(/\$11,640\.00 a year/)).toBeInTheDocument()
  field(/years of creditable service/i, "32.6549")
  expect(service.checkValidity()).toBe(true)
  field(/years of creditable service/i, "50.1")
  expect(service.checkValidity()).toBe(false)
})

test.each([
  ["60", "31", "1.625%", "50.375%", "$50,375"],
  ["62", "31", "1.875%", "58.125%", "$58,125"],
  ["60", "30.1", "1.625%", "48.9125%", "$48,913"],
])("shows the full Tier 2 factor and percentage at age %s with %s years", (age, service, factor, rate, annual) => {
  setup(false)
  field(/age at retirement/i, age)
  field(/years of creditable service/i, service)
  field(/average of your highest/i, "100000")
  calculate()
  expect(screen.getByText(`Base benefit (factor ${factor} × ${service} years)`)).toBeInTheDocument()
  expect(screen.getAllByText(rate)).toHaveLength(2)
  expect(screen.getByText((text) => text.includes(`${annual} per year`))).toBeInTheDocument()
  expect(screen.queryByText(/RetirementPlus adds 2%/i)).not.toBeInTheDocument()
})
