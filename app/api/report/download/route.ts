export const maxDuration = 30

import { NextRequest, NextResponse } from "next/server"
import { getReportOrder } from "@/lib/stripe/report-order"
import { generatePensionCalculationPDF } from "@/lib/pdf/puppeteer-pdf-generator"

export const dynamic = "force-dynamic"

/**
 * Delivers the paid report PDF. Access is gated by verifying the Stripe Checkout
 * Session is actually paid — the session id alone is not enough, and only a paid
 * report session carries the calculation metadata needed to regenerate.
 */
export async function GET(request: NextRequest) {
  try {
    const order = await getReportOrder(request.nextUrl.searchParams.get("session_id") ?? undefined)
    if (order.status !== "paid") {
      const status = { missing: 404, expired: 410, pending: 402, unavailable: 503 }[order.status]
      return NextResponse.json({ error: "A paid report order could not be verified." }, { status })
    }
    const reportData = order.data

    const pdfBuffer = await generatePensionCalculationPDF(reportData, {
      reportType: "comprehensive",
      includeCharts: true,
      includeCOLAProjections: Array.isArray(reportData.colaProjections) && reportData.colaProjections.length > 0,
      includeScenarioComparison: true,
      includeLifetimeInsight: true,
    })

    const filename = `MA_Retirement_Report_${new Date().toISOString().split("T")[0]}.pdf`

    return new NextResponse(pdfBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Content-Length": pdfBuffer.length.toString(),
        "Cache-Control": "no-cache, no-store, must-revalidate",
      },
    })
  } catch (error: any) {
    console.error("Report download failed:", error)
    return NextResponse.json(
      { error: "We couldn't generate your report. Please try again or contact support." },
      { status: 500 }
    )
  }
}
