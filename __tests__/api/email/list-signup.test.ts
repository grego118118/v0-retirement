/**
 * Checklist + COLA list signup.
 * These tests lock the rule that an address already in newsletter_subscribers
 * is never emailed, and that a send always targets the single submitted address.
 */

jest.mock("next/server", () => {
  class NextRequest {
    url: string
    method: string
    headers: { get(name: string): string | null }
    nextUrl: { searchParams: URLSearchParams }
    private body: unknown

    constructor(input: string, init?: { method?: string; body?: string; headers?: Record<string, string> }) {
      this.url = input
      this.method = init?.method || "GET"
      this.body = init?.body
      const headerMap = new Map(
        Object.entries(init?.headers || {}).map(([key, value]) => [key.toLowerCase(), value])
      )
      this.headers = { get: (name: string) => headerMap.get(name.toLowerCase()) ?? null }
      this.nextUrl = { searchParams: new URL(input).searchParams }
    }

    async json() {
      if (typeof this.body !== "string") return this.body
      return JSON.parse(this.body)
    }
  }

  class NextResponse {
    status: number
    private payload: unknown

    constructor(payload?: unknown, init?: { status?: number; headers?: Record<string, string> }) {
      this.payload = payload
      this.status = init?.status ?? 200
    }

    static json(payload: unknown, init?: { status?: number }) {
      return new NextResponse(payload, init)
    }

    async json() {
      return this.payload
    }

    async text() {
      return typeof this.payload === "string" ? this.payload : JSON.stringify(this.payload)
    }
  }

  return { NextRequest, NextResponse }
})

jest.mock("@/lib/email/email-service", () => ({
  emailService: { sendEmail: jest.fn() },
}))

jest.mock("@/lib/email/resend-audience", () => ({
  addContactToResendAudience: jest.fn().mockResolvedValue(undefined),
  removeContactFromResendAudience: jest.fn().mockResolvedValue(undefined),
}))

jest.mock("@/lib/prisma", () => ({
  prisma: {
    newsletterSubscriber: {
      findUnique: jest.fn(),
      findMany: jest.fn(() => {
        throw new Error("list signup must not query the contact list")
      }),
      create: jest.fn(),
      update: jest.fn(),
    },
  },
}))

import { NextRequest } from "next/server"
import { POST } from "@/app/api/email/list-signup/route"
import { GET as confirmGET } from "@/app/api/email/list-signup/confirm/route"
import { emailService } from "@/lib/email/email-service"
import { prisma } from "@/lib/prisma"
import { addContactToResendAudience } from "@/lib/email/resend-audience"

const sendEmail = emailService.sendEmail as jest.Mock
const subscribers = prisma.newsletterSubscriber

let ipCounter = 0

function post(body: unknown, ip?: string) {
  ipCounter += 1
  return new NextRequest("http://localhost:3000/api/email/list-signup", {
    method: "POST",
    body: JSON.stringify(body),
    headers: { "x-forwarded-for": ip || `198.51.100.${ipCounter}` },
  }) as unknown as Parameters<typeof POST>[0]
}

