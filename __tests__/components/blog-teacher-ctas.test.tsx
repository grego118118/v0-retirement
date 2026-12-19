import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { CalculatorCTA } from "@/components/blog/calculator-cta"
import { ReportCTA } from "@/components/blog/report-cta"
import { OrganicCalculatorBanner } from "@/components/seo/organic-calculator-banner"
import { track } from "@vercel/analytics"
import { resetFunnelEventDedupeForTests } from "@/lib/analytics/funnel"

jest.mock("@/hooks/use-subscription", () => ({
  useSubscriptionStatus: () => ({ isPremium: false }),
}))
jest.mock("@/components/email/checklist-signup", () => ({
  ChecklistSignup: () => null,
}))

const trackMock = track as jest.Mock
const teacherHref =
  "/teachers?utm_source=blog&utm_medium=internal_cta&utm_campaign=mtrs-80-percent-pension-cap"

describe("teacher blog CTAs", () => {
  beforeEach(() => {
    trackMock.mockClear()
    resetFunnelEventDedupeForTests()
  })

  it("points the compact calculator CTA at /teachers and records the click", async () => {
    const user = userEvent.setup()
    render(
      <CalculatorCTA
        variant="compact"
        href={teacherHref}
        audience="teachers"
        slug="mtrs-80-percent-pension-cap"
      />,
    )

    const link = screen.getByRole("link", { name: /try calculator/i })
    expect(link).toHaveAttribute("href", teacherHref)
    await user.click(link)
    expect(trackMock).toHaveBeenCalledWith("calculator_cta_clicked", {
      source: "blog_post",
      destination: "teachers",
      campaign: "mtrs-80-percent-pension-cap",
    })
  })

  it("points the end-of-post report CTA at the teacher calculator", async () => {
    const user = userEvent.setup()
    render(
      <ReportCTA
        href={teacherHref}
        audience="teachers"
        slug="mtrs-80-percent-pension-cap"
      />,
    )

    const reportLink = screen.getByRole("link", { name: /start with the free teacher calculator/i })
    expect(reportLink).toHaveAttribute("href", teacherHref)
    await user.click(reportLink)
    expect(trackMock).toHaveBeenCalledWith("report_cta_clicked", {
      source: "blog_post",
      destination: "teachers",
      campaign: "mtrs-80-percent-pension-cap",
    })

    await user.click(screen.getByRole("link", { name: /see premium options/i }))
    expect(trackMock).toHaveBeenCalledWith("upgrade_clicked", {
      source: "blog_post",
      campaign: "mtrs-80-percent-pension-cap",
    })
  })

  it("shows the teacher inline banner with blog UTMs", () => {
    render(
      <OrganicCalculatorBanner
        campaign="retirementplus-explained-massachusetts-teachers"
        audience="teachers"
        message="See your own MTRS estimate, including RetirementPlus."
        utmSource="blog"
      />,
    )

    expect(screen.getByText(/See your own MTRS estimate, including RetirementPlus/i)).toBeInTheDocument()
    expect(screen.getByRole("link", { name: /teacher calculator/i })).toHaveAttribute(
      "href",
      "/teachers?utm_source=blog&utm_medium=internal_cta&utm_campaign=retirementplus-explained-massachusetts-teachers",
    )
    expect(screen.queryByRole("link", { name: /open the calculator/i })).not.toBeInTheDocument()
  })
})
