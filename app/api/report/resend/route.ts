import { NextRequest, NextResponse } from "next/server"
import { isValidEmail, normalizeEmail } from "@/lib/email/list-signup"
import { findPaidReportSessionsByEmail } from "@/lib/stripe/report-lookup"
import { sendReportLookupEmail } from "@/lib/stripe/report-delivery"
import { rateLimit } from "@/lib/utils/rate-limit"

export const dynamic = "force-dynamic"

const GENERIC_SUCCESS = {
  message: "If we found a paid report for that email, we just sent your download link.",
}

const ipRateLimit = rateLimit({
  interval: 60 * 60 * 1000,
  uniqueTokenPerInterval: 2000,
})
const emailRateLimit = rateLimit({
  interval: 60 * 60 * 1000,
  uniqueTokenPerInterval: 2000,
})

function clientIp(request: NextRequest): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local"
}

export async function POST(request: NextRequest) {
  try {
    await ipRateLimit.check(8, `report-resend-ip:${clientIp(request)}`)
  } catch {
    return NextResponse.json(
      { error: "Too many requests. Please try again in a little while." },
      { status: 429 }
    )
  }

  let body: { email?: unknown }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "A valid email address is required." }, { status: 400 })
  }

  if (typeof body.email !== "string") {
    return NextResponse.json({ error: "A valid email address is required." }, { status: 400 })
  }

  const email = normalizeEmail(body.email)
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "A valid email address is required." }, { status: 400 })
  }

  try {
    await emailRateLimit.check(3, `report-resend-email:${email}`)
  } catch {
    return NextResponse.json(
      { error: "Too many requests. Please try again in a little while." },
      { status: 429 }
    )
  }

  try {
    const reports = await findPaidReportSessionsByEmail(email)
    if (reports.length > 0) {
      await sendReportLookupEmail(email, reports)
    }
  } catch (error) {
    const name = error instanceof Error ? error.name : "Error"
    console.error("Report lookup email failed", name)
  }

  return NextResponse.json(GENERIC_SUCCESS)
}
