/** @jest-environment node */
import ReportSuccessPage from "@/app/report/success/page"

const mockAfter = jest.fn()
const mockGetOrder = jest.fn()
const mockDeliver = jest.fn()

jest.mock("next/server", () => ({
  ...jest.requireActual("next/server"),
  after: (callback: unknown) => mockAfter(callback),
}))
jest.mock("@/lib/stripe/report-order", () => ({
  getReportOrder: (...args: unknown[]) => mockGetOrder(...args),
}))
jest.mock("@/lib/stripe/report-delivery", () => ({
  deliverReportEmailSafely: (...args: unknown[]) => mockDeliver(...args),
}))
jest.mock("@/components/analytics/report-purchase-tracker", () => ({
  ReportPurchaseTracker: () => null,
}))
beforeEach(() => jest.resetAllMocks())

test("paid success-page fallback returns the delivery promise to Next after()", async () => {
  let resolveDelivery!: () => void
  const delivery = new Promise<void>(resolve => { resolveDelivery = resolve })
  mockDeliver.mockReturnValue(delivery)
  mockGetOrder.mockResolvedValue({ status: "paid", sessionId: "cs_test_localFixture" })
  await ReportSuccessPage({searchParams:Promise.resolve({session_id:"cs_test_localFixture"})})
  expect(mockAfter).toHaveBeenCalledTimes(1)
  expect(mockDeliver).not.toHaveBeenCalled()
  const callback=mockAfter.mock.calls[0][0] as () => Promise<void>
  const work=callback()
  expect(work).toBeInstanceOf(Promise)
  expect(mockDeliver).toHaveBeenCalledWith("cs_test_localFixture")
  resolveDelivery()
  await work
})

test.each(["pending","expired","missing","unavailable"])("no fallback work for %s order",async status => {
  mockGetOrder.mockResolvedValue({status})
  await ReportSuccessPage({searchParams:Promise.resolve({session_id:"cs_test_localFixture"})})
  expect(mockAfter).not.toHaveBeenCalled()
  expect(mockDeliver).not.toHaveBeenCalled()
})