describe("POST /api/email/list-signup", () => {
  beforeEach(() => {
    jest.clearAllMocks()
    sendEmail.mockResolvedValue({ success: true, provider: "resend", timestamp: new Date() })
    ;(subscribers.create as jest.Mock).mockResolvedValue({})
    ;(subscribers.update as jest.Mock).mockResolvedValue({})
  })

  it("rejects a signup without explicit consent and does not write or send", async () => {
    const response = await POST(post({ email: "ada@example.com", consent: false, source: "blog_post" }))
    expect(response.status).toBe(400)
    expect(subscribers.findUnique).not.toHaveBeenCalled()
    expect(sendEmail).not.toHaveBeenCalled()
  })

  it("stores a new address as unconfirmed and emails only that address", async () => {
    ;(subscribers.findUnique as jest.Mock).mockResolvedValue(null)

    const response = await POST(
      post({ email: "  Ada@Example.com ", consent: true, source: "teachers" })
    )
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.status).toBe("confirmation_sent")
    expect(subscribers.create).toHaveBeenCalledWith({
      data: expect.objectContaining({
        email: "ada@example.com",
        isActive: false,
        source: "teachers",
      }),
    })
    const createdPrefs = (subscribers.create as jest.Mock).mock.calls[0][0].data.preferences as string[]
    expect(createdPrefs.some((pref) => pref.startsWith("confirm:"))).toBe(true)
    expect(createdPrefs).not.toContain("cola-alerts")
    expect(createdPrefs).not.toContain("nurture")

    expect(sendEmail).toHaveBeenCalledTimes(1)
    const message = sendEmail.mock.calls[0][0]
    expect(message.to).toBe("ada@example.com")
    expect(Array.isArray(message.to)).toBe(false)
    expect(message.html).toContain("Unsubscribe")
    expect(message.text).toContain("Unsubscribe:")
    expect(subscribers.findMany).not.toHaveBeenCalled()
  })

  it("does not email an existing contact, and records consent on that row only", async () => {
    ;(subscribers.findUnique as jest.Mock).mockResolvedValue({
      email: "ada@example.com",
      isActive: true,
      unsubscribedAt: null,
      preferences: ["nurture", "calculator-results"],
      source: "calculator-results",
    })

    const response = await POST(post({ email: "ada@example.com", consent: true, source: "cola_guide" }))
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.status).toBe("saved")
    expect(sendEmail).not.toHaveBeenCalled()
    expect(subscribers.create).not.toHaveBeenCalled()
    expect(subscribers.findMany).not.toHaveBeenCalled()

    const update = (subscribers.update as jest.Mock).mock.calls[0][0]
    expect(update.where).toEqual({ email: "ada@example.com" })
    expect(update.data.isActive).toBe(true)
    expect(update.data.preferences.set).toEqual(
      expect.arrayContaining(["nurture", "calculator-results", "cola-alerts", "checklist"])
    )
    expect(update.data.preferences.set.filter((pref: string) => pref === "nurture")).toHaveLength(1)
    expect(update.data.subscribedAt).toBeUndefined()
    expect(addContactToResendAudience).toHaveBeenCalledWith("ada@example.com")
  })

  it("enrolls an already-active contact who confirms checklist interest and is not yet in the drip", async () => {
    ;(subscribers.findUnique as jest.Mock).mockResolvedValue({
      email: "pat@example.com",
      isActive: true,
      unsubscribedAt: null,
      preferences: ["website"],
      source: "website",
    })

    const response = await POST(post({ email: "pat@example.com", consent: true, source: "checklist" }))
    expect((await response.json()).status).toBe("saved")
    const update = (subscribers.update as jest.Mock).mock.calls[0][0]
    expect(update.data.preferences.set).toEqual(
      expect.arrayContaining(["website", "cola-alerts", "checklist", "nurture"])
    )
    expect(update.data.subscribedAt).toBeInstanceOf(Date)
    expect(sendEmail).not.toHaveBeenCalled()
  })

  it("does not email or rewrite someone who is already on this list", async () => {
    ;(subscribers.findUnique as jest.Mock).mockResolvedValue({
      email: "ada@example.com",
      isActive: true,
      preferences: ["cola-alerts", "checklist"],
    })

    const response = await POST(post({ email: "ada@example.com", consent: true, source: "checklist" }))
    const data = await response.json()

    expect(data.status).toBe("already_subscribed")
    expect(sendEmail).not.toHaveBeenCalled()
    expect(subscribers.update).not.toHaveBeenCalled()
  })

  it("may resend confirmation to an unconfirmed signup from this flow", async () => {
    ;(subscribers.findUnique as jest.Mock).mockResolvedValue({
      email: "new@example.com",
      isActive: false,
      unsubscribedAt: null,
      preferences: ["confirm:old-token"],
      source: "blog_post",
    })

    const response = await POST(post({ email: "new@example.com", consent: true, source: "blog_post" }))
    expect((await response.json()).status).toBe("confirmation_sent")
    expect(subscribers.create).not.toHaveBeenCalled()
    expect(sendEmail).toHaveBeenCalledTimes(1)
    expect(sendEmail.mock.calls[0][0].to).toBe("new@example.com")
  })

  it("returns 502 when the confirmation email fails and still does not email anyone else", async () => {
    ;(subscribers.findUnique as jest.Mock).mockResolvedValue(null)
    sendEmail.mockResolvedValue({ success: false, error: "down", provider: "resend", timestamp: new Date() })

    const response = await POST(post({ email: "ada@example.com", consent: true, source: "checklist" }))
    expect(response.status).toBe(502)
    expect(sendEmail).toHaveBeenCalledTimes(1)
    expect(subscribers.findMany).not.toHaveBeenCalled()
  })

  it("rate limits repeated attempts from one address", async () => {
    const ip = "203.0.113.50"
    for (let i = 0; i < 5; i++) {
      const response = await POST(post({ email: "nope", consent: true }, ip))
      expect(response.status).toBe(400)
    }
    const blocked = await POST(post({ email: "ada@example.com", consent: true }, ip))
    expect(blocked.status).toBe(429)
    expect(sendEmail).not.toHaveBeenCalled()
  })
})

