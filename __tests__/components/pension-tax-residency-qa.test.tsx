import { render, screen } from "@testing-library/react"
import { PensionTaxResidencyQa } from "@/components/seo/pension-tax-residency-qa"

describe("Pension tax and residency Q&A", () => {
  it("answers the tax and out-of-state questions with calculator links", () => {
    render(<PensionTaxResidencyQa />)

    expect(
      screen.getByRole("heading", { name: /does massachusetts tax public pensions or social security/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole("heading", {
        name: /what happens to my massachusetts state or teacher pension if i move out of state/i,
      }),
    ).toBeInTheDocument()
    expect(screen.getAllByRole("link", { name: /calculator/i }).length).toBeGreaterThanOrEqual(2)
    expect(screen.getByText(/does not tax Social Security/i)).toBeInTheDocument()
    expect(screen.getByText(/Benefit Verification Form/i)).toBeInTheDocument()
  })
})
