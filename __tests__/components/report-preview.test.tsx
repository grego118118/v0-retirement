import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { ReportPreview } from "@/components/calculator/report-preview"
import { CheckoutTrustStrip } from "@/components/calculator/checkout-trust-strip"
import { track } from "@vercel/analytics"
import { resetFunnelEventDedupeForTests } from "@/lib/analytics/funnel"

const trackMock = track as jest.Mock

const data = {
  annualPension: 48000,
  averageSalary: 80000,
  group: "GROUP_1",
  age: 62,
  yearsOfService: 30,
}

describe("ReportPreview", () => {
  beforeEach(() => {
    trackMock.mockClear()
    resetFunnelEventDedupeForTests()
  })

  it("shows the visitor headline result and keeps detailed tables locked", () => {
    render(<ReportPreview data={data} source="calculator" />)

    expect(screen.getByText("$48,000")).toBeInTheDocument()
    expect(screen.getByText(/Group 1 · age 62 · 30 years/i)).toBeInTheDocument()
    expect(screen.getAllByText(/Tap to preview sample pages/i).length).toBeGreaterThan(0)
    expect(screen.getByText(/Not the paid PDF/i)).toBeInTheDocument()
  })

  it("opens three sample pages that match the paid report sections", async () => {
    const user = userEvent.setup()
    render(<ReportPreview data={data} source="calculator" />)

    await user.click(screen.getByRole("button", { name: /Preview sample pages/i }))

    expect(await screen.findByText(/Sample preview · Calculation summary/i)).toBeInTheDocument()
    expect(screen.getByText(/Sample preview · Options A, B, and C/i)).toBeInTheDocument()
    expect(screen.getByText(/Sample preview · Lifetime dollars and break-even/i)).toBeInTheDocument()
    expect(screen.getByText(/Massachusetts COLA rule/i)).toBeInTheDocument()
    expect(screen.queryByText(/tax\/Social Security projection/i)).not.toBeInTheDocument()
  })
})

describe("CheckoutTrustStrip", () => {
  it("lists only verifiable checkout assurances", () => {
    render(<CheckoutTrustStrip />)

    expect(screen.getByText(/Instant PDF download after checkout/i)).toBeInTheDocument()
    expect(screen.getByText(/Secure Stripe checkout/i)).toBeInTheDocument()
    expect(screen.queryByText(/customers/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/stars/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/\bcheap\b/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/Oravec/i)).not.toBeInTheDocument()
  })
})