describe("GET /api/email/list-signup/confirm", () => {
  beforeEach(() => {
    jest.clearAllMocks()
    sendEmail.mockResolvedValue({ success: true, provider: "resend", timestamp: new Date() })
    ;(subscribers.update as jest.Mock).mockResolvedValue({})
  })

  it("confirms one address and emails the checklist only to that address", async () => {
    ;(subscribers.findUnique as jest.Mock).mockResolvedValue({
      email: "ada@example.com",
      isActive: false,
      unsubscribedAt: null,
      preferences: ["confirm:good-token"],
    })

    const request = new NextRequest(
      "http://localhost:3000/api/email/list-signup/confirm?email=ada%40example.com&token=good-token"
    )
    const response = await confirmGET(request as unknown as Parameters<typeof confirmGET>[0])
    const html = await response.text()

    expect(response.status).toBe(200)
    expect(html).toContain("You're confirmed")

    const update = (subscribers.update as jest.Mock).mock.calls[0][0]
    expect(update.where).toEqual({ email: "ada@example.com" })
    expect(update.data.isActive).toBe(true)
    expect(update.data.preferences.set).toEqual(["cola-alerts", "checklist", "nurture"])
    expect(update.data.subscribedAt).toBeInstanceOf(Date)

    expect(sendEmail).toHaveBeenCalledTimes(1)
    const message = sendEmail.mock.calls[0][0]
    expect(message.to).toBe("ada@example.com")
    expect(message.subject).toMatch(/checklist/i)
    expect(message.html).toContain("Unsubscribe")
    expect(message.html).toContain("$390")
    expect(subscribers.findMany).not.toHaveBeenCalled()
    expect(addContactToResendAudience).toHaveBeenCalledWith("ada@example.com")
  })

  it("does not confirm or email when the token does not match", async () => {
    ;(subscribers.findUnique as jest.Mock).mockResolvedValue({
      email: "ada@example.com",
      isActive: false,
      unsubscribedAt: null,
      preferences: ["confirm:good-token"],
    })

    const request = new NextRequest(
      "http://localhost:3000/api/email/list-signup/confirm?email=ada%40example.com&token=wrong-token"
    )
    const response = await confirmGET(request as unknown as Parameters<typeof confirmGET>[0])
    expect(response.status).toBe(400)
    expect(subscribers.update).not.toHaveBeenCalled()
    expect(sendEmail).not.toHaveBeenCalled()
  })

  it("does not enroll an unconfirmed signup in the nurture drip", async () => {
    ;(subscribers.findUnique as jest.Mock).mockResolvedValue(null)

    await POST(post({ email: "new@example.com", consent: true, source: "checklist" }))
    const createdPrefs = (subscribers.create as jest.Mock).mock.calls[0][0].data.preferences as string[]
    expect(createdPrefs).not.toContain("nurture")
    expect(subscribers.update).not.toHaveBeenCalled()
  })

  it("does not enroll an unsubscribed address that is restored to the checklist list", async () => {
    ;(subscribers.findUnique as jest.Mock).mockResolvedValue({
      email: "ada@example.com",
      isActive: false,
      unsubscribedAt: new Date(),
      preferences: ["cola-alerts", "checklist"],
      source: "checklist",
    })

    const response = await POST(post({ email: "ada@example.com", consent: true, source: "checklist" }))
    expect((await response.json()).status).toBe("saved")
    const update = (subscribers.update as jest.Mock).mock.calls[0][0]
    expect(update.data.preferences.set).toEqual(["cola-alerts", "checklist"])
    expect(update.data.preferences.set).not.toContain("nurture")
    expect(update.data.subscribedAt).toBeUndefined()
  })

  it("does not re-add someone who unsubscribed after the confirmation was sent", async () => {
    ;(subscribers.findUnique as jest.Mock).mockResolvedValue({
      email: "ada@example.com",
      isActive: false,
      unsubscribedAt: new Date(),
      preferences: ["confirm:good-token"],
    })

    const request = new NextRequest(
      "http://localhost:3000/api/email/list-signup/confirm?email=ada%40example.com&token=good-token"
    )
    const response = await confirmGET(request as unknown as Parameters<typeof confirmGET>[0])
    expect(response.status).toBe(200)
    expect(await response.text()).toContain("no longer active")
    expect(subscribers.update).not.toHaveBeenCalled()
    expect(sendEmail).not.toHaveBeenCalled()
  })
})
