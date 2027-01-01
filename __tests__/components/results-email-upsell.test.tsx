import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { ResultsUpsellSection } from "@/components/calculator/results-email-upsell"
import { track } from "@vercel/analytics"
import { resetFunnelEventDedupeForTests } from "@/lib/analytics/funnel"

jest.mock("@/hooks/use-subscription", () => ({
  useSubscriptionStatus: () => ({ isPremium: false, subscriptionStatus: "free" }),
}))
jest.mock("@/components/calculator/advisor-lead-card", () => ({
  AdvisorLeadCard: () => null,
}))
jest.mock("sonner", () => ({
  toast: { success: jest.fn(), error: jest.fn() },
}))

const trackMock = track as jest.Mock

const data = {
  annualPension: 48000,
  monthlyPension: 4000,
  averageSalary: 80000,
  group: "GROUP_1",
  age: 62,
  yearsOfService: 30,
  selectedOption: "Option A",
}

describe("ResultsUpsellSection", () => {
  beforeEach(() => {
    trackMock.mockClear()
    resetFunnelEventDedupeForTests()
    global.IntersectionObserver = class {
      observe() {}
      disconnect() {}
    } as unknown as typeof IntersectionObserver
    global.fetch = jest.fn()
  })

  it("shows the $39 report before the free email capture", () => {
    render(
      <ResultsUpsellSection
        data={data}
        reportData={{ retirementGroup: "GROUP_1" }}
      />,
    )

    const reportHeading = screen.getByRole("heading", { name: /\$39 Complete Retirement Report \(Instant PDF\)/i })
    const emailHeading = screen.getByRole("heading", { name: /Email me my estimate/i })
    expect(reportHeading.compareDocumentPosition(emailHeading) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(screen.getByText(/Full Option A \/ B \/ C comparison with survivor math/i)).toBeInTheDocument()
    expect(screen.getByRole("button", { name: /Get My Report — \$39 one-time/i })).toBeInTheDocument()
    expect(screen.getByText(/No spam. Unsubscribe anytime./i)).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: /Free 1-Page MTRS\/MSERS Pre-Filing Checklist/i })).toBeInTheDocument()
    expect(screen.getAllByText(/June 30/i).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/W-4P/i).length).toBeGreaterThan(0)
  })

  it("uses MTRS-specific report copy on the teacher surface", () => {
    render(
      <ResultsUpsellSection
        data={{ ...data, group: "MTRS (Teacher)" }}
        reportData={{ retirementGroup: "GROUP_1 (MTRS Teacher)" }}
        surface="mtrs"
      />,
    )

    expect(screen.getByText(/RetirementPlus 2% extra credit already in your estimate/i)).toBeInTheDocument()
    expect(screen.getByText(/Exact MTRS Option C survivor factors/i)).toBeInTheDocument()
    expect(screen.getByText(/MTRS Option C factors and RetirementPlus already in the estimate/i)).toBeInTheDocument()
    expect(screen.getByRole("button", { name: /Get my \$39 report/i })).toBeInTheDocument()
    expect(screen.getByText(/Get your personalized Options A\/B\/C PDF for \$39/i)).toBeInTheDocument()
    const reportButton = screen.getByRole("button", { name: /Get my \$39 report/i })
    const emailHeading = screen.getByRole("heading", { name: /Email me my estimate/i })
    expect(reportButton.compareDocumentPosition(emailHeading) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  it("shows a sample report preview and the checkout trust strip", () => {
    render(
      <ResultsUpsellSection
        data={data}
        reportData={{ retirementGroup: "GROUP_1" }}
      />,
    )

    expect(screen.getByText(/Sample preview/i)).toBeInTheDocument()
    expect(screen.getByRole("button", { name: /Preview sample pages/i })).toBeInTheDocument()
    expect(screen.getByLabelText(/Checkout assurances/i)).toBeInTheDocument()
    expect(screen.getByText(/Instant PDF download after checkout/i)).toBeInTheDocument()
    expect(screen.getByText(/Massachusetts M\.G\.L\. c\. 32 rules used by MSRB and MTRS/i)).toBeInTheDocument()
    expect(screen.getByText(/Secure Stripe checkout/i)).toBeInTheDocument()
    expect(screen.getAllByText(/100% money-back guarantee/i).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/email us within 30 days for a full refund/i).length).toBeGreaterThan(0)
    expect(screen.getAllByRole("link", { name: "hello@masspension.com" }).length).toBeGreaterThan(0)
    expect(screen.queryByText(/\bcheap\b/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/Oravec/i)).not.toBeInTheDocument()
  })

  it("opens the sample preview and records report_preview_opened for the calculator", async () => {
    const user = userEvent.setup()
    render(
      <ResultsUpsellSection
        data={data}
        reportData={{ retirementGroup: "GROUP_1" }}
      />,
    )

    await user.click(screen.getByRole("button", { name: /Preview sample pages/i }))

    expect(await screen.findByRole("heading", { name: /Sample preview of the \$39 Complete Retirement Report/i })).toBeInTheDocument()
    expect(screen.getByText(/Lifetime dollars and break-even/i)).toBeInTheDocument()
    expect(trackMock).toHaveBeenCalledWith("report_preview_opened", { source: "calculator" })
  })

  it("records report_preview_opened with the teachers source", async () => {
    const user = userEvent.setup()
    render(
      <ResultsUpsellSection
        data={{ ...data, group: "MTRS (Teacher)" }}
        reportData={{ retirementGroup: "GROUP_1 (MTRS Teacher)" }}
        surface="mtrs"
      />,
    )

    await user.click(screen.getByRole("button", { name: /Preview sample pages/i }))
    expect(trackMock).toHaveBeenCalledWith("report_preview_opened", { source: "teachers" })
  })

  it("captures email and fires email_captured and email_signup", async () => {
    ;(global.fetch as jest.Mock).mockResolvedValue({ ok: true, json: async () => ({}) })
    const user = userEvent.setup()

    render(<ResultsUpsellSection data={data} reportData={{ retirementGroup: "GROUP_1" }} />)

    await user.type(screen.getByPlaceholderText("you@example.com"), "ada@example.com")
    await user.click(screen.getByRole("button", { name: /email me my estimate/i }))

    await waitFor(() => {
      expect(trackMock).toHaveBeenCalledWith("email_captured", { source: "calculator_results" })
      expect(trackMock).toHaveBeenCalledWith("email_signup", { source: "calculator_results" })
    })

    const [, init] = (global.fetch as jest.Mock).mock.calls[0]
    expect(JSON.parse(init.body).email).toBe("ada@example.com")
    expect(JSON.parse(init.body).source).toBe("calculator_results")
    expect(JSON.parse(init.body).results.monthlyPension).toBe(4000)
  })

  it("tags teacher captures as teachers_results", async () => {
    ;(global.fetch as jest.Mock).mockResolvedValue({ ok: true, json: async () => ({}) })
    const user = userEvent.setup()

    render(
      <ResultsUpsellSection
        data={{ ...data, group: "MTRS (Teacher)" }}
        reportData={{ retirementGroup: "GROUP_1 (MTRS Teacher)" }}
        surface="mtrs"
      />,
    )

    await user.type(screen.getByPlaceholderText("you@example.com"), "teacher@example.com")
    await user.click(screen.getByRole("button", { name: /email me my estimate/i }))

    await waitFor(() => {
      expect(trackMock).toHaveBeenCalledWith("email_captured", { source: "teachers_results" })
    })
    expect(JSON.parse((global.fetch as jest.Mock).mock.calls[0][1].body).source).toBe("teachers_results")
  })

  it("shows a validation error for an invalid email and does not call the API", async () => {
    const user = userEvent.setup()
    render(<ResultsUpsellSection data={data} reportData={{ retirementGroup: "GROUP_1" }} />)

    await user.type(screen.getByPlaceholderText("you@example.com"), "not-an-email")
    await user.click(screen.getByRole("button", { name: /email me my estimate/i }))

    expect(await screen.findByRole("alert")).toHaveTextContent(/valid email address/i)
    expect(global.fetch).not.toHaveBeenCalled()
  })

  it("shows an error state when the capture API fails", async () => {
    ;(global.fetch as jest.Mock).mockResolvedValue({
      ok: false,
      json: async () => ({ error: "Couldn't send right now. Please try again." }),
    })
    const user = userEvent.setup()
    render(<ResultsUpsellSection data={data} reportData={{ retirementGroup: "GROUP_1" }} />)

    await user.type(screen.getByPlaceholderText("you@example.com"), "ada@example.com")
    await user.click(screen.getByRole("button", { name: /email me my estimate/i }))

    expect(await screen.findByRole("alert")).toHaveTextContent(/couldn't send right now/i)
    expect(trackMock).not.toHaveBeenCalledWith("email_captured", expect.anything())
  })

  it("keeps the $39 checkout button disabled when locked and no unlock handler is provided", () => {
    render(
      <ResultsUpsellSection
        data={data}
        reportData={{ retirementGroup: "GROUP_1" }}
        checkoutDisabled
      />,
    )

    expect(screen.getByRole("button", { name: /Get My Report — \$39 one-time/i })).toBeDisabled()
  })

  it("keeps a locked checkout button clickable and calls onLockedCheckoutClick instead of starting checkout", async () => {
    const user = userEvent.setup()
    const onLockedCheckoutClick = jest.fn()

    render(
      <ResultsUpsellSection
        data={{ ...data, group: "MTRS (Teacher)" }}
        surface="mtrs"
        checkoutDisabled
        onLockedCheckoutClick={onLockedCheckoutClick}
        lockContent={<p>Enter both closer-birthday ages above to unlock your personalized Options A/B/C report</p>}
      />,
    )

    const button = screen.getByRole("button", { name: /Get my \$39 report/i })
    expect(button).toBeEnabled()
    await user.click(button)

    expect(onLockedCheckoutClick).toHaveBeenCalledTimes(1)
    expect(global.fetch).not.toHaveBeenCalled()
    expect(trackMock).not.toHaveBeenCalledWith("report_checkout_started")
    expect(screen.getByText(/Enter the spouse\/beneficiary age above, then get your \$39 report/i)).toBeInTheDocument()
  })
})
