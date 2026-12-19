/**
 * Demo entitlements grant Premium without payment. They must never run in a
 * hosted or production runtime, even if Stripe is misconfigured.
 */
export function demoSubscriptionsEnabled(): boolean {
  if (process.env.NODE_ENV === "production") return false
  if (process.env.VERCEL === "1" || process.env.VERCEL === "true") return false
  const vercelEnv = process.env.VERCEL_ENV
  if (vercelEnv === "production" || vercelEnv === "preview") return false
  return process.env.NODE_ENV === "development" || process.env.NODE_ENV === "test"
}
