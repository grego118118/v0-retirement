import { render, screen } from "@testing-library/react"
import { MobileCTA } from "@/components/layout/mobile-cta"

const usePathname = jest.fn(() => "/")

jest.mock("next/navigation", () => ({
  usePathname: () => usePathname(),
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    prefetch: jest.fn(),
    back: jest.fn(),
    forward: jest.fn(),
    refresh: jest.fn(),
  }),
  useSearchParams: () => new URLSearchParams(),
}))

describe("MobileCTA", () => {
  beforeAll(() => {
    global.MutationObserver = class {
      observe() {}
      disconnect() {}
    } as unknown as typeof MutationObserver
  })

  beforeEach(() => {
    usePathname.mockReturnValue("/")
    document.body.innerHTML = ""
  })

  it("sends teacher blog readers to the teacher calculator", () => {
    usePathname.mockReturnValue("/blog/buying-back-mtrs-service")
    render(<MobileCTA />)

    expect(screen.getByRole("link", { name: /try teacher calculator/i })).toHaveAttribute(
      "href",
      "/teachers?utm_source=blog&utm_medium=internal_cta&utm_campaign=buying-back-mtrs-service",
    )
  })

  it("sends MTRS chart readers to /teachers with the chart campaign UTMs", () => {
    usePathname.mockReturnValue("/blog/mtrs-retirement-chart")
    render(<MobileCTA />)

    expect(screen.getByRole("link", { name: /try teacher calculator/i })).toHaveAttribute(
      "href",
      "/teachers?utm_source=blog&utm_medium=organic&utm_campaign=mtrs_chart",
    )
  })

  it("keeps non-teacher pages on the state calculator", () => {
    usePathname.mockReturnValue("/blog/maximizing-your-state-pension-benefits")
    render(<MobileCTA />)

    expect(screen.getByRole("link", { name: /try calculator free/i })).toHaveAttribute("href", "/calculator")
  })

  it("hides the default mobile bar on pages with the organic conversion sticky CTA", () => {
    usePathname.mockReturnValue("/resources/benefit-factors")
    const { container } = render(<MobileCTA />)
    expect(container).toBeEmptyDOMElement()
  })

  it("hides the bar on /teachers until results are visible", () => {
    usePathname.mockReturnValue("/teachers")
    const { container } = render(<MobileCTA />)
    expect(container).toBeEmptyDOMElement()
  })

  it("jumps to the $39 report card after teacher results appear", () => {
    usePathname.mockReturnValue("/teachers")
    const report = document.createElement("div")
    report.id = "complete-retirement-report"
    document.body.appendChild(report)

    render(<MobileCTA />)
    expect(screen.getByRole("link", { name: /see the \$39 report/i })).toHaveAttribute(
      "href",
      "#complete-retirement-report",
    )
  })
})
