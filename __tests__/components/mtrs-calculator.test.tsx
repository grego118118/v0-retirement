import { act, fireEvent, render, screen, within } from "@testing-library/react"
import { track } from "@vercel/analytics"

import { MTRSCalculator } from "@/components/mtrs/mtrs-calculator"
import { resetFunnelEventDedupeForTests } from "@/lib/analytics/funnel"

jest.setTimeout(15000)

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
  expect(screen.queryByRole("button", { name: /get my \$39 report/i })).not.toBeInTheDocument()
  expect(screen.queryByRole("button", { name: "Email my estimate" })).not.toBeInTheDocument()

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
  expect(screen.getByRole("button", { name: /get my \$39 report/i })).toBeInTheDocument()
  expect(screen.getByText(/Exact MTRS Option C survivor factors/i)).toBeInTheDocument()
  fireEvent.click(eligibility())
  field(/years of creditable service/i, "")
  expect(screen.queryByText(/\$39,533 per year/)).not.toBeInTheDocument()
  expect(screen.getByRole("button", { name: /calculate my teacher pension/i })).toBeDisabled()
  expect(screen.queryByRole("button", { name: "Email my estimate" })).not.toBeInTheDocument()
  expect(screen.queryByRole("button", { name: /get my \$39 report/i })).not.toBeInTheDocument()

  field(/years of creditable service/i, "29")
  calculate()
  const originalFetch = global.fetch
  const fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => ({ checkoutUrl: "https://checkout.example.invalid/report" }) })
  global.fetch = fetch
  try {
    await act(async () => {
      fireEvent.change(screen.getByPlaceholderText("you@example.com"), { target: { value: "test@example.invalid" } })
      fireEvent.click(screen.getByRole("button", { name: /email me my estimate/i }))
    })
    const requests = new Map(fetch.mock.calls.map(([url, init]) => [url, JSON.parse(init.body)]))
    const email = requests.get("/api/email/calculation-results").results
    expect(email.yearsOfService).toBe(29)
    expect(email.annualPension).toBeCloseTo(26491.5)

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /get my \$39 report/i }))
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
  expect(screen.getByRole("button", { name: /get my \$39 report/i })).toBeInTheDocument()
  field(/spouse \/ beneficiary age \(for option c\)/i, "")
  calculate()
  expect(screen.getByText(/needs both ages/i)).toBeInTheDocument()
  expect(screen.queryByText(/32,964 per year/)).not.toBeInTheDocument()
  expect(screen.queryByRole("button", { name: /get my \$39 report/i })).not.toBeInTheDocument()
})

test("shows the $39 teacher report card after a successful estimate even without Option C ages", async () => {
  setup(false)
  calculate()

  expect(screen.getByText(/\$30,713 per year/)).toBeInTheDocument()
  expect(screen.getByRole("heading", { name: /\$39 Complete Retirement Report \(Instant PDF\)/i })).toBeInTheDocument()
  expect(screen.getByRole("button", { name: /Preview sample pages/i })).toBeInTheDocument()
  expect(screen.getByLabelText(/Checkout assurances/i)).toBeInTheDocument()
  expect(screen.getAllByText(/100% money-back guarantee/i).length).toBeGreaterThan(0)
  expect(screen.getByRole("button", { name: /get my \$39 report/i })).toBeEnabled()
  expect(screen.getByText(/Enter both closer-birthday ages above so checkout can start/i)).toBeInTheDocument()
  expect(screen.getByRole("button", { name: /get my \$39 report/i })).toBeInTheDocument()
  expect(trackMock).toHaveBeenCalledWith("teacher_report_locked_viewed", { surface: "mtrs" })

  const originalLockedFetch = global.fetch
  const lockedFetch = jest.fn()
  global.fetch = lockedFetch
  try {
    fireEvent.click(screen.getByRole("button", { name: /get my \$39 report/i }))
    expect(lockedFetch).not.toHaveBeenCalled()
    expect(trackMock).toHaveBeenCalledWith("teacher_report_unlock_prompted", { surface: "mtrs" })
    expect(screen.getByRole("status")).toHaveTextContent(/closer-birthday age above to calculate exact MTRS Option C/i)
  } finally {
    global.fetch = originalLockedFetch
  }

  const card = reportCard()
  fireEvent.change(within(card).getByLabelText(/your closer-birthday age/i), { target: { value: "60" } })
  fireEvent.change(within(card).getByLabelText(/spouse \/ beneficiary age \(for option c\)/i), { target: { value: "58" } })

  expect(screen.getByRole("button", { name: /get my \$39 report/i })).toBeEnabled()
  expect(screen.queryByText(/Enter both closer-birthday ages above so checkout can start/i)).not.toBeInTheDocument()
  expect(trackMock).toHaveBeenCalledWith("teacher_report_checkout_ready", { surface: "mtrs" })
  expect(trackMock).not.toHaveBeenCalledWith("teacher_report_unlocked", { surface: "mtrs" })

  const originalFetch = global.fetch
  const fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => ({ checkoutUrl: "https://checkout.example.invalid/report" }) })
  global.fetch = fetch
  try {
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /get my \$39 report/i }))
    })
    const checkoutCall = fetch.mock.calls.find(([url]) => url === "/api/report/checkout")
    expect(checkoutCall).toBeTruthy()
    const payload = JSON.parse(checkoutCall[1].body).reportData
    expect(payload.retirementGroup).toMatch(/MTRS Teacher/)
    expect(payload.optionCMemberAge).toBe(60)
    expect(payload.options.C.beneficiaryAge).toBe(58)
    expect(payload.options.C.annual).toBeGreaterThan(0)
    expect(trackMock).toHaveBeenCalledWith("report_checkout_started", { surface: "mtrs" })
  } finally {
    global.fetch = originalFetch
  }

  field(/spouse \/ beneficiary age \(for option c\)/i, "57")
  expect(trackMock.mock.calls.filter(([name]) => name === "teacher_report_checkout_ready")).toHaveLength(1)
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

