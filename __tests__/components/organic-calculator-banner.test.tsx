import { render, screen } from "@testing-library/react"
import { OrganicCalculatorBanner } from "@/components/seo/organic-calculator-banner"

describe("OrganicCalculatorBanner", () => {
  it("points organic readers at the calculator with UTM attribution", () => {
    render(<OrganicCalculatorBanner campaign="benefit_factors" audience="both" />)

    expect(screen.getByRole("link", { name: /open the calculator/i })).toHaveAttribute(
      "href",
      "/calculator?utm_source=organic&utm_medium=internal_cta&utm_campaign=benefit_factors",
    )
    expect(screen.getByRole("link", { name: /teacher calculator/i })).toHaveAttribute(
      "href",
      "/teachers?utm_source=organic&utm_medium=internal_cta&utm_campaign=benefit_factors",
    )
  })

  it("uses page-specific copy when a message is provided", () => {
    render(
      <OrganicCalculatorBanner
        campaign="pay_dates_2026"
        audience="both"
        message="Know the deposit date — then estimate the monthly pension that will arrive."
      />,
    )
    expect(screen.getByText(/Know the deposit date/i)).toBeInTheDocument()
  })

  it("can use the chart-campaign organic medium", () => {
    render(
      <OrganicCalculatorBanner
        campaign="mtrs_chart"
        audience="teachers"
        utmSource="blog"
        utmMedium="organic"
      />,
    )
    expect(screen.getByRole("link", { name: /teacher calculator/i })).toHaveAttribute(
      "href",
      "/teachers?utm_source=blog&utm_medium=organic&utm_campaign=mtrs_chart",
    )
  })
})
