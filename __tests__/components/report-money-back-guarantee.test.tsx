import { render, screen } from "@testing-library/react"
import { ReportMoneyBackGuarantee } from "@/components/calculator/report-money-back-guarantee"
import { REPORT_MONEY_BACK_GUARANTEE, REPORT_SUPPORT_EMAIL } from "@/lib/report-guarantee"

describe("ReportMoneyBackGuarantee", () => {
  it("shows the 30-day refund line and the site support email", () => {
    render(<ReportMoneyBackGuarantee />)

    expect(screen.getByText(new RegExp(REPORT_MONEY_BACK_GUARANTEE.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")))).toBeInTheDocument()
    expect(screen.getByRole("link", { name: REPORT_SUPPORT_EMAIL })).toHaveAttribute(
      "href",
      `mailto:${REPORT_SUPPORT_EMAIL}`,
    )
  })
})
