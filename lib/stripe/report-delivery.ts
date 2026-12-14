import { Resend } from "resend"
import { stripe } from "@/lib/stripe/config"
import { reportSessionData, REPORT_EMAIL_MARKER } from "@/lib/stripe/report-order"

const BASE_URL = process.env.NEXTAUTH_URL || "https://www.masspension.com"

export async function deliverReportEmail(sessionId: string) {
  if (!stripe) throw new Error("Report payment service is unavailable")

  // Read current metadata, not the historical event, so replays see the marker.
  const session = await stripe.checkout.sessions.retrieve(sessionId)
  if (!reportSessionData(session) || session.payment_status !== "paid") return
  if (session.metadata?.[REPORT_EMAIL_MARKER]) return

  const email = session.customer_details?.email || session.customer_email
  if (!email || !process.env.RESEND_API_KEY) throw new Error("Report email configuration or recipient missing")

  const url = new URL("/report/success", BASE_URL)
  url.searchParams.set("session_id", session.id)
  const result = await new Resend(process.env.RESEND_API_KEY).emails.send(
    {
      from: process.env.EMAIL_FROM || "noreply@masspension.com",
      to: email,
      subject: "Your MassPension retirement report",
      text: [
        "Thank you for your purchase. Use the link below to download your retirement report.",
        url.toString(),
        "Keep this link private and save a copy of your PDF. This is an independent planning estimate, not an official pension determination.",
      ].join("\n\n"),
    },
    { idempotencyKey: `masspension-report/${session.id}` }
  )

  if (result.error || !result.data?.id) throw new Error("Report email was not accepted")
  // Persist the provider's acceptance on the order for later Stripe retries.
  await stripe.checkout.sessions.update(session.id, {
    metadata: { [REPORT_EMAIL_MARKER]: result.data.id },
  })
}
