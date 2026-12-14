/**
 * The lifetime comparison is paid-report only.
 * POST /api/pdf/generate (free preview and subscription export) must force it off.
 * GET /api/report/download (paid Checkout session) must turn it on.
 */

import { packReportData } from "@/lib/stripe/report-metadata"

jest.mock("next/server", () => {
  class NextRequest {
    url: string
    method: string
    nextUrl: URL
    private bodyText: unknown

    constructor(input: string, init?: { method?: string; body?: unknown }) {
      this.url = input
      this.method = init?.method || "GET"
      this.nextUrl = new URL(input)
      this.bodyText = init?.body
    }

    async json() {
      return typeof this.bodyText === "string" ? JSON.parse(this.bodyText) : this.bodyText
    }
  }

  class NextResponse {
    status: number
    constructor(_body?: unknown, init?: { status?: number }) {
      this.status = init?.status ?? 200
    }
    static json(_body: unknown, init?: { status?: number }) {
      return { status: init?.status ?? 200 }
    }
  }

  return { NextRequest, NextResponse }
})

import { NextRequest } from "next/server"

const mockGeneratePdf = jest.fn()
const mockGetSession = jest.fn()
const mockGetSubscription = jest.fn()
const mockCanAccess = jest.fn()
const mockRetrieveSession = jest.fn()

jest.mock("next-auth", () => ({
  getServerSession: (...args: unknown[]) => mockGetSession(...args),
}))

jest.mock("@/lib/auth/auth-config", () => ({
  authOptions: {},
}))

jest.mock("@/lib/subscription-utils", () => ({
  getUserSubscriptionInfo: (...args: unknown[]) => mockGetSubscription(...args),
}))

jest.mock("@/lib/stripe/config", () => ({
  stripe: {
    checkout: {
      sessions: {
        retrieve: (...args: unknown[]) => mockRetrieveSession(...args),
      },
    },
  },
  canAccessFeature: (...args: unknown[]) => mockCanAccess(...args),
  isUserPremium: () => true,
}))

jest.mock("@/lib/pdf/puppeteer-pdf-generator", () => ({
  generatePensionCalculationPDF: (...args: unknown[]) => mockGeneratePdf(...args),
}))

import { POST as generatePdf } from "@/app/api/pdf/generate/route"
import { GET as downloadReport } from "@/app/api/report/download/route"

const pensionData = {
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
  options: {
    A: { annual: 60000, monthly: 5000, description: "Option A" },
    B: { annual: 59400, monthly: 4950, description: "Option B", reduction: 0.01 },
    C: {
      annual: 53400,
      monthly: 4450,
      description: "Option C",
      reduction: 0.11,
      survivorAnnual: 35600,
      survivorMonthly: 2967,
    },
  },
  calculationDate: "2026-01-15",
}

describe("paid lifetime insight gate", () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockGeneratePdf.mockResolvedValue(Buffer.from("%PDF-1.4"))
    mockGetSession.mockResolvedValue({
      user: { email: "member@example.com", name: "Member" },
    })
    mockGetSubscription.mockResolvedValue({
      isPremium: true,
      userType: "oauth_premium",
    })
    mockCanAccess.mockReturnValue({ hasAccess: true })
  })

  it("forces the lifetime comparison off for subscription PDF export even if the body asks for it", async () => {
    const request = new NextRequest("http://localhost/api/pdf/generate", {
      method: "POST",
      body: JSON.stringify({
        reportType: "pension",
        data: pensionData,
        options: { includeLifetimeInsight: true, includeCharts: false },
      }),
    })

    const response = await generatePdf(request)

    expect(response.status).toBe(200)
    expect(mockGeneratePdf).toHaveBeenCalledTimes(1)
    const options = mockGeneratePdf.mock.calls[0][1]
    expect(options.includeLifetimeInsight).toBe(false)
    expect(options.includeCharts).toBe(false)
  })

  it("turns the lifetime comparison on for a paid report download", async () => {
    mockRetrieveSession.mockResolvedValue({
      id: "cs_test_paid",
      mode: "payment",
      status: "complete",
      payment_status: "paid",
      metadata: packReportData(pensionData),
    })

    const request = new NextRequest(
      "http://localhost/api/report/download?session_id=cs_test_paid"
    )
    const response = await downloadReport(request)

    expect(response.status).toBe(200)
    expect(mockRetrieveSession).toHaveBeenCalledWith("cs_test_paid")
    expect(mockGeneratePdf).toHaveBeenCalledTimes(1)
    expect(mockGeneratePdf.mock.calls[0][1].includeLifetimeInsight).toBe(true)
  })
})
