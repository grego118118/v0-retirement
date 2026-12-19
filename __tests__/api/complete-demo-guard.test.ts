/** @jest-environment node */

const mockGetServerSession = jest.fn()
const mockAddPremiumUser = jest.fn()
const mockUpsert = jest.fn()

jest.mock("next-auth/next", () => ({
  getServerSession: (...args: unknown[]) => mockGetServerSession(...args),
}))
jest.mock("@/lib/auth/auth-config", () => ({ authOptions: {} }))
jest.mock("@/lib/subscription-utils", () => ({
  addPremiumUser: (...args: unknown[]) => mockAddPremiumUser(...args),
}))
jest.mock("@/lib/prisma", () => ({
  prisma: { user: { upsert: (...args: unknown[]) => mockUpsert(...args) } },
}))

import { POST } from "@/app/api/subscription/complete-demo/route"
import { demoSubscriptionsEnabled } from "@/lib/demo-subscriptions"

const originalEnv = { ...process.env }

function restoreEnv() {
  process.env.NODE_ENV = originalEnv.NODE_ENV
  if (originalEnv.VERCEL === undefined) delete process.env.VERCEL
  else process.env.VERCEL = originalEnv.VERCEL
  if (originalEnv.VERCEL_ENV === undefined) delete process.env.VERCEL_ENV
  else process.env.VERCEL_ENV = originalEnv.VERCEL_ENV
}

beforeEach(() => {
  jest.resetAllMocks()
  restoreEnv()
  mockGetServerSession.mockResolvedValue({ user: { email: "teacher@example.invalid", id: "user_1", name: "Teacher" } })
  mockUpsert.mockResolvedValue({})
})

afterAll(() => {
  restoreEnv()
})

function post(planType = "monthly") {
  return POST(new Request("https://example.invalid/api/subscription/complete-demo", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ planType }),
  }))
}

test("production cannot grant Premium through the demo endpoint", async () => {
  process.env.NODE_ENV = "production"
  delete process.env.VERCEL
  delete process.env.VERCEL_ENV

  expect(demoSubscriptionsEnabled()).toBe(false)
  const response = await post()
  expect(response.status).toBe(404)
  expect(mockGetServerSession).not.toHaveBeenCalled()
  expect(mockAddPremiumUser).not.toHaveBeenCalled()
  expect(mockUpsert).not.toHaveBeenCalled()
})

test("hosted Vercel runtimes cannot grant Premium through the demo endpoint", async () => {
  process.env.NODE_ENV = "development"
  process.env.VERCEL = "1"
  process.env.VERCEL_ENV = "preview"

  expect(demoSubscriptionsEnabled()).toBe(false)
  const response = await post()
  expect(response.status).toBe(404)
  expect(mockUpsert).not.toHaveBeenCalled()
})

test("local development can still complete a demo subscription", async () => {
  process.env.NODE_ENV = "development"
  delete process.env.VERCEL
  delete process.env.VERCEL_ENV

  expect(demoSubscriptionsEnabled()).toBe(true)
  const response = await post("annual")
  expect(response.status).toBe(200)
  expect(mockAddPremiumUser).toHaveBeenCalledWith("teacher@example.invalid")
  expect(mockUpsert).toHaveBeenCalled()
})
