"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Calculator, GraduationCap, X } from "lucide-react"
import { trackFunnelEvent } from "@/lib/analytics/funnel"

type Audience = "state" | "teachers" | "both"

export const ORGANIC_CALCULATOR_CTA_LABEL = "Calculate Your Exact Option A/B/C Pension →"

function withUtm(path: string, campaign: string, utmSource: string, utmMedium: string): string {
  const params = new URLSearchParams({
    utm_source: utmSource,
    utm_medium: utmMedium,
    utm_campaign: campaign,
  })
  return `${path}?${params.toString()}`
}

function destinationFor(audience: Audience): "calculator" | "teachers" {
  return audience === "teachers" ? "teachers" : "calculator"
}

function pathFor(audience: Audience): string {
  return audience === "teachers" ? "/teachers" : "/calculator"
}

export function OrganicCalculatorCtaBlock({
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
  const primaryPath = pathFor(audience)
  const primaryHref = withUtm(primaryPath, campaign, utmSource, utmMedium)
  const teachersHref = withUtm("/teachers", campaign, utmSource, utmMedium)
  const calculatorHref = withUtm("/calculator", campaign, utmSource, utmMedium)
  const copy =
    message ||
    (audience === "teachers"
      ? "Turn this MTRS guidance into your own Option A, B, and C estimate."
      : "Turn these rules into your own Option A, B, and C pension estimate.")

  return (
    <aside
      className={`rounded-2xl border-2 border-mrs-gold-400 bg-mrs-navy-900 px-5 py-5 text-white shadow-lg ${className}`}
    >
      <p className="text-base font-semibold leading-relaxed text-white sm:text-lg">{copy}</p>
      <p className="mt-1 text-sm text-blue-100">Free estimate. No account required.</p>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        <Link
          href={primaryHref}
          onClick={() =>
            trackFunnelEvent("organic_calculator_cta", {
              source: campaign,
              destination: destinationFor(audience),
            })
          }
          className="inline-flex w-full items-center justify-center gap-2 whitespace-normal rounded-lg bg-gradient-to-r from-mrs-gold-500 to-mrs-gold-600 px-4 py-3 text-center text-sm font-bold text-white hover:from-mrs-gold-400 hover:to-mrs-gold-500 sm:w-auto"
        >
          <Calculator className="h-4 w-4" aria-hidden="true" />
          {ORGANIC_CALCULATOR_CTA_LABEL}
        </Link>
        {audience === "both" && (
          <Link
            href={teachersHref}
            onClick={() =>
              trackFunnelEvent("organic_calculator_cta", {
                source: campaign,
                destination: "teachers",
              })
            }
            className="inline-flex w-full items-center justify-center gap-2 whitespace-normal rounded-lg border border-white/40 bg-white/10 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-white/20 sm:w-auto"
          >
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            MTRS Teacher Retirement Calculator
          </Link>
        )}
        {audience === "teachers" && (
          <Link
            href={calculatorHref}
            onClick={() =>
              trackFunnelEvent("organic_calculator_cta", {
                source: campaign,
                destination: "calculator",
              })
            }
            className="inline-flex w-full items-center justify-center gap-2 whitespace-normal rounded-lg border border-white/40 bg-white/10 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-white/20 sm:w-auto"
          >
            Massachusetts State Retirement Calculator (Groups 1–4)
          </Link>
        )}
      </div>
    </aside>
  )
}

export function OrganicCalculatorStickyBar({
  campaign,
  audience = "state",
  utmSource = "organic",
  utmMedium = "sticky_cta",
}: {
  campaign: string
  audience?: Audience
  utmSource?: string
  utmMedium?: string
}) {
  const storageKey = `organic-calculator-sticky-dismissed:${campaign}`
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    try {
      setVisible(sessionStorage.getItem(storageKey) !== "1")
    } catch {
      setVisible(true)
    }
  }, [storageKey])

  if (!visible) return null

  const href = withUtm(pathFor(audience), campaign, utmSource, utmMedium)

  const dismiss = () => {
    setVisible(false)
    try {
      sessionStorage.setItem(storageKey, "1")
    } catch {
      // Dismissal still hides the bar for this view.
    }
  }

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-mrs-gold-400 bg-mrs-navy-900/95 px-3 py-3 text-white shadow-[0_-8px_24px_rgba(15,23,42,0.25)] backdrop-blur print:hidden"
      role="region"
      aria-label="Calculate your pension"
    >
      <div className="mx-auto flex max-w-5xl items-center gap-2">
        <Link
          href={href}
          onClick={() =>
            trackFunnelEvent("organic_calculator_cta", {
              source: campaign,
              destination: destinationFor(audience),
              placement: "sticky",
            })
          }
          className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 whitespace-normal rounded-lg bg-gradient-to-r from-mrs-gold-500 to-mrs-gold-600 px-3 py-2 text-center text-sm font-bold text-white hover:from-mrs-gold-400 hover:to-mrs-gold-500"
        >
          <Calculator className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{ORGANIC_CALCULATOR_CTA_LABEL}</span>
        </Link>
        <button
          type="button"
          onClick={dismiss}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/30 text-white hover:bg-white/10"
          aria-label="Dismiss calculator prompt"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

export function OrganicCalculatorConversion({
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
  return (
    <>
      <OrganicCalculatorCtaBlock
        campaign={campaign}
        audience={audience}
        message={message}
        className={className}
        utmSource={utmSource}
        utmMedium={utmMedium}
      />
      <OrganicCalculatorStickyBar
        campaign={campaign}
        audience={audience}
        utmSource={utmSource}
      />
    </>
  )
}
