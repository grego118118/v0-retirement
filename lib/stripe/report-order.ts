import { stripe } from "@/lib/stripe/config"
import { isReportSession, unpackReportData } from "@/lib/stripe/report-metadata"
import type { PensionCalculationData } from "@/lib/pdf/html-templates/pension-report-template"
import { isReportData } from "@/lib/stripe/report-data"
import type Stripe from "stripe"

export const REPORT_EMAIL_MARKER = "report_email_message_id"

export function reportSessionData(session: Stripe.Checkout.Session) {
  if (session.mode !== "payment" || !isReportSession(session.metadata)) return null
  const data = unpackReportData<PensionCalculationData>(session.metadata)
  return isReportData(data) ? data : null
}

export async function getReportOrder(sessionId: string | undefined) {
  if (!sessionId || !/^cs_(?:test|live)_[A-Za-z0-9]{1,200}$/.test(sessionId)) {
    return { status: "missing" } as const
  }
  if (!stripe) return { status: "unavailable" } as const

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId)
    const data = reportSessionData(session)
    if (!data) return { status: "missing" } as const
    if (session.status === "expired") return { status: "expired" } as const
    if (session.payment_status !== "paid") return { status: "pending" } as const
    return { status: "paid", sessionId: session.id, data } as const
  } catch (error) {
    const code = (error as { code?: string } | null)?.code
    if (code === "resource_missing") return { status: "missing" } as const
    console.error("Couldn't verify report order", code ?? "unknown")
    return { status: "unavailable" } as const
  }
}
