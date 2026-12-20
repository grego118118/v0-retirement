/** @jest-environment node */

import { NextRequest } from "next/server"
import Stripe from "stripe"
import { GET as download } from "@/app/api/report/download/route"
import { POST as webhook } from "@/app/api/stripe/webhook/route"
import { StripeService } from "@/lib/stripe/service"
import { packReportData } from "@/lib/stripe/report-metadata"
import { getReportOrder, REPORT_EMAIL_MARKER } from "@/lib/stripe/report-order"

const mockStripeSdk = new Stripe("sk_test_not_a_real_credential")
const mockRetrieve = jest.fn()
const mockUpdate = jest.fn()
const mockReadPrice = jest.fn()
const mockCreateCheckout = jest.fn()
const mockEmail = jest.fn()
const mockPdf = jest.fn()
let mockSignature = ""

jest.mock("next/headers", () => ({
  headers: async () => new Headers({ "stripe-signature": mockSignature }),
}))
jest.mock("@/lib/stripe/config", () => {
  const original = jest.requireActual("@/lib/stripe/config")
  return {
    ...original,
    STRIPE_CONFIG: { ...original.STRIPE_CONFIG, webhookSecret: "whsec_local_fake" },
    stripe: {
      webhooks: { constructEvent: (...args: any[]) => mockStripeSdk.webhooks.constructEvent(args[0], args[1], args[2]) },
      checkout: { sessions: {
        retrieve: (...args: any[]) => mockRetrieve(...args),
        update: (...args: any[]) => mockUpdate(...args),
        create: (...args: any[]) => mockCreateCheckout(...args),
      } },
      prices: { retrieve: (...args: any[]) => mockReadPrice(...args) },
    },
  }
})
jest.mock("resend", () => ({
  Resend: class { emails = { send: (...args: any[]) => mockEmail(...args) } },
}))
jest.mock("@/lib/prisma", () => ({ prisma: {} }))
jest.mock("@/lib/email/email-service", () => ({ emailService: {} }))
jest.mock("@/lib/pdf/puppeteer-pdf-generator", () => ({
  generatePensionCalculationPDF: (...args: any[]) => mockPdf(...args),
}))

const report = {
  currentAge: 60, plannedRetirementAge: 60, retirementGroup: "GROUP_1 (MTRS Teacher)",
  serviceEntry: "after_2012", averageSalary: 63000, yearsOfService: 30,
  projectedYearsAtRetirement: 30, basePension: 30712.5, benefitFactor: 0.01625,
  totalBenefitPercentage: 48.75, cappedAt80Percent: false,
  options: {
    A: { annual: 30712.5, monthly: 2559.375, description: "Full allowance" },
    B: { annual: 30300, monthly: 2525, description: "Annuity protection", reduction: 0.01 },
    C: { annual: 27000, monthly: 2250, description: "Joint and survivor", reduction: 0.12, survivorAnnual: 18000, survivorMonthly: 1500 },
  },
  calculationDate: "2026-12-01T12:00:00Z",
}
const id = "cs_test_localFixture1"
const order = () => ({
  id, mode: "payment", status: "complete", payment_status: "paid",
  metadata: packReportData(report), customer_details: { email: "sample@example.invalid" },
})

async function post(type: string, session: object, valid = true) {
  const payload = JSON.stringify({ type, data: { object: session } })
  mockSignature = valid ? mockStripeSdk.webhooks.generateTestHeaderString({ payload, secret: "whsec_local_fake" }) : "badSignature"
  return webhook(new NextRequest("https://example.invalid/api/stripe/webhook", { method: "POST", body: payload }))
}
const downloadRequest = () => new NextRequest(`https://example.invalid/api/report/download?session_id=${id}`)

beforeEach(() => {
  jest.resetAllMocks()
  process.env.RESEND_API_KEY = "re_fake_local_only"
  process.env.EMAIL_FROM = "noreply@masspension.com"
  mockRetrieve.mockResolvedValue(order())
  mockEmail.mockResolvedValue({ data: { id: "mail_fixture" } })
  mockPdf.mockResolvedValue(Buffer.from("%PDF-fixture"))
})
afterAll(() => {
  delete process.env.RESEND_API_KEY
  delete process.env.EMAIL_FROM
})

