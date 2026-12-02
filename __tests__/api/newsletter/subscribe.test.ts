/**
 * @jest-environment node
 */

import { NextRequest } from "next/server"
import { POST } from "@/app/api/newsletter/subscribe/route"

const mockFindUnique = jest.fn()
const mockCreate = jest.fn()
const mockUpdate = jest.fn()
const mockSend = jest.fn()

jest.mock("@/lib/prisma", () => ({
  prisma: {
    newsletterSubscriber: {
      findUnique: (...args: unknown[]) => mockFindUnique(...args),
      create: (...args: unknown[]) => mockCreate(...args),
      update: (...args: unknown[]) => mockUpdate(...args),
    },
  },
}))

jest.mock("resend", () => ({
  Resend: jest.fn().mockImplementation(() => ({
    emails: {
      send: (...args: unknown[]) => mockSend(...args),
    },
  })),
}))

function request(body: unknown) {
  return new NextRequest("https://www.masspension.com/api/newsletter/subscribe", {
    method: "POST",
    body: JSON.stringify(body),
    headers: { "Content-Type": "application/json" },
  })
}

describe("POST /api/newsletter/subscribe", () => {
  const originalEnv = { ...process.env }

  beforeEach(() => {
    jest.clearAllMocks()
    process.env = { ...originalEnv }
    delete process.env.EMAIL_SEND_IN_NON_PRODUCTION
    delete process.env.VERCEL_ENV
    process.env.NODE_ENV = "test"
    process.env.RESEND_API_KEY = "test-key"
    mockFindUnique.mockResolvedValue(null)
    mockCreate.mockResolvedValue({ id: "sub_1" })
    mockUpdate.mockResolvedValue({ id: "sub_1" })
    mockSend.mockResolvedValue({ data: { id: "email_1" } })
  })

  afterAll(() => {
    process.env = originalEnv
  })

  it("stores source, group, and year and does not email from preview or test", async () => {
    process.env.VERCEL_ENV = "preview"
    process.env.NODE_ENV = "production"

    const response = await POST(
      request({
        email: "pat@example.com",
        checklist: true,
        source: "blog",
        group: "4",
        retirementYear: 2030,
      })
    )
    const body = await response.json()

    expect(response.status).toBe(200)
    expect(body.emailSent).toBe(false)
    expect(body.emailStatus).toBe("skipped")
    expect(mockSend).not.toHaveBeenCalled()
    expect(mockCreate).toHaveBeenCalledWith({
      data: expect.objectContaining({
        email: "pat@example.com",
        source: "blog",
        isActive: true,
        preferences: expect.arrayContaining([
          "checklist",
          "cola-alerts",
          "group:4",
          "retire-year:2030",
          "src:blog",
        ]),
      }),
    })
  })

  it("sends the existing welcome email only when non-production sending is configured", async () => {
    process.env.NODE_ENV = "test"
    process.env.EMAIL_SEND_IN_NON_PRODUCTION = "true"

    const response = await POST(
      request({ email: "pat@example.com", checklist: true, source: "retirement-checklist" })
    )
    const body = await response.json()

    expect(body.emailSent).toBe(true)
    expect(mockSend).toHaveBeenCalledWith(
      expect.objectContaining({
        to: "pat@example.com",
        subject: expect.stringMatching(/checklist/i),
        html: expect.stringContaining("retirement-checklist?view=checklist"),
      })
    )
  })

  it("updates an existing subscriber without replacing their original source", async () => {
    mockFindUnique.mockResolvedValue({
      email: "pat@example.com",
      source: "calculator-results",
      preferences: ["nurture", "cola-alerts"],
      isActive: false,
    })

    const response = await POST(
      request({
        email: "pat@example.com",
        checklist: true,
        source: "teachers",
        group: "teacher",
        retirementYear: 2028,
      })
    )

    expect(response.status).toBe(200)
    expect(mockCreate).not.toHaveBeenCalled()
    expect(mockUpdate).toHaveBeenCalledWith({
      where: { email: "pat@example.com" },
      data: expect.objectContaining({
        isActive: true,
        unsubscribedAt: null,
        source: "calculator-results",
        preferences: {
          set: expect.arrayContaining(["nurture", "cola-alerts", "checklist", "group:teacher", "retire-year:2028", "src:teachers"]),
        },
      }),
    })
  })

  it("does not resend when the checklist tag is already stored", async () => {
    process.env.EMAIL_SEND_IN_NON_PRODUCTION = "true"
    mockFindUnique.mockResolvedValue({
      email: "pat@example.com",
      source: "blog",
      preferences: ["checklist", "cola-alerts"],
      isActive: true,
    })

    const response = await POST(
      request({ email: "pat@example.com", checklist: true, source: "blog" })
    )
    const body = await response.json()

    expect(body.emailStatus).toBe("already-subscribed")
    expect(mockSend).not.toHaveBeenCalled()
  })

  it("leaves the homepage newsletter path unchanged for an existing address", async () => {
    mockFindUnique.mockResolvedValue({
      email: "pat@example.com",
      source: "website",
      preferences: [],
      isActive: true,
    })

    const response = await POST(request({ email: "pat@example.com" }))
    const body = await response.json()

    expect(response.status).toBe(200)
    expect(body.message).toMatch(/already subscribed/i)
    expect(mockUpdate).not.toHaveBeenCalled()
    expect(mockSend).not.toHaveBeenCalled()
  })

  it("rejects an invalid checklist group", async () => {
    const response = await POST(
      request({ email: "pat@example.com", checklist: true, source: "blog", group: "9" })
    )
    expect(response.status).toBe(400)
    expect(mockCreate).not.toHaveBeenCalled()
  })
})
