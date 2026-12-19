"use client"

import Link from "next/link"
import { Calculator, GraduationCap } from "lucide-react"
import { trackFunnelEvent } from "@/lib/analytics/funnel"

type Audience = "state" | "teachers" | "both"

function withUtm(path: string, campaign: string, utmSource: string, utmMedium: string): string {
  const params = new URLSearchParams({
    utm_source: utmSource,
    utm_medium: utmMedium,
    utm_campaign: campaign,
  })
  return `${path}?${params.toString()}`
}

const DEFAULT_COPY: Record<Audience, string> = {
  teachers: "See these MTRS rules applied to your own salary, years, and Option C ages.",
  state: "See these rules applied to your own salary, years, and retirement age.",
  both: "See these rules applied to your own salary, years, and retirement age.",
}

export function OrganicCalculatorBanner({
  campaign,
  audience = "state",
  message,
  className = "",
  utmSource = "organic",
  utmMedium = "internal_cta",
}: {
  campaign: string
  audience?: Audience
  message?: string
  className?: string
  utmSource?: string
  utmMedium?: string
}) {
  const calculatorHref = withUtm("/calculator", campaign, utmSource, utmMedium)
  const teachersHref = withUtm("/teachers", campaign, utmSource, utmMedium)

  return (
    <aside
      className={`rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-slate-800/50 ${className}`}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
          {message || DEFAULT_COPY[audience]} The calculator is free and needs no account.
        </p>
        <div className="flex flex-wrap gap-2">
          {audience !== "teachers" && (
            <Link
              href={calculatorHref}
              onClick={() =>
                trackFunnelEvent("organic_calculator_cta", { source: campaign, destination: "calculator" })
              }
              className="inline-flex items-center gap-1.5 rounded-md bg-mrs-navy-900 px-3 py-1.5 text-sm font-semibold text-white hover:bg-mrs-navy-800"
            >
              <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
              Open the calculator
            </Link>
          )}
          {audience !== "state" && (
            <Link
              href={teachersHref}
              onClick={() =>
                trackFunnelEvent("organic_calculator_cta", { source: campaign, destination: "teachers" })
              }
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold text-mrs-navy-900 hover:border-mrs-blue-400 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
            >
              <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
              Teacher calculator
            </Link>
          )}
        </div>
      </div>
    </aside>
  )
}