test("auto-fills member closer-birthday age from retirement age and preserves a manual edit", () => {
  setup(false)
  calculate()

  expect(screen.getByLabelText(/your closer-birthday age/i, { selector: "#mtrs-option-c-member-age" })).toHaveValue("60")
  expect(screen.getAllByText(/Pre-filled from your retirement age — adjust if your closer birthday differs/i).length).toBeGreaterThan(0)

  fireEvent.change(screen.getByLabelText(/your closer-birthday age/i, { selector: "#mtrs-option-c-member-age" }), { target: { value: "61" } })
  expect(screen.queryByText(/Pre-filled from your retirement age/i)).not.toBeInTheDocument()

  field(/age at retirement/i, "62")
  calculate()
  expect(screen.getByLabelText(/your closer-birthday age/i, { selector: "#mtrs-option-c-member-age" })).toHaveValue("61")
  expect(screen.queryByText(/Pre-filled from your retirement age/i)).not.toBeInTheDocument()
})

test("re-fills member age when it still matches the previous auto-filled retirement age", () => {
  setup(false)
  calculate()
  expect(screen.getByLabelText(/your closer-birthday age/i, { selector: "#mtrs-option-c-member-age" })).toHaveValue("60")

  field(/age at retirement/i, "62")
  calculate()
  expect(screen.getByLabelText(/your closer-birthday age/i, { selector: "#mtrs-option-c-member-age" })).toHaveValue("62")
  expect(screen.getAllByText(/Pre-filled from your retirement age — adjust if your closer birthday differs/i).length).toBeGreaterThan(0)
})

test("Same age as me copies the member closer-birthday age into the beneficiary field", () => {
  setup(false)
  calculate()

  const form = screen.getByLabelText(/your closer-birthday age/i, { selector: "#mtrs-option-c-member-age" }).closest("form") as HTMLElement
  fireEvent.click(within(form).getByRole("button", { name: /same age as me/i }))
  expect(screen.getByLabelText(/spouse \/ beneficiary age \(for option c\)/i, { selector: "#mtrs-ben-age" })).toHaveValue("60")
  expect(screen.getByRole("button", { name: /get my \$39 report/i })).toBeEnabled()
  expect(screen.queryByText(/Enter both closer-birthday ages above so checkout can start/i)).not.toBeInTheDocument()
})

test("result header jump actions scroll to the report and email capture", () => {
  setup(false)
  calculate()

  const reportJump = screen.getByRole("button", { name: /Get \$39 Options A\/B\/C PDF/i })
  const emailJump = screen.getByRole("button", { name: "Email My Estimate" })
  const breakdown = screen.getByRole("heading", { name: /How this was calculated/i })
  expect(reportJump.compareDocumentPosition(breakdown) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()

  const benAge = document.getElementById("mtrs-report-ben-age") as HTMLInputElement
  const emailInput = document.getElementById("email-my-estimate-input") as HTMLInputElement
  const benFocus = jest.spyOn(benAge, "focus")
  const emailFocus = jest.spyOn(emailInput, "focus")

  fireEvent.click(reportJump)
  expect(trackMock).toHaveBeenCalledWith("report_cta_clicked", { surface: "mtrs", placement: "result_header" })
  expect(Element.prototype.scrollIntoView).toHaveBeenCalled()
  expect(benFocus).toHaveBeenCalled()

  fireEvent.click(emailJump)
  expect(trackMock).toHaveBeenCalledWith("email_cta_clicked", { surface: "mtrs", placement: "result_header" })
  expect(emailFocus).toHaveBeenCalled()
})

test("locked report button focuses the missing beneficiary age and does not start checkout", async () => {
  setup(false)
  calculate()

  const originalFetch = global.fetch
  const fetch = jest.fn()
  global.fetch = fetch
  const benAge = document.getElementById("mtrs-report-ben-age") as HTMLInputElement
  const benFocus = jest.spyOn(benAge, "focus")

  try {
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /get my \$39 report/i }))
    })
    expect(fetch).not.toHaveBeenCalled()
    expect(benFocus).toHaveBeenCalled()
    expect(screen.getByRole("status")).toHaveTextContent(
      "Enter your spouse/beneficiary's closer-birthday age above to calculate exact MTRS Option C survivor figures. Then tap Get my $39 report to start checkout.",
    )
    expect(trackMock).toHaveBeenCalledWith("teacher_report_unlock_prompted", { surface: "mtrs" })
  } finally {
    global.fetch = originalFetch
  }
})
