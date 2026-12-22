import Link from "next/link"
import type { Metadata } from "next"
import { after } from "next/server"
import { Button } from "@/components/ui/button"
import { Download, CheckCircle, Calculator, Clock3 } from "lucide-react"

import { getReportOrder } from "@/lib/stripe/report-order"
import { deliverReportEmailSafely } from "@/lib/stripe/report-delivery"
import { ReportPurchaseTracker } from "@/components/analytics/report-purchase-tracker"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Your Retirement Report | Mass Pension",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
}

export default async function ReportSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>
}) {
  const { session_id } = await searchParams

  const order = await getReportOrder(session_id)
  const paid = order.status === "paid"

  // Webhook delivery can be missed; retry idempotently after the page renders.
  if (order.status === "paid") {
    // Return the promise so Next.js keeps the invocation alive for this
    // best-effort retry. The signed Stripe webhook remains the primary path.
    after(() => deliverReportEmailSafely(order.sessionId))
  }
  const copy = {
    paid: ["Payment confirmed", "Your MassPension report is available to download. Save a copy of the PDF and keep this link private."],
    pending: ["Waiting for payment confirmation", "Once your payment clears, reload this page to download your report."],
    expired: ["This checkout has expired", "Return to the calculator to start over if you still want a report."],
    missing: ["We couldn’t find your order", "Use the link from your order email, resend it below, or contact support if you were charged."],
    unavailable: ["We couldn’t check your order right now", "Please try again shortly. If you already paid, don’t purchase again."],
  }[order.status]

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-lg w-full text-center">
        <ReportPurchaseTracker sessionId={order.status === "paid" ? order.sessionId : ""} paid={paid} />
        <div className="mx-auto mb-6 h-16 w-16 flex items-center justify-center">
          {paid ? <CheckCircle className="h-8 w-8 text-green-600" /> : <Clock3 className="h-8 w-8 text-slate-500" />}
        </div>
        <h1 className="text-3xl font-heading font-bold text-mrs-navy-900 dark:text-white mb-3">{copy[0]}</h1>
        <p className="text-slate-600 dark:text-slate-300 mb-8">{copy[1]}</p>
        {order.status === "paid" && (
          <Button size="lg" className="bg-mrs-gold-500 hover:bg-mrs-gold-600 text-white font-bold" asChild>
            <a href={`/api/report/download?session_id=${encodeURIComponent(order.sessionId)}`} referrerPolicy="no-referrer">
              <Download className="mr-2 h-5 w-5" /> Download My Report (PDF)
            </a>
          </Button>
        )}
        <p className="mt-6 text-sm text-slate-600 dark:text-slate-300">
          Already bought a report?{" "}
          <Link href="/report/recover" className="font-medium text-mrs-navy-900 underline dark:text-white">
            Resend your download link
          </Link>
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button variant="outline" asChild><Link href="/contact">Contact support</Link></Button>
          <Button variant="outline" asChild>
            <Link href="/calculator"><Calculator className="mr-2 h-4 w-4" /> Back to the calculator</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
