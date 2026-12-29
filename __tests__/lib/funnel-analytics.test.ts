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

  it("forwards teacher report lock events and blog CTA clicks to GA4", () => {
    trackFunnelEvent("teacher_report_locked_viewed", { surface: "mtrs" })
    trackFunnelEvent("teacher_report_checkout_ready", { surface: "mtrs" })
    trackFunnelEvent("report_cta_clicked", { source: "blog_post", destination: "teachers" })
    trackFunnelEvent("email_cta_clicked", { surface: "mtrs", placement: "result_header" })
    trackFunnelEvent("teacher_report_unlock_prompted", { surface: "mtrs" })
    expect(gtag).toHaveBeenCalledWith("event", "teacher_report_locked_viewed", { surface: "mtrs" })
    expect(gtag).toHaveBeenCalledWith("event", "teacher_report_checkout_ready", { surface: "mtrs" })
    expect(gtag).toHaveBeenCalledWith("event", "report_cta_clicked", { source: "blog_post", destination: "teachers" })
    expect(gtag).toHaveBeenCalledWith("event", "email_cta_clicked", { surface: "mtrs", placement: "result_header" })
    expect(gtag).toHaveBeenCalledWith("event", "teacher_report_unlock_prompted", { surface: "mtrs" })
  })

  it("does not send the same GA4 event twice in the dedupe window", () => {
    sendGa4Event("purchase", { transaction_id: "cs_test_1", value: 39, currency: "USD" })
    sendGa4Event("purchase", { transaction_id: "cs_test_1", value: 39, currency: "USD" })
    expect(gtag).toHaveBeenCalledTimes(1)
  })
})
