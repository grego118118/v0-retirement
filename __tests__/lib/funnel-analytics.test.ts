import { track } from "@vercel/analytics"
import {
  resetFunnelEventDedupeForTests,
  sendGa4Event,
  trackFunnelEvent,
} from "@/lib/analytics/funnel"

const trackMock = track as jest.Mock

describe("funnel analytics", () => {
  const gtag = jest.fn()

  beforeEach(() => {
    trackMock.mockClear()
    gtag.mockClear()
    resetFunnelEventDedupeForTests()
    window.gtag = gtag
    delete (window as Window & { gaConsentDenied?: boolean }).gaConsentDenied
  })

  afterEach(() => {
    delete window.gtag
  })

  it("forwards funnel events to Vercel Analytics and GA4 once", () => {
    trackFunnelEvent("calculator_completed", { group: "MTRS (Teacher)" })

    expect(trackMock).toHaveBeenCalledTimes(1)
    expect(trackMock).toHaveBeenCalledWith("calculator_completed", { group: "MTRS (Teacher)" })
    expect(gtag).toHaveBeenCalledTimes(1)
    expect(gtag).toHaveBeenCalledWith("event", "calculator_completed", { group: "MTRS (Teacher)" })
  })

  it("does not throw when gtag is unavailable", () => {
    delete window.gtag
    expect(() => trackFunnelEvent("email_signup", { source: "teachers" })).not.toThrow()
    expect(trackMock).toHaveBeenCalledWith("email_signup", { source: "teachers" })
  })

  it("skips GA4 when consent is denied and still records Vercel Analytics", () => {
    ;(window as Window & { gaConsentDenied?: boolean }).gaConsentDenied = true
    trackFunnelEvent("checkout_started", { plan: "monthly", source: "pricing_page" })
    expect(trackMock).toHaveBeenCalledTimes(1)
    expect(gtag).not.toHaveBeenCalled()
  })

  it("forwards the report preview event with its source", () => {
    trackFunnelEvent("report_preview_opened", { source: "teachers" })
    expect(trackMock).toHaveBeenCalledWith("report_preview_opened", { source: "teachers" })
    expect(gtag).toHaveBeenCalledWith("event", "report_preview_opened", { source: "teachers" })
  })

  it("does not send the same GA4 event twice in the dedupe window", () => {
    sendGa4Event("purchase", { transaction_id: "cs_test_1", value: 39, currency: "USD" })
    sendGa4Event("purchase", { transaction_id: "cs_test_1", value: 39, currency: "USD" })
    expect(gtag).toHaveBeenCalledTimes(1)
  })
})
