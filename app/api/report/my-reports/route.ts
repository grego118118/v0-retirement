import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth/auth-config"
import { isValidEmail, normalizeEmail } from "@/lib/email/list-signup"
import {
  findPaidReportSessionsByEmail,
  reportDownloadPath,
  reportSuccessPath,
  summarizeReport,
} from "@/lib/stripe/report-lookup"

export const dynamic = "force-dynamic"

export async function GET() {
  const session = await getServerSession(authOptions)
  const email = session?.user?.email ? normalizeEmail(session.user.email) : ""

  if (!session?.user?.email || !isValidEmail(email)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const reports = await findPaidReportSessionsByEmail(email)
    return NextResponse.json({
      reports: reports.map(({ session: checkout, data }) => ({
        sessionId: checkout.id,
        purchasedAt: checkout.created ? new Date(checkout.created * 1000).toISOString() : null,
        retirementGroup: data.retirementGroup,
        summary: summarizeReport(data),
        downloadUrl: reportDownloadPath(checkout.id),
        successUrl: reportSuccessPath(checkout.id),
      })),
    })
  } catch (error) {
    const name = error instanceof Error ? error.name : "Error"
    console.error("Couldn't load purchased reports", name)
    return NextResponse.json({ error: "Couldn't load purchased reports right now." }, { status: 503 })
  }
}
