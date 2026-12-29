import { NextRequest, NextResponse } from "next/server"
import { StripeService } from "@/lib/stripe/service"
import { ONE_TIME_PRODUCTS } from "@/lib/stripe/config"
import { isGroup3, GROUP_3_UNSUPPORTED } from "@/lib/group-3-state-police"
import { isReportData } from "@/lib/stripe/report-data"
import { packReportData } from "@/lib/stripe/report-metadata"
import {
  buildMTRSReportOptions,
  isTeacherRetirementGroup,
  teacherReportOptionsMatch,
} from "@/lib/pension/mtrs-report-options"

export const dynamic = "force-dynamic"

const BASE_URL = process.env.NEXTAUTH_URL || "https://www.masspension.com"

export async function POST(request: NextRequest) {
  try {
    const { reportData, email } = await request.json()

    if (!ONE_TIME_PRODUCTS.report.priceId) {
      return NextResponse.json(
        { error: "The report product isn't configured yet. Please try again later." },
        { status: 503 }
      )
    }

    if (!isReportData(reportData)) {
      return NextResponse.json(
        { error: "Missing calculation data. Please run a calculation first." },
        { status: 400 }
      )
    }

    if (isGroup3(reportData.retirementGroup)) {
      return NextResponse.json({ error: GROUP_3_UNSUPPORTED }, { status: 400 })
    }

    const teacherCheckout = isTeacherRetirementGroup(reportData.retirementGroup)
    if (teacherCheckout) {
      const expected = buildMTRSReportOptions({
        baseAnnualPension: reportData.basePension,
        retirementAge: reportData.plannedRetirementAge,
        optionCMemberAge: reportData.optionCMemberAge,
        beneficiaryAge: reportData.options.C.beneficiaryAge,
      })
      if (!expected || !teacherReportOptionsMatch(reportData.options, expected)) {
        return NextResponse.json(
          { error: "Teacher report figures need both closer-birthday ages and the MTRS Option C table. Please recalculate." },
          { status: 400 },
        )
      }
    }

    const metadata = packReportData(reportData)

    const checkoutUrl = await StripeService.createReportCheckoutSession({
      priceId: ONE_TIME_PRODUCTS.report.priceId,
      email: typeof email === "string" && email.includes("@") ? email : undefined,
      metadata,
      successUrl: `${BASE_URL}/report/success?session_id={CHECKOUT_SESSION_ID}`,
      cancelUrl: `${BASE_URL}${teacherCheckout ? "/teachers" : "/pricing"}?report=canceled`,
    })

    return NextResponse.json({ checkoutUrl })
  } catch (error: any) {
    console.error("Report checkout failed:", error)
    return NextResponse.json(
      { error: "Couldn't start checkout. Please try again." },
      { status: 500 }
    )
  }
}
