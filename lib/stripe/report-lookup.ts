import type Stripe from "stripe"
import { stripe } from "@/lib/stripe/config"
import { isReportSession } from "@/lib/stripe/report-metadata"
import { reportSessionData } from "@/lib/stripe/report-order"
import { isValidEmail, normalizeEmail } from "@/lib/email/list-signup"
import type { PensionCalculationData } from "@/lib/pdf/html-templates/pension-report-template"

const BASE_URL = process.env.NEXTAUTH_URL || "https://www.masspension.com"
const MAX_CUSTOMERS = 20
const MAX_SESSION_PAGES = 5

export type PaidReportSession = {
  session: Stripe.Checkout.Session
  data: PensionCalculationData
}

export function sessionCustomerEmail(session: Stripe.Checkout.Session): string | null {
  const email = session.customer_details?.email || session.customer_email
  return typeof email === "string" && email.trim() ? normalizeEmail(email) : null
}

export function reportSuccessUrl(sessionId: string): string {
  const url = new URL("/report/success", BASE_URL)
  url.searchParams.set("session_id", sessionId)
  return url.toString()
}

export function reportDownloadPath(sessionId: string): string {
  return `/api/report/download?session_id=${encodeURIComponent(sessionId)}`
}

export function reportSuccessPath(sessionId: string): string {
  return `/report/success?session_id=${encodeURIComponent(sessionId)}`
}

export function summarizeReport(data: PensionCalculationData): string {
  const years = Number.isInteger(data.yearsOfService)
    ? String(data.yearsOfService)
    : data.yearsOfService.toFixed(1)
  return `${data.retirementGroup} · retire at ${data.plannedRetirementAge} · ${years} years of service`
}

function isPaidReportSession(session: Stripe.Checkout.Session, email: string): session is Stripe.Checkout.Session {
  return (
    session.mode === "payment" &&
    session.payment_status === "paid" &&
    isReportSession(session.metadata) &&
    sessionCustomerEmail(session) === email &&
    !!reportSessionData(session)
  )
}

async function listCustomerIdsForEmail(email: string): Promise<string[]> {
  if (!stripe) return []
  const ids = new Set<string>()
  const queries = Array.from(new Set([email, email.toLowerCase()]))

  for (const query of queries) {
    const customers = await stripe.customers.list({ email: query, limit: MAX_CUSTOMERS })
    for (const customer of customers.data) {
      if (customer.id) ids.add(customer.id)
    }
  }

  return Array.from(ids)
}

async function listSessionsForCustomer(customerId: string): Promise<Stripe.Checkout.Session[]> {
  if (!stripe) return []
  const sessions: Stripe.Checkout.Session[] = []
  let startingAfter: string | undefined

  for (let page = 0; page < MAX_SESSION_PAGES; page++) {
    const result = await stripe.checkout.sessions.list({
      customer: customerId,
      status: "complete",
      limit: 100,
      ...(startingAfter ? { starting_after: startingAfter } : {}),
    })
    sessions.push(...result.data)
    if (!result.has_more || result.data.length === 0) break
    startingAfter = result.data[result.data.length - 1]?.id
    if (!startingAfter) break
  }

  return sessions
}

async function sessionsFromReceiptEmail(email: string): Promise<Stripe.Checkout.Session[]> {
  if (!stripe?.charges?.search) return []

  try {
    const charges = await stripe.charges.search({
      query: `receipt_email:"${email.replace(/"/g, "")}" AND status:"succeeded"`,
      limit: 100,
    })
    const sessions: Stripe.Checkout.Session[] = []
    for (const charge of charges.data) {
      const paymentIntent =
        typeof charge.payment_intent === "string" ? charge.payment_intent : charge.payment_intent?.id
      if (!paymentIntent) continue
      const listed = await stripe.checkout.sessions.list({ payment_intent: paymentIntent, limit: 10 })
      sessions.push(...listed.data)
    }
    return sessions
  } catch (error) {
    const code = (error as { code?: string } | null)?.code
    console.error("Report lookup charge search unavailable", code ?? "unknown")
    return []
  }
}

async function hydrateSession(session: Stripe.Checkout.Session): Promise<Stripe.Checkout.Session> {
  if (!stripe) return session
  if (session.metadata && (session.customer_details?.email || session.customer_email) && session.payment_status) {
    return session
  }
  return stripe.checkout.sessions.retrieve(session.id)
}

export async function findPaidReportSessionsByEmail(rawEmail: string): Promise<PaidReportSession[]> {
  const email = normalizeEmail(rawEmail)
  if (!isValidEmail(email) || !stripe) return []

  const seen = new Map<string, Stripe.Checkout.Session>()
  const customerIds = await listCustomerIdsForEmail(email)

  for (const customerId of customerIds) {
    for (const session of await listSessionsForCustomer(customerId)) {
      seen.set(session.id, session)
    }
  }

  const paid: PaidReportSession[] = []
  const collectPaid = async () => {
    paid.length = 0
    for (const listed of seen.values()) {
      const session = await hydrateSession(listed)
      if (!isPaidReportSession(session, email)) continue
      const data = reportSessionData(session)
      if (!data) continue
      paid.push({ session, data })
    }
  }

  await collectPaid()

  if (paid.length === 0) {
    for (const session of await sessionsFromReceiptEmail(email)) {
      seen.set(session.id, session)
    }
    await collectPaid()
  }

  return paid.sort((a, b) => (b.session.created || 0) - (a.session.created || 0))
}
