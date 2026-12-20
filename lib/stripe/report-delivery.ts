import { Resend } from "resend"
import { stripe } from "@/lib/stripe/config"
import { reportSessionData, REPORT_EMAIL_MARKER } from "@/lib/stripe/report-order"
import { reportSuccessUrl, type PaidReportSession } from "@/lib/stripe/report-lookup"

const BASE_URL = process.env.NEXTAUTH_URL || "https://www.masspension.com"
const DEFAULT_FROM = "noreply@masspension.com"

function redactSecrets(value: string): string {
  return value
    .replace(/re_[A-Za-z0-9_]+/g, "[redacted]")
    .replace(/sk_(?:live|test)_[A-Za-z0-9]+/g, "[redacted]")
    .replace(/whsec_[A-Za-z0-9]+/g, "[redacted]")
}

function diagnosticError(error: unknown): { name: string; message: string } {
  if (error && typeof error === "object") {
    const named = error as { name?: unknown; message?: unknown }
    return {
      name: typeof named.name === "string" ? named.name : "Error",
      message: typeof named.message === "string" ? redactSecrets(named.message).slice(0, 240) : "unknown",
    }
  }
  return { name: "Error", message: "unknown" }
}

function reportFromAddress(): string {
  const from = process.env.EMAIL_FROM?.trim()
  if (!from) {
    console.error("Report email delivery: EMAIL_FROM is not configured; using the default sender")
    return DEFAULT_FROM
  }
  return from
}

function requireResendApiKey(): string {
  const key = process.env.RESEND_API_KEY?.trim()
  if (!key) {
    console.error("Report email delivery failed: RESEND_API_KEY is not configured")
    throw new Error("Report email configuration or recipient missing")
  }
  return key
}

async function sendReportEmail(options: {
  to: string
  subject: string
  text: string
  idempotencyKey: string
}) {
  const apiKey = requireResendApiKey()
  const from = reportFromAddress()

  let result: { data?: { id?: string } | null; error?: { name?: string; message?: string } | null }
  try {
    result = await new Resend(apiKey).emails.send(
      {
        from,
        to: options.to,
        subject: options.subject,
        text: options.text,
      },
      { idempotencyKey: options.idempotencyKey }
    )
  } catch (error) {
    const detail = diagnosticError(error)
    console.error("Report email delivery failed: Resend request was rejected", detail)
    throw new Error("Report email was not accepted")
  }

  if (result.error || !result.data?.id) {
    console.error("Report email delivery failed: Resend rejected the message", {
      name: result.error?.name || "unknown",
      message: result.error?.message ? redactSecrets(result.error.message).slice(0, 240) : "missing message id",
    })
    throw new Error("Report email was not accepted")
  }

  return result.data.id
}

export async function deliverReportEmail(sessionId: string) {
  if (!stripe) throw new Error("Report payment service is unavailable")

  // Read current metadata, not the historical event, so replays see the marker.
  const session = await stripe.checkout.sessions.retrieve(sessionId)
  if (session.mode === "payment" && session.payment_status === "paid" && !reportSessionData(session)) {
    console.error("Report email delivery skipped: paid checkout is missing usable report data", session.id)
    return
  }
  if (!reportSessionData(session) || session.payment_status !== "paid") return
  if (session.metadata?.[REPORT_EMAIL_MARKER]) return

  const email = session.customer_details?.email || session.customer_email
  if (!email) {
    console.error("Report email delivery failed: paid session has no customer email", session.id)
    throw new Error("Report email configuration or recipient missing")
  }

  const messageId = await sendReportEmail({
    to: email,
    subject: "Your MassPension retirement report",
    text: [
      "Thank you for your purchase. Use the link below to download your retirement report.",
      reportSuccessUrl(session.id),
      "Keep this link private and save a copy of your PDF. This is an independent planning estimate, not an official pension determination.",
    ].join("\n\n"),
    idempotencyKey: `masspension-report/${session.id}`,
  })

  // Persist the provider's acceptance on the order for later Stripe retries.
  await stripe.checkout.sessions.update(session.id, {
    metadata: { [REPORT_EMAIL_MARKER]: messageId },
  })
}

export async function deliverReportEmailSafely(sessionId: string) {
  try {
    await deliverReportEmail(sessionId)
  } catch (error) {
    console.error("Report email fallback failed", diagnosticError(error))
  }
}

export async function sendReportLookupEmail(email: string, reports: PaidReportSession[]) {
  if (reports.length === 0) return

  const links = reports.map(({ session }, index) => {
    const purchased = session.created
      ? new Date(session.created * 1000).toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric",
        })
      : "your purchase"
    return `${index + 1}. ${purchased}: ${reportSuccessUrl(session.id)}`
  })

  const bucket = Math.floor(Date.now() / (10 * 60 * 1000))
  await sendReportEmail({
    to: email,
    subject: "Your MassPension report download link",
    text: [
      "You asked us to resend your MassPension retirement report download link.",
      reports.length === 1
        ? "Use the link below to open your report. Keep it private and save a copy of the PDF."
        : "Use the links below to open your reports, most recent first. Keep them private and save a copy of each PDF.",
      links.join("\n"),
      `If you did not request this email, you can ignore it. You can also recover a report later at ${new URL("/report/recover", BASE_URL).toString()}.`,
      "This is an independent planning estimate, not an official pension determination.",
    ].join("\n\n"),
    idempotencyKey: `masspension-report-resend/${email}/${bucket}/${reports.map((report) => report.session.id).join(",")}`,
  })
}
