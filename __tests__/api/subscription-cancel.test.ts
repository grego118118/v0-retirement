/** @jest-environment node */

const mockGetServerSession = jest.fn()
const mockFindUnique = jest.fn()
const mockUpdate = jest.fn()
const mockGetSubscription = jest.fn()
const mockCancelSubscription = jest.fn()
const mockIsPremiumUser = jest.fn()
const mockRemovePremiumUser = jest.fn()

jest.mock("next-auth/next", () => ({
  getServerSession: (...args: unknown[]) => mockGetServerSession(...args),
}))
jest.mock("@/lib/auth/auth-config", () => ({ authOptions: {} }))
jest.mock("@/lib/prisma", () => ({
  prisma: {
    user: {
      findUnique: (...args: unknown[]) => mockFindUnique(...args),
      update: (...args: unknown[]) => mockUpdate(...args),
    },
  },
}))
jest.mock("@/lib/stripe/service", () => ({
  StripeService: {
    getSubscription: (...args: unknown[]) => mockGetSubscription(...args),
    cancelSubscription: (...args: unknown[]) => mockCancelSubscription(...args),
  },
}))
jest.mock("@/lib/subscription-utils", () => ({
  isPremiumUser: (...args: unknown[]) => mockIsPremiumUser(...args),
  removePremiumUser: (...args: unknown[]) => mockRemovePremiumUser(...args),
}))

import { POST } from "@/app/api/subscription/cancel/route"

const periodEnd = new Date("2027-01-23T00:00:00.000Z")
const originalEnv = { ...process.env }

function restoreEnv() {
  if (originalEnv.STRIPE_SECRET_KEY === undefined) delete process.env.STRIPE_SECRET_KEY
  else process.env.STRIPE_SECRET_KEY = originalEnv.STRIPE_SECRET_KEY
  process.env.NODE_ENV = originalEnv.NODE_ENV
  if (originalEnv.VERCEL === undefined) delete process.env.VERCEL
  else process.env.VERCEL = originalEnv.VERCEL
  if (originalEnv.VERCEL_ENV === undefined) delete process.env.VERCEL_ENV
  else process.env.VERCEL_ENV = originalEnv.VERCEL_ENV
}

function paidUser(overrides: Record<string, unknown> = {}) {
  return {
    id: "user_1",
    email: "customer@example.invalid",
    subscriptionId: "sub_paid",
    stripeCustomerId: "cus_owner",
    subscriptionStatus: "active",
    ...overrides,
  }
}

beforeEach(() => {
  jest.resetAllMocks()
  restoreEnv()
  process.env.STRIPE_SECRET_KEY = "sk_test_mock_only"
  process.env.NODE_ENV = "production"
  mockGetServerSession.mockResolvedValue({
    user: { email: "customer@example.invalid", id: "user_1" },
  })
  mockFindUnique.mockResolvedValue(paidUser())
  mockIsPremiumUser.mockReturnValue(false)
  mockGetSubscription.mockResolvedValue({
    id: "sub_paid",
    customerId: "cus_owner",
    status: "active",
    currentPeriodEnd: periodEnd,
    cancelAtPeriodEnd: false,
  })
  mockCancelSubscription.mockResolvedValue({
    id: "sub_paid",
    customerId: "cus_owner",
    status: "active",
    currentPeriodEnd: periodEnd,
    cancelAtPeriodEnd: true,
  })
  mockUpdate.mockResolvedValue({})
})

afterAll(() => {
  restoreEnv()
})

test("paid cancellation goes through Stripe and keeps access until period end", async () => {
  const response = await POST()
  const body = await response.json()

  expect(response.status).toBe(200)
  expect(mockGetSubscription).toHaveBeenCalledWith("sub_paid")
  expect(mockCancelSubscription).toHaveBeenCalledWith("sub_paid")
  expect(mockCancelSubscription.mock.calls[0]).toHaveLength(1)
  expect(mockUpdate).toHaveBeenCalledWith({
    where: { id: "user_1" },
    data: { cancelAtPeriodEnd: true },
  })
  expect(mockRemovePremiumUser).not.toHaveBeenCalled()
  expect(body.success).toBe(true)
  expect(body.accessEndsAt).toBe(periodEnd.toISOString())
  expect(body.message).toMatch(/billing period/i)
})

