/** @jest-environment node */

jest.mock("next/server", () => {
  class NextRequest {
    url: string
    method: string
    headers: { get(name: string): string | null }

    constructor(input: string, init?: { method?: string; headers?: Record<string, string> }) {
      this.url = input
      this.method = init?.method || "GET"
      const headerMap = new Map(
        Object.entries(init?.headers || {}).map(([key, value]) => [key.toLowerCase(), value])
      )
      this.headers = { get: (name: string) => headerMap.get(name.toLowerCase()) ?? null }
    }
  }

  const NextResponse = {
    json(body: unknown, init?: { status?: number }) {
      const status = init?.status ?? 200
      return {
        status,
        async json() {
          return body
        },
      }
    },
  }

  return { NextRequest, NextResponse }
})

jest.mock("@/lib/email/email-service", () => ({
  emailService: {
    isConfigured: jest.fn(() => true),
    sendEmail: jest.fn(),
  },
}))

jest.mock("@/lib/prisma", () => ({
  prisma: {
    newsletterSubscriber: {
      findMany: jest.fn(),
      update: jest.fn(),
    },
  },
}))

import { NextRequest } from "next/server"
import { GET } from "@/app/api/cron/nurture-drip/route"
import { emailService } from "@/lib/email/email-service"
import { prisma } from "@/lib/prisma"

const sendEmail = emailService.sendEmail as jest.Mock
const subscribers = prisma.newsletterSubscriber

function cronRequest() {
  return new NextRequest("http://localhost:3000/api/cron/nurture-drip", {
    headers: { authorization: "Bearer test-cron-secret" },
  }) as unknown as Parameters<typeof GET>[0]
}

describe("GET /api/cron/nurture-drip", () => {
  const originalSecret = process.env.CRON_SECRET

  beforeEach(() => {
    jest.clearAllMocks()
    process.env.CRON_SECRET = "test-cron-secret"
    sendEmail.mockResolvedValue({ success: true })
    ;(subscribers.update as jest.Mock).mockResolvedValue({})
  })

  afterAll(() => {
    process.env.CRON_SECRET = originalSecret
  })

  it("enrolls a confirmed checklist subscriber and does not send on day 0", async () => {
    ;(subscribers.findMany as jest.Mock).mockResolvedValue([
      {
        email: "checklist@example.com",
        isActive: true,
        unsubscribedAt: null,
        subscribedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        preferences: ["cola-alerts", "checklist"],
      },
    ])

    const response = await GET(cronRequest())
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.sent).toBe(0)
    expect(sendEmail).not.toHaveBeenCalled()
    expect(subscribers.update).toHaveBeenCalledWith({
      where: { email: "checklist@example.com" },
      data: {
        preferences: { set: ["cola-alerts", "checklist", "nurture"] },
        subscribedAt: expect.any(Date),
      },
    })
  })

  it("does not send to unconfirmed or unsubscribed rows even if they are returned", async () => {
    ;(subscribers.findMany as jest.Mock).mockResolvedValue([
      {
        email: "pending@example.com",
        isActive: false,
        unsubscribedAt: null,
        subscribedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        preferences: ["confirm:abc"],
      },
      {
        email: "gone@example.com",
        isActive: true,
        unsubscribedAt: new Date(),
        subscribedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        preferences: ["cola-alerts", "checklist", "nurture"],
      },
    ])

    const response = await GET(cronRequest())
    expect((await response.json()).sent).toBe(0)
    expect(sendEmail).not.toHaveBeenCalled()
    expect(subscribers.update).not.toHaveBeenCalled()
  })

  it("does not restart or duplicate emails for a calculator lead already in the drip", async () => {
    ;(subscribers.findMany as jest.Mock).mockResolvedValue([
      {
        email: "calc@example.com",
        isActive: true,
        unsubscribedAt: null,
        subscribedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        preferences: [
          "calculator-results",
          "nurture",
          "nurture-1",
          "cola-alerts",
          "checklist",
          "est_annual:48000",
          "est_monthly:4000",
        ],
      },
    ])

    const response = await GET(cronRequest())
    expect((await response.json()).sent).toBe(0)
    expect(sendEmail).not.toHaveBeenCalled()
    expect(subscribers.update).not.toHaveBeenCalled()
  })

  it("sends the next due email once and tags it so a later run cannot resend", async () => {
    ;(subscribers.findMany as jest.Mock).mockResolvedValue([
      {
        email: "calc@example.com",
        isActive: true,
        unsubscribedAt: null,
        subscribedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        preferences: ["calculator-results", "nurture", "est_annual:48000", "est_monthly:4000"],
      },
    ])

    const response = await GET(cronRequest())
    expect((await response.json()).sent).toBe(1)
    expect(sendEmail).toHaveBeenCalledTimes(1)
    expect(sendEmail.mock.calls[0][0].html).toContain("$48,000")
    expect(sendEmail.mock.calls[0][0].html).not.toMatch(/\{\{[^}]+\}\}/)
    const update = (subscribers.update as jest.Mock).mock.calls[0][0]
    expect(update.data.preferences.set).toEqual(
      expect.arrayContaining(["nurture", "nurture-1", "calculator-results"])
    )
  })

  it("renders checklist drip mail without calculator figures or broken placeholders", async () => {
    ;(subscribers.findMany as jest.Mock).mockResolvedValue([
      {
        email: "checklist@example.com",
        isActive: true,
        unsubscribedAt: null,
        subscribedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        preferences: ["cola-alerts", "checklist", "nurture"],
      },
    ])

    const response = await GET(cronRequest())
    expect((await response.json()).sent).toBe(1)
    const html = sendEmail.mock.calls[0][0].html as string
    expect(html).toContain("/calculator")
    expect(html).toContain("/teachers")
    expect(html).toContain("$39")
    expect(html).toContain("Complete Retirement Report")
    expect(html).not.toMatch(/\{\{[^}]+\}\}/)
    expect(html).not.toMatch(/\bundefined\b/)
    expect(html).not.toMatch(/\bNaN\b/)
  })
})