test("validates the $39 one-time Stripe price before creating a checkout", async () => {
  const params = { priceId: "price_fixture", metadata: packReportData(report), successUrl: "https://example.invalid/report/success", cancelUrl: "https://example.invalid/pricing" }
  mockReadPrice.mockResolvedValue({ active: true, type: "one_time", unit_amount: 4900, currency: "usd" })
  await expect(StripeService.createReportCheckoutSession(params)).rejects.toThrow(/price/)
  expect(mockCreateCheckout).not.toHaveBeenCalled()
  mockReadPrice.mockResolvedValue({ active: true, type: "one_time", unit_amount: 3900, currency: "usd" })
  mockCreateCheckout.mockResolvedValue({ url: "https://example.invalid/test-checkout" })
  await expect(StripeService.createReportCheckoutSession(params)).resolves.toBe("https://example.invalid/test-checkout")
})

test("unpaid, expired and unrelated orders never get a PDF", async () => {
  mockRetrieve.mockResolvedValueOnce({ ...order(), payment_status: "unpaid" })
  expect((await download(downloadRequest())).status).toBe(402)
  mockRetrieve.mockResolvedValueOnce({ ...order(), status: "expired", payment_status: "unpaid" })
  expect((await download(downloadRequest())).status).toBe(410)
  mockRetrieve.mockResolvedValueOnce({ ...order(), mode: "subscription" })
  expect((await download(downloadRequest())).status).toBe(404)
  expect(mockPdf).not.toHaveBeenCalled()
})

test("verified paid report provides the PDF without depending on email delivery", async () => {
  expect(await getReportOrder(undefined)).toEqual({ status: "missing" })
  const response = await download(downloadRequest())
  expect(response.status).toBe(200)
  expect(response.headers.get("content-type")).toBe("application/pdf")
  expect(await response.text()).toBe("%PDF-fixture")
  expect(mockPdf).toHaveBeenCalledWith(report, expect.objectContaining({ includeLifetimeInsight: true, includeCOLAProjections: false }))
  expect(mockEmail).not.toHaveBeenCalled()
})

test("signed delayed payment fulfills once after payment settles; unrelated or malformed events do not", async () => {
  const s = order()
  expect((await post("checkout.session.completed", { ...s, payment_status: "unpaid" })).status).toBe(200)
  expect((await post("checkout.session.completed", { ...s, metadata: {} })).status).toBe(200)
  expect((await post("checkout.session.completed", s, false)).status).toBe(400)
  expect(mockEmail).not.toHaveBeenCalled()
  expect((await post("checkout.session.async_payment_succeeded", s)).status).toBe(200)
  expect(mockEmail).toHaveBeenCalledWith(expect.objectContaining({ to: "sample@example.invalid" }), { idempotencyKey: `masspension-report/${id}` })
  expect(mockUpdate).toHaveBeenCalledWith(id, { metadata: { [REPORT_EMAIL_MARKER]: "mail_fixture" } })
  mockRetrieve.mockResolvedValue({ ...s, metadata: { ...s.metadata, [REPORT_EMAIL_MARKER]: "mail_fixture" } })
  expect((await post("checkout.session.completed", s)).status).toBe(200)
  expect(mockEmail).toHaveBeenCalledTimes(1)
})

test("email provider rejection produces a retryable response without marking delivery", async () => {
  mockEmail.mockResolvedValue({ error: { name: "validation_error" } })
  expect((await post("checkout.session.completed", order())).status).toBe(500)
  expect(mockUpdate).not.toHaveBeenCalled()
})

test("the retry after an accepted email and failed Stripe marker uses the same email idempotency key", async () => {
  mockUpdate.mockRejectedValueOnce(new Error("Temporary Stripe write failure"))
  expect((await post("checkout.session.completed", order())).status).toBe(500)
  expect((await post("checkout.session.completed", order())).status).toBe(200)
  expect(mockEmail.mock.calls[0]).toEqual(mockEmail.mock.calls[1])
})