test("trialing subscriptions also cancel at period end", async () => {
  mockFindUnique.mockResolvedValue(paidUser({ subscriptionStatus: "trialing" }))

  const response = await POST()
  const body = await response.json()

  expect(response.status).toBe(200)
  expect(mockCancelSubscription).toHaveBeenCalledWith("sub_paid")
  expect(mockUpdate.mock.calls[0][0].data.subscriptionStatus).toBeUndefined()
  expect(body.accessEndsAt).toBe(periodEnd.toISOString())
})

test("ownership mismatch returns an error and does not cancel in Stripe", async () => {
  mockGetSubscription.mockResolvedValue({
    id: "sub_paid",
    customerId: "cus_other",
    status: "active",
    currentPeriodEnd: periodEnd,
  })

  const response = await POST()
  const body = await response.json()

  expect(response.status).toBe(409)
  expect(body.error).toMatch(/ownership/i)
  expect(mockCancelSubscription).not.toHaveBeenCalled()
  expect(mockUpdate).not.toHaveBeenCalled()
  expect(mockRemovePremiumUser).not.toHaveBeenCalled()
})

test("missing Stripe subscription cannot be treated as owned", async () => {
  mockGetSubscription.mockResolvedValue(null)

  const response = await POST()

  expect(response.status).toBe(409)
  expect(mockCancelSubscription).not.toHaveBeenCalled()
  expect(mockUpdate).not.toHaveBeenCalled()
})

test("missing billing configuration returns an error instead of a successful cancellation", async () => {
  delete process.env.STRIPE_SECRET_KEY

  const response = await POST()
  const body = await response.json()

  expect(response.status).toBe(503)
  expect(body.success).toBeUndefined()
  expect(body.error).toMatch(/not canceled/i)
  expect(mockGetSubscription).not.toHaveBeenCalled()
  expect(mockCancelSubscription).not.toHaveBeenCalled()
  expect(mockUpdate).not.toHaveBeenCalled()
  expect(mockRemovePremiumUser).not.toHaveBeenCalled()
})

test("placeholder billing configuration cannot report a successful cancellation", async () => {
  process.env.STRIPE_SECRET_KEY = "sk_test_REPLACE_ME"

  const response = await POST()

  expect(response.status).toBe(503)
  expect(mockCancelSubscription).not.toHaveBeenCalled()
  expect(mockUpdate).not.toHaveBeenCalled()
})

test("missing Stripe customer id cannot verify ownership", async () => {
  mockFindUnique.mockResolvedValue(paidUser({ stripeCustomerId: null }))

  const response = await POST()

  expect(response.status).toBe(503)
  expect(mockCancelSubscription).not.toHaveBeenCalled()
  expect(mockUpdate).not.toHaveBeenCalled()
})

test("hosted records without a Stripe subscription id are not canceled as a demo", async () => {
  mockFindUnique.mockResolvedValue(paidUser({ subscriptionId: null }))
  mockIsPremiumUser.mockReturnValue(true)

  const response = await POST()
  const body = await response.json()

  expect(response.status).toBe(409)
  expect(body.success).toBeUndefined()
  expect(mockCancelSubscription).not.toHaveBeenCalled()
  expect(mockRemovePremiumUser).not.toHaveBeenCalled()
  expect(mockUpdate).not.toHaveBeenCalled()
})

test("Stripe failure does not persist a cancellation", async () => {
  mockCancelSubscription.mockRejectedValue(new Error("stripe unavailable"))

  const response = await POST()

  expect(response.status).toBe(500)
  expect(mockUpdate).not.toHaveBeenCalled()
})

test("unauthenticated cancellation is rejected", async () => {
  mockGetServerSession.mockResolvedValue(null)

  const response = await POST()

  expect(response.status).toBe(401)
  expect(mockFindUnique).not.toHaveBeenCalled()
  expect(mockCancelSubscription).not.toHaveBeenCalled()
})
