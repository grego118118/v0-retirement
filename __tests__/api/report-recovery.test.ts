/** @jest-environment node */

import { NextRequest } from "next/server"
import { packReportData } from "@/lib/stripe/report-metadata"
import { REPORT_EMAIL_MARKER } from "@/lib/stripe/report-order"
import { deliverReportEmail, deliverReportEmailSafely } from "@/lib/stripe/report-delivery"

const mockRetrieve = jest.fn()
const mockUpdate = jest.fn()
const mockListSessions = jest.fn()
const mockListCustomers = jest.fn()
const mockSearchCharges = jest.fn()
const mockEmail = jest.fn()
const mockGetServerSession = jest.fn()

jest.mock("@/lib/stripe/config", () => {
  const original = jest.requireActual("@/lib/stripe/config")
  return {
    ...original,
    stripe: {
      checkout: {
        sessions: {
          retrieve: (...args: unknown[]) => mockRetrieve(...args),
          update: (...args: unknown[]) => mockUpdate(...args),
          list: (...args: unknown[]) => mockListSessions(...args),
        },
      },
      customers: {
        list: (...args: unknown[]) => mockListCustomers(...args),
      },
      charges: {
        search: (...args: unknown[]) => mockSearchCharges(...args),
      },
    },
  }
})
jest.mock("resend", () => ({
  Resend: class {
    emails = { send: (...args: unknown[]) => mockEmail(...args) }
  },
}))
jest.mock("next-auth", () => ({
  getServerSession: (...args: unknown[]) => mockGetServerSession(...args),
}))
jest.mock("@/lib/auth/auth-config", () => ({ authOptions: {} }))

import { POST as resendReport } from "@/app/api/report/resend/route"
import { GET as myReports } from "@/app/api/report/my-reports/route"

const report = {
  currentAge: 60,
  plannedRetirementAge: 60,
  retirementGroup: "GROUP_1 (MTRS Teacher)",
  serviceEntry: "after_2012",
  averageSalary: 63000,
  yearsOfService: 30,
  projectedYearsAtRetirement: 30,
  basePension: 30712.5,
  benefitFactor: 0.01625,
  totalBenefitPercentage: 48.75,
  cappedAt80Percent: false,
  options: {
    A: { annual: 30712.5, monthly: 2559.375, description: "Full allowance" },
    B: { annual: 30300, monthly: 2525, description: "Annuity protection", reduction: 0.01 },
    C: {
      annual: 27000,
      monthly: 2250,
      description: "Joint and survivor",
      reduction: 0.12,
      survivorAnnual: 18000,
      survivorMonthly: 1500,
    },
  },
  calculationDate: "2026-12-01T12:00:00Z",
}

const paidSession = (overrides: Record<string, unknown> = {}) => ({
  id: "cs_test_recoverFixture1",
  mode: "payment",
  status: "complete",
  payment_status: "paid",
  created: 1766102400,
  metadata: packReportData(report),
  customer_details: { email: "buyer@example.invalid" },
  customer_email: "buyer@example.invalid",
  ...overrides,
})

function resendRequest(email: unknown, ip = "203.0.113.10") {
  return new NextRequest("https://example.invalid/api/report/resend", {
    method: "POST",
    headers: { "content-type": "application/json", "x-forwarded-for": ip },
    body: JSON.stringify({ email }),
  })
}

beforeEach(() => {
  jest.resetAllMocks()
  process.env.RESEND_API_KEY = "re_fake_local_only"
  process.env.EMAIL_FROM = "noreply@masspension.com"
  mockEmail.mockResolvedValue({ data: { id: "mail_lookup" } })
  mockListCustomers.mockResolvedValue({ data: [{ id: "cus_fixture" }] })
  mockListSessions.mockResolvedValue({ data: [paidSession()], has_more: false })
  mockRetrieve.mockResolvedValue(paidSession())
  mockSearchCharges.mockResolvedValue({ data: [] })
  mockGetServerSession.mockResolvedValue({ user: { email: "buyer@example.invalid" } })
})

afterAll(() => {
  delete process.env.RESEND_API_KEY
  delete process.env.EMAIL_FROM
})

test("resend rejects an invalid email without looking up Stripe", async () => {
  const response = await resendReport(resendRequest("not-an-email", "203.0.113.11"))
  expect(response.status).toBe(400)
  expect(mockListCustomers).not.toHaveBeenCalled()
  expect(mockEmail).not.toHaveBeenCalled()
})

test("resend always returns the same generic success when no paid report exists", async () => {
  mockListCustomers.mockResolvedValue({ data: [] })
  mockListSessions.mockResolvedValue({ data: [], has_more: false })
  const response = await resendReport(resendRequest("nobody@example.invalid", "203.0.113.12"))
  expect(response.status).toBe(200)
  await expect(response.json()).resolves.toEqual({
    message: "If we found a paid report for that email, we just sent your download link.",
  })
  expect(mockEmail).not.toHaveBeenCalled()
})

