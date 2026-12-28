/** @jest-environment node */

import { NextRequest } from "next/server"
import { calculateMTRSPension } from "@/lib/mtrs-calculations"
import { buildMTRSReportOptions } from "@/lib/pension/mtrs-report-options"
import { buildReportOptions } from "@/lib/pension/report-options"

const mockCreateCheckout = jest.fn()

jest.mock("@/lib/stripe/config", () => {
  const original = jest.requireActual("@/lib/stripe/config")
  return {
    ...original,
    ONE_TIME_PRODUCTS: {
      ...original.ONE_TIME_PRODUCTS,
      report: { ...original.ONE_TIME_PRODUCTS.report, priceId: "price_report_fixture" },
    },
  }
})
jest.mock("@/lib/stripe/service", () => ({
  StripeService: {
    createReportCheckoutSession: (...args: unknown[]) => mockCreateCheckout(...args),
  },
}))

import { POST } from "@/app/api/report/checkout/route"

function teacherReport(overrides: Record<string, unknown> = {}) {
  const result = calculateMTRSPension({
    age: 65,
    yearsOfService: 20,
    averageSalary: 80000,
    serviceEntry: "before_2012",
    retirementPlus: false,
    option: "A",
  })
  const options = buildMTRSReportOptions({
    baseAnnualPension: result.baseAnnualPension,
    retirementAge: 65,
    optionCMemberAge: 65,
    beneficiaryAge: 50,
  })
  if (!options) throw new Error("fixture Option C ages must resolve")
  return {
    currentAge: 65,
    plannedRetirementAge: 65,
    retirementGroup: "GROUP_1 (MTRS Teacher)",
    serviceEntry: "before_2012",
    averageSalary: 80000,
    yearsOfService: 20,
    projectedYearsAtRetirement: 20,
    basePension: result.baseAnnualPension,
    benefitFactor: result.baseFactor,
    totalBenefitPercentage: Number((result.totalPercentage * 100).toFixed(2)),
    cappedAt80Percent: result.cappedAt80,
    optionCMemberAge: 65,
    options,
    calculationDate: "2026-12-01T12:00:00.000Z",
    ...overrides,
  }
}

function post(reportData: unknown) {
  return POST(new NextRequest("https://example.invalid/api/report/checkout", {
    method: "POST",
    body: JSON.stringify({ reportData }),
  }))
}

beforeEach(() => {
  jest.resetAllMocks()
  mockCreateCheckout.mockResolvedValue("https://checkout.example.invalid/report")
})

test("teacher report checkout starts when MTRS Option C figures match the free calculator", async () => {
  const reportData = teacherReport()
  expect(reportData.options.C.annual).toBeCloseTo(32964, 2)
  expect(reportData.options.C.survivorAnnual).toBeCloseTo(21976, 2)

  const response = await post(reportData)
  expect(response.status).toBe(200)
  await expect(response.json()).resolves.toEqual({ checkoutUrl: "https://checkout.example.invalid/report" })
  expect(mockCreateCheckout).toHaveBeenCalledTimes(1)
  expect(mockCreateCheckout.mock.calls[0][0]).toEqual(expect.objectContaining({
    cancelUrl: expect.stringContaining("/teachers?report=canceled"),
    successUrl: expect.stringContaining("/report/success?session_id={CHECKOUT_SESSION_ID}"),
  }))
})

test("teacher report checkout rejects the old Group 1 Option C table", async () => {
  const reportData = teacherReport()
  const stale = buildReportOptions({
    baseAnnualPension: reportData.basePension,
    retirementAge: 65,
    retirementGroup: "GROUP_1 (MTRS Teacher)",
    beneficiaryAge: 50,
  })
  expect(stale.C.annual).not.toBeCloseTo(32964, 0)

  const response = await post({ ...reportData, options: stale })
  expect(response.status).toBe(400)
  expect(mockCreateCheckout).not.toHaveBeenCalled()
})

test("teacher report checkout still requires calculation data", async () => {
  const response = await post({ retirementGroup: "GROUP_1 (MTRS Teacher)" })
  expect(response.status).toBe(400)
  expect(mockCreateCheckout).not.toHaveBeenCalled()
})

test("state employee reports can still start checkout", async () => {
  const options = buildReportOptions({
    baseAnnualPension: 60000,
    retirementAge: 65,
    retirementGroup: "GROUP_1",
    beneficiaryAge: 65,
  })
  const response = await post({
    currentAge: 65,
    plannedRetirementAge: 65,
    retirementGroup: "GROUP_1",
    serviceEntry: "before_2012",
    averageSalary: 80000,
    yearsOfService: 30,
    projectedYearsAtRetirement: 30,
    basePension: 60000,
    benefitFactor: 0.025,
    totalBenefitPercentage: 75,
    cappedAt80Percent: false,
    options,
    calculationDate: "2026-12-01T12:00:00.000Z",
  })
  expect(response.status).toBe(200)
  expect(mockCreateCheckout).toHaveBeenCalledTimes(1)
  expect(mockCreateCheckout.mock.calls[0][0]).toEqual(expect.objectContaining({
    cancelUrl: expect.stringContaining("/pricing?report=canceled"),
  }))
})

test.each(["GROUP_3", "Group 3 - State Police", "3", "State Police"])("Group 3 report %s is blocked before Stripe", async (group) => {
  const response = await post(teacherReport({ retirementGroup: group }))
  expect(response.status).toBe(400)
  expect((await response.json()).error).toMatch(/separate retirement rules/)
  expect(mockCreateCheckout).not.toHaveBeenCalled()
})
