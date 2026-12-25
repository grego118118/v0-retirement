import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import {
  ORGANIC_CALCULATOR_CTA_LABEL,
  OrganicCalculatorConversion,
  OrganicCalculatorStickyBar,
} from "@/components/seo/organic-calculator-cta"
import { track } from "@vercel/analytics"
import { resetFunnelEventDedupeForTests } from "@/lib/analytics/funnel"

const trackMock = track as jest.Mock

describe("Organic calculator conversion CTAs", () => {
  beforeEach(() => {
    trackMock.mockClear()
    resetFunnelEventDedupeForTests()
    sessionStorage.clear()
  })

  it("routes the high-contrast block to /calculator and records organic_calculator_cta", async () => {
    const user = userEvent.setup()
    render(
      <OrganicCalculatorConversion
        campaign="benefit_factors"
        audience="both"
        message="Looked up your age factor?"
      />,
    )

    const primary = screen.getAllByRole("link", { name: ORGANIC_CALCULATOR_CTA_LABEL })[0]
    expect(primary).toHaveAttribute(
      "href",
      "/calculator?utm_source=organic&utm_medium=internal_cta&utm_campaign=benefit_factors",
    )
    expect(screen.getByRole("link", { name: /MTRS Teacher Retirement Calculator/i })).toHaveAttribute(
      "href",
      "/teachers?utm_source=organic&utm_medium=internal_cta&utm_campaign=benefit_factors",
    )

    await user.click(primary)
    expect(trackMock).toHaveBeenCalledWith("organic_calculator_cta", {
      source: "benefit_factors",
      destination: "calculator",
    })
  })

  it("lets a reader dismiss the sticky bar for the session", async () => {
    const user = userEvent.setup()
    render(<OrganicCalculatorStickyBar campaign="groups_1_4" audience="state" />)

    expect(screen.getByRole("region", { name: /calculate your pension/i })).toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: /dismiss calculator prompt/i }))
    expect(screen.queryByRole("region", { name: /calculate your pension/i })).not.toBeInTheDocument()
    expect(sessionStorage.getItem("organic-calculator-sticky-dismissed:groups_1_4")).toBe("1")
  })
})