test("resend emails download links for paid report sessions and still returns the generic message", async () => {
  const older = paidSession({ id: "cs_test_recoverOlder", created: 1766000000 })
  const newer = paidSession({ id: "cs_test_recoverNewer", created: 1766200000 })
  mockListSessions.mockResolvedValue({ data: [older, newer], has_more: false })

  const response = await resendReport(resendRequest("Buyer@Example.invalid", "203.0.113.13"))
  expect(response.status).toBe(200)
  const body = await response.json()
  expect(body).toEqual({
    message: "If we found a paid report for that email, we just sent your download link.",
  })
  expect(JSON.stringify(body)).not.toContain("cs_test_")
  expect(mockEmail).toHaveBeenCalledTimes(1)
  const payload = mockEmail.mock.calls[0][0]
  expect(payload.to).toBe("buyer@example.invalid")
  expect(payload.text.indexOf("cs_test_recoverNewer")).toBeLessThan(payload.text.indexOf("cs_test_recoverOlder"))
  expect(payload.text).toContain("/report/success?session_id=cs_test_recoverNewer")
})

test("resend ignores unpaid, subscription, and mismatched-email sessions", async () => {
  mockListSessions.mockResolvedValue({
    data: [
      paidSession({ payment_status: "unpaid" }),
      paidSession({ id: "cs_test_sub", mode: "subscription" }),
      paidSession({
        id: "cs_test_other",
        customer_details: { email: "other@example.invalid" },
        customer_email: "other@example.invalid",
      }),
    ],
    has_more: false,
  })
  mockSearchCharges.mockResolvedValue({ data: [] })

  const response = await resendReport(resendRequest("buyer@example.invalid", "203.0.113.14"))
  expect(response.status).toBe(200)
  expect(mockEmail).not.toHaveBeenCalled()
})

test("my-reports requires a signed-in session", async () => {
  mockGetServerSession.mockResolvedValue(null)
  const response = await myReports()
  expect(response.status).toBe(401)
})

test("my-reports returns paid reports for the signed-in email", async () => {
  const response = await myReports()
  expect(response.status).toBe(200)
  await expect(response.json()).resolves.toEqual({
    reports: [
      {
        sessionId: "cs_test_recoverFixture1",
        purchasedAt: new Date(1766102400 * 1000).toISOString(),
        retirementGroup: "GROUP_1 (MTRS Teacher)",
        summary: "GROUP_1 (MTRS Teacher) · retire at 60 · 30 years of service",
        downloadUrl: "/api/report/download?session_id=cs_test_recoverFixture1",
        successUrl: "/report/success?session_id=cs_test_recoverFixture1",
      },
    ],
  })
})

test("delivery fallback is idempotent and never throws to the success page", async () => {
  mockRetrieve.mockResolvedValue(paidSession())
  await deliverReportEmail("cs_test_recoverFixture1")
  expect(mockEmail).toHaveBeenCalledTimes(1)
  expect(mockUpdate).toHaveBeenCalledWith("cs_test_recoverFixture1", {
    metadata: { [REPORT_EMAIL_MARKER]: "mail_lookup" },
  })

  mockRetrieve.mockResolvedValue(
    paidSession({ metadata: { ...packReportData(report), [REPORT_EMAIL_MARKER]: "mail_lookup" } })
  )
  await expect(deliverReportEmailSafely("cs_test_recoverFixture1")).resolves.toBeUndefined()
  expect(mockEmail).toHaveBeenCalledTimes(1)
})

test("missing Resend configuration is logged without exposing secrets and stays off the success page", async () => {
  delete process.env.RESEND_API_KEY
  const errorSpy = jest.spyOn(console, "error").mockImplementation(() => {})
  mockRetrieve.mockResolvedValue(paidSession())

  await expect(deliverReportEmail("cs_test_recoverFixture1")).rejects.toThrow(/configuration/)
  await expect(deliverReportEmailSafely("cs_test_recoverFixture1")).resolves.toBeUndefined()

  const logged = errorSpy.mock.calls.flat().map(String).join(" ")
  expect(logged).toContain("RESEND_API_KEY is not configured")
  expect(logged).not.toContain("re_fake")
  errorSpy.mockRestore()
})

test("a rejected Resend message is logged without marking delivery", async () => {
  const errorSpy = jest.spyOn(console, "error").mockImplementation(() => {})
  mockEmail.mockResolvedValue({ error: { name: "validation_error", message: "Invalid from address" } })
  mockRetrieve.mockResolvedValue(paidSession())

  await expect(deliverReportEmail("cs_test_recoverFixture1")).rejects.toThrow(/not accepted/)
  expect(mockUpdate).not.toHaveBeenCalled()
  expect(errorSpy.mock.calls.flat().map(String).join(" ")).toContain("Resend rejected the message")
  errorSpy.mockRestore()
})
