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
import { prisma } from "@/lib/prisma"
import { POST } from "@/app/api/email/calculation-results/route"

const findUnique = prisma.newsletterSubscriber.findUnique as jest.Mock
const createSubscriber = prisma.newsletterSubscriber.create as jest.Mock
const updateSubscriber = prisma.newsletterSubscriber.update as jest.Mock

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
    findUnique.mockReset()
    createSubscriber.mockReset()
    updateSubscriber.mockReset()
    findUnique.mockResolvedValue(null)
    createSubscriber.mockResolvedValue({})
    updateSubscriber.mockResolvedValue({})
  })

  it("rejects an invalid email address", async () => {
    const response = await POST(request({ email: "not-an-email" }))
    expect(response.status).toBe(400)
    expect(await response.json()).toEqual({ error: "A valid email address is required." })
    expect(createSubscriber).not.toHaveBeenCalled()
    expect(sendTemplateEmail).not.toHaveBeenCalled()
  })

  it("keeps the previous email accept and reject behavior", async () => {
    const accepted = ["pat@example.com", "a@b.c", "a@.b.c", "a@b.c."]
    const rejected = ["a@b", "a@b.", "a@.b", "a@@b.c", `${"a".repeat(250)}@example.com`]

    for (const email of accepted) {
      const response = await POST(request({ email, results: { annualPension: 48000, monthlyPension: 4000, group: "GROUP_1" } }))
      expect(response.status).toBe(200)
    }

    for (const email of rejected) {
      sendTemplateEmail.mockClear()
      createSubscriber.mockClear()
      const response = await POST(request({ email }))
      expect(response.status).toBe(400)
      expect(await response.json()).toEqual({ error: "A valid email address is required." })
      expect(createSubscriber).not.toHaveBeenCalled()
      expect(sendTemplateEmail).not.toHaveBeenCalled()
    }
  })

  it("stores calculator_results and enrolls a new subscriber in nurture", async () => {
    const response = await POST(
      request({
        email: "Pat@Example.com",
        source: "calculator_results",
        results: { annualPension: 48000, monthlyPension: 4000, group: "GROUP_1", retirementAge: 62 },
      }),
    )

    expect(response.status).toBe(200)
    expect(createSubscriber).toHaveBeenCalledWith({
      data: expect.objectContaining({
        email: "pat@example.com",
        source: "calculator_results",
        preferences: expect.arrayContaining(["calculator_results", "nurture", "est_monthly:4000"]),
      }),
    })
  })

  it("updates a duplicate email instead of creating a second subscriber", async () => {
    findUnique.mockResolvedValue({
      email: "pat@example.com",
      isActive: true,
      source: "newsletter",
      preferences: ["nurture"],
    })

    const response = await POST(
      request({
        email: "pat@example.com",
        source: "teachers_results",
        results: { annualPension: 39533, monthlyPension: 3294, group: "MTRS (Teacher)" },
      }),
    )

    expect(response.status).toBe(200)
    expect(createSubscriber).not.toHaveBeenCalled()
    expect(updateSubscriber).toHaveBeenCalledWith({
      where: { email: "pat@example.com" },
      data: expect.objectContaining({
        isActive: true,
        preferences: expect.objectContaining({
          set: expect.arrayContaining(["teachers_results", "est_monthly:3294"]),
        }),
      }),
    })
    expect(sendTemplateEmail).toHaveBeenCalled()
  })

  it("returns 502 when delivery fails after the lead is saved", async () => {
    sendTemplateEmail.mockResolvedValue({ success: false, error: "smtp down" })
    const response = await POST(
      request({
        email: "pat@example.com",
        results: { annualPension: 48000, monthlyPension: 4000, group: "GROUP_1" },
      }),
    )
    expect(response.status).toBe(502)
    expect(createSubscriber).toHaveBeenCalled()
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
        source: "teachers_results",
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
