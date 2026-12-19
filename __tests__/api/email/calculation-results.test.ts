/** @jest-environment node */

jest.mock("next/server", () => {
  class NextRequest {
    url: string
    method: string
    private body: unknown

    constructor(input: string, init?: { method?: string; body?: string }) {
      this.url = input
      this.method = init?.method || "GET"
      this.body = init?.body
    }

    async json() {
      if (typeof this.body !== "string") return this.body
      return JSON.parse(this.body)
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

const sendTemplateEmail = jest.fn()

jest.mock("@/lib/email/email-service", () => ({
  emailService: { sendTemplateEmail: (...args: unknown[]) => sendTemplateEmail(...args) },
}))

jest.mock("@/lib/prisma", () => ({
  prisma: {
    newsletterSubscriber: {
      findUnique: jest.fn().mockResolvedValue(null),
      create: jest.fn().mockResolvedValue({}),
      update: jest.fn(),
    },
  },
}))

import { NextRequest } from "next/server"
import { POST } from "@/app/api/email/calculation-results/route"

function request(body: unknown) {
  return new NextRequest("http://localhost/api/email/calculation-results", {
    method: "POST",
    body: JSON.stringify(body),
  })
}

describe("calculation-results email route", () => {
  beforeEach(() => {
    sendTemplateEmail.mockReset()
    sendTemplateEmail.mockResolvedValue({ success: true })
  })

  it("keeps the state calculator URL for Group 1 results", async () => {
    const response = await POST(
      request({
        email: "pat@example.com",
        results: { annualPension: 48000, monthlyPension: 4000, group: "GROUP_1" },
      }),
    )

    expect(response.status).toBe(200)
    expect(sendTemplateEmail).toHaveBeenCalledWith(
      "calculation-results",
      "pat@example.com",
      expect.objectContaining({
        calculatorUrl: "https://www.masspension.com/calculator",
        isTeacherCalculation: false,
      }),
    )
  })

  it("points MTRS teacher results at /teachers", async () => {
    const response = await POST(
      request({
        email: "teacher@example.com",
        source: "teachers",
        results: { annualPension: 39533, monthlyPension: 3294, group: "MTRS (Teacher)" },
      }),
    )

    expect(response.status).toBe(200)
    expect(sendTemplateEmail).toHaveBeenCalledWith(
      "calculation-results",
      "teacher@example.com",
      expect.objectContaining({
        calculatorUrl: "https://www.masspension.com/teachers",
        isTeacherCalculation: true,
      }),
    )
  })
})
