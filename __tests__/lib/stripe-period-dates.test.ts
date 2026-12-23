/** @jest-environment node */

const mockRetrieve = jest.fn()
const mockUpdate = jest.fn()

jest.mock("@/lib/stripe/config", () => {
  const original = jest.requireActual("@/lib/stripe/config")
  return {
    ...original,
    stripe: {
      subscriptions: {
        retrieve: (...args: unknown[]) => mockRetrieve(...args),
        update: (...args: unknown[]) => mockUpdate(...args),
      },
    },
  }
})

import { StripeService } from "@/lib/stripe/service"

const periodEndUnix = 1800662400 // 2027-01-23T00:00:00.000Z
const basilSubscription = {
  id: "sub_paid",
  customer: "cus_owner",
  status: "active",
  cancel_at_period_end: true,
  trial_end: null,
  metadata: {},
  items: {
    data: [
      {
        price: { id: "price_monthly" },
        current_period_start: 1797984000,
        current_period_end: periodEndUnix,
      },
    ],
  },
}

beforeEach(() => {
  jest.resetAllMocks()
  mockRetrieve.mockResolvedValue(basilSubscription)
  mockUpdate.mockResolvedValue(basilSubscription)
})

test("Basil subscription-item period dates survive retrieval and period-end cancellation", async () => {
  const retrieved = await StripeService.getSubscription("sub_paid")
  const canceled = await StripeService.cancelSubscription("sub_paid")

  expect(retrieved?.currentPeriodEnd.toISOString()).toBe("2027-01-23T00:00:00.000Z")
  expect(canceled.currentPeriodEnd.toISOString()).toBe("2027-01-23T00:00:00.000Z")
  expect(canceled.customerId).toBe("cus_owner")
  expect(mockUpdate).toHaveBeenCalledWith("sub_paid", { cancel_at_period_end: true })
})

test("expanded Stripe customer objects still expose the owning customer id", async () => {
  mockRetrieve.mockResolvedValue({
    ...basilSubscription,
    customer: { id: "cus_owner", object: "customer" },
  })

  const retrieved = await StripeService.getSubscription("sub_paid")
  expect(retrieved?.customerId).toBe("cus_owner")
})
