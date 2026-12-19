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
    const emailHeading = screen.getByRole("heading", { name: /Email me this estimate \+ free MA pension checklist/i })
    expect(reportHeading.compareDocumentPosition(emailHeading) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(screen.getByText(/Full Option A \/ B \/ C comparison with survivor math/i)).toBeInTheDocument()
    expect(screen.getByRole("button", { name: /Get My Report — \$39 one-time/i })).toBeInTheDocument()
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
  })

  it("captures email and fires email_captured and email_signup", async () => {
    ;(global.fetch as jest.Mock).mockResolvedValue({ ok: true, json: async () => ({}) })
    const user = userEvent.setup()

    render(<ResultsUpsellSection data={data} reportData={{ retirementGroup: "GROUP_1" }} />)

    await user.type(screen.getByPlaceholderText("you@example.com"), "ada@example.com")
    await user.click(screen.getByRole("button", { name: /email my estimate/i }))

    await waitFor(() => {
      expect(trackMock).toHaveBeenCalledWith("email_captured", { source: "results", cola_alerts: true })
      expect(trackMock).toHaveBeenCalledWith("email_signup", { source: "results" })
    })

    const [, init] = (global.fetch as jest.Mock).mock.calls[0]
    expect(JSON.parse(init.body).email).toBe("ada@example.com")
  })
})
