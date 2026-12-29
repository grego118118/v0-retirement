"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { trackFunnelEvent } from "@/lib/analytics/funnel"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Mail, CheckCircle, ShieldCheck, FileText, Loader2, Download } from "lucide-react"
import { toast } from "sonner"
import { useSubscriptionStatus } from "@/hooks/use-subscription"
import { AdvisorLeadCard } from "./advisor-lead-card"
import { ReportPreview } from "./report-preview"
import { CheckoutTrustStrip } from "./checkout-trust-strip"
import { PRE_FILING_CHECKLIST_HEADING } from "@/lib/content/pre-filing-checklist"
import { PreFilingChecklistCard } from "./pre-filing-checklist-card"

export interface ResultsUpsellData {
  annualPension: number
  monthlyPension: number
  averageSalary: number
  group: string
  age: number
  yearsOfService: number
  selectedOption: string
}

// Full pension calculation payload passed straight through to the report
// checkout API (kept as a loose shape here to avoid importing server-only
// PDF modules into the client bundle).
export type ReportData = Record<string, unknown>

const REPORT_PRICE = 39

const STATE_REPORT_DELIVERABLES = [
  "Full Option A / B / C comparison with survivor math",
  "Lifetime totals and break-even ages with the Massachusetts COLA rule",
  "Printable PDF for your retirement board appointment",
  "Your exact salary, years, age, and group — not a sample household",
]

const TEACHER_REPORT_DELIVERABLES = [
  "RetirementPlus 2% extra credit already in your estimate",
  "Exact MTRS Option C survivor factors from the published table",
  "Full Option A / B / C comparison with survivor math",
  "Lifetime totals, break-even ages, and a printable board-meeting PDF",
]

function useRequestController() {
  const request = useRef<AbortController | null>(null)
  useEffect(() => () => request.current?.abort(), [])
  return request
}

/**
 * Email-my-results lead capture. Low-friction: one field, sends the user their
 * numbers and adds them to the nurture sequence. Secondary to the paid report.
 */
function ResultsEmailCapture({
  data,
  source,
  cardId = "email-my-estimate",
  inputId = "email-my-estimate-input",
}: {
  data: ResultsUpsellData
  source?: string
  cardId?: string
  inputId?: string
}) {
  const [email, setEmail] = useState("")
  const [colaAlerts, setColaAlerts] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const [isSent, setIsSent] = useState(false)
  const request = useRequestController()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !email.includes("@")) {
      toast.error("Please enter a valid email address")
      return
    }
    if (request.current) return
    const controller = new AbortController()
    request.current = controller
    setIsLoading(true)
    try {
      const res = await fetch("/api/email/calculation-results", {
        method: "POST",
        signal: controller.signal,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          colaAlerts,
          calculationType: "pension",
          source: source === "mtrs" ? "teachers" : source,
          results: {
            annualPension: data.annualPension,
            monthlyPension: data.monthlyPension,
            group: data.group,
            retirementAge: data.age,
            yearsOfService: data.yearsOfService,
          },
        }),
      })
      if (controller.signal.aborted) return
      if (res.ok) {
        setIsSent(true)
        trackFunnelEvent("email_captured", { source: "results", cola_alerts: colaAlerts })
        trackFunnelEvent("email_signup", { source: "results" })
        toast.success("Sent! Check your inbox for your pension estimate.")
      } else {
        const err = await res.json().catch(() => ({}))
        if (!controller.signal.aborted) toast.error(err.error || "Couldn't send right now. Please try again.")
      }
    } catch {
      if (!controller.signal.aborted) toast.error("Couldn't send right now. Please try again.")
    } finally {
      request.current = null
      if (!controller.signal.aborted) setIsLoading(false)
    }
  }

  if (isSent) {
    return (
      <Card id={cardId} className="scroll-mt-20 border-green-200 bg-green-50 dark:bg-green-900/20 dark:border-green-900/40">
        <CardContent className="flex items-center gap-3 py-6">
          <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0" />
          <div>
            <p className="font-semibold text-green-800 dark:text-green-300">Your estimate is on its way.</p>
            <p className="text-sm text-green-700 dark:text-green-400">
              {colaAlerts
                ? "You're also on the COLA bill alert list — we'll email you when the Legislature moves. Unsubscribe anytime."
                : "We'll also send occasional Massachusetts retirement tips. Unsubscribe anytime."}
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card
      id={cardId}
      className="scroll-mt-20 border-mrs-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-800 dark:to-slate-800/60 dark:border-slate-700"
    >
      <CardContent className="py-6">
        <div className="flex items-start gap-3 mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-mrs-blue-600/10 flex-shrink-0">
            <Mail className="h-5 w-5 text-mrs-blue-600" />
          </div>
          <div>
            <h3 className="font-bold text-mrs-navy-900 dark:text-white">
              {PRE_FILING_CHECKLIST_HEADING}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              One field. We send your pension numbers and the 1-page MTRS/MSERS pre-filing checklist.
            </p>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
          <Input
            id={inputId}
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isLoading}
            required
            className="flex-1 bg-white dark:bg-slate-900"
            suppressHydrationWarning
          />
          <Button type="submit" disabled={isLoading} className="bg-mrs-blue-600 hover:bg-mrs-blue-700 text-white" suppressHydrationWarning>
            {isLoading ? "Sending..." : "Email My Estimate"}
          </Button>
        </form>
        <label className="mt-3 flex items-start gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={colaAlerts}
            onChange={(e) => setColaAlerts(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-slate-300 text-mrs-blue-600 focus:ring-mrs-blue-500"
          />
          <span className="text-sm text-slate-700 dark:text-slate-300">
            <strong>Email me when the COLA bill moves.</strong>{" "}
            <span className="text-slate-500 dark:text-slate-400">
              Today&rsquo;s COLA is 3% of the first $13,000 (up to $390 a year), and only if the Legislature grants it.
              Bills H.2812 / S.1817 would raise that base to $18,000 — we&rsquo;ll alert you on real developments only.
            </span>
          </span>
        </label>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 flex items-center gap-1">
          <ShieldCheck className="h-3 w-3" /> No spam. We never share your email. Unsubscribe anytime.
        </p>
      </CardContent>
    </Card>
  )
}

/**
 * Report upsell shown to non-premium users at the point of highest intent.
 * Leads with the one-time report. Uses one honest, real computed teaser.
 */
function ReportUpsell({
  data,
  reportData,
  surface,
  reportCardId = "complete-retirement-report",
  checkoutDisabled = false,
  lockContent,
  onLockedCheckoutClick,
}: {
  data: ResultsUpsellData
  reportData?: ReportData
  surface?: string
  reportCardId?: string
  checkoutDisabled?: boolean
  lockContent?: ReactNode
  onLockedCheckoutClick?: () => void
}) {
  const [buying, setBuying] = useState(false)
  const request = useRequestController()
  const cardRef = useRef<HTMLDivElement>(null)
  const viewedRef = useRef(false)
  const isTeacher = surface === "mtrs"
  const deliverables = isTeacher ? TEACHER_REPORT_DELIVERABLES : STATE_REPORT_DELIVERABLES
  const replacementRatio =
    data.averageSalary > 0 ? Math.round((data.annualPension / data.averageSalary) * 100) : null

  // Fire once when at least half the card is on screen. One event per mount.
  useEffect(() => {
    const node = cardRef.current
    if (!node || viewedRef.current) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting) || viewedRef.current) return
        viewedRef.current = true
        observer.disconnect()
        if (surface) {
          trackFunnelEvent("report_upsell_viewed", { surface })
        } else {
          trackFunnelEvent("report_upsell_viewed")
        }
      },
      { threshold: 0.5 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [surface])

  const lockedCheckoutInteractive = checkoutDisabled && typeof onLockedCheckoutClick === "function"

  const buyReport = async () => {
    if (checkoutDisabled) {
      if (lockedCheckoutInteractive) onLockedCheckoutClick()
      return
    }
    if (!reportData) {
      // Shouldn't happen from the results screen, but fail safe to the matching calculator.
      window.location.href = isTeacher ? "/teachers" : "/pricing"
      return
    }
    if (request.current) return
    const controller = new AbortController()
    request.current = controller
    setBuying(true)
    trackFunnelEvent("report_checkout_started", surface ? { surface } : undefined)
    try {
      const res = await fetch("/api/report/checkout", {
        method: "POST",
        signal: controller.signal,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reportData }),
      })
      const json = await res.json().catch(() => ({}))
      if (controller.signal.aborted) return
      if (res.ok && json.checkoutUrl) {
        window.location.href = json.checkoutUrl
      } else {
        toast.error(json.error || "Couldn't start checkout. Please try again.")
        setBuying(false)
      }
    } catch {
      if (!controller.signal.aborted) {
        toast.error("Couldn't start checkout. Please try again.")
        setBuying(false)
      }
    } finally {
      request.current = null
    }
  }

  return (
    <Card
      ref={cardRef}
      id={reportCardId}
      className="relative scroll-mt-20 overflow-hidden border-mrs-gold-300 dark:border-mrs-gold-500/40"
    >
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-mrs-gold-400 to-mrs-gold-600" />
      <CardContent className="py-6">
        <div className="flex items-center gap-2 mb-2">
          <FileText className="h-5 w-5 text-mrs-gold-600" />
          <p className="text-xs font-semibold uppercase tracking-wide text-mrs-gold-700 dark:text-mrs-gold-400">
            Instant PDF
          </p>
        </div>
        <h3 className="font-bold text-xl text-mrs-navy-900 dark:text-white mb-2">
          ${REPORT_PRICE} Complete Retirement Report (Instant PDF)
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
          {isTeacher
            ? "Your teacher report uses the RetirementPlus credit already in this estimate and the published MTRS Option C survivor factors, then compares Options A, B, and C in a printable PDF."
            : "Your report compares Options A, B, and C with survivor math, applies the Massachusetts COLA rule to lifetime totals, and gives you a printable PDF for your retirement board appointment."}
        </p>

        <a href="/samples/masspension-retirement-report.pdf" target="_blank" rel="noopener noreferrer" className="mb-4 inline-block text-sm underline">
          View sample report (PDF)
        </a>

        {/* Honest, real teaser */}
        {replacementRatio !== null && (
          <div className="mb-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4 border border-slate-100 dark:border-slate-700">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Your estimated pension replaces about{" "}
              <strong className="text-mrs-navy-900 dark:text-white">{replacementRatio}% of your salary</strong>. Most
              retirees need 70&ndash;85% of pre-retirement income. The full report lays out your options and where the
              gaps are — a professional PDF you can keep or take to an advisor.
            </p>
          </div>
        )}

        <div className="mb-5 grid gap-4 lg:grid-cols-[minmax(0,280px)_1fr] lg:items-stretch">
          <ReportPreview data={data} source={isTeacher ? "teachers" : "calculator"} />
          <div className="grid gap-3 content-start">
            {deliverables.map((f) => (
              <div key={f} className="flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2">
                <CheckCircle className="h-3.5 w-3.5 text-mrs-gold-600 flex-shrink-0" />
                <span className="text-sm text-slate-700 dark:text-slate-300">{f}</span>
              </div>
            ))}
          </div>
        </div>

        {lockContent}

        {isTeacher ? (
          <div className="rounded-2xl bg-mrs-navy-900 px-4 py-5 text-white shadow-md sm:px-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-mrs-gold-400">
              Next step
            </p>
            <p className="mt-2 text-lg font-bold leading-snug">
              {checkoutDisabled
                ? "Enter the spouse/beneficiary age above, then get your $39 report."
                : "Get your personalized Options A/B/C PDF for $39."}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-blue-100">
              One-time payment. Instant PDF with your MTRS figures, Option C survivor math, lifetime totals, and a printable copy for your board appointment.
            </p>
            <Button
              onClick={buyReport}
              disabled={buying || (checkoutDisabled && !lockedCheckoutInteractive)}
              size="lg"
              className="mt-4 h-14 w-full bg-mrs-gold-400 text-base font-bold text-mrs-navy-900 hover:bg-yellow-300"
            >
              {buying ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Starting checkout…
                </>
              ) : (
                <>
                  <Download className="mr-2 h-5 w-5" />
                  Get my $39 report
                </>
              )}
            </Button>
            <p className="mt-3 text-xs text-slate-300">
              One-time payment · Instant PDF · 30-day money-back guarantee
            </p>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <Button
              onClick={buyReport}
              disabled={buying || (checkoutDisabled && !lockedCheckoutInteractive)}
              className="bg-gradient-to-r from-mrs-gold-500 to-mrs-gold-600 hover:from-mrs-gold-400 hover:to-mrs-gold-500 text-white font-bold w-full sm:w-auto"
            >
              {buying ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Starting checkout…
                </>
              ) : (
                <>
                  <Download className="mr-2 h-4 w-4" />
                  Get My Report — ${REPORT_PRICE} one-time
                </>
              )}
            </Button>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              One-time payment · Instant PDF · 30-day money-back guarantee
            </span>
          </div>
        )}
        <CheckoutTrustStrip />

      </CardContent>
    </Card>
  )
}

export function ResultsUpsellSection({
  data,
  reportData,
  surface,
  reportCardId,
  emailCardId = "email-my-estimate",
  emailInputId = "email-my-estimate-input",
  showReportOffer = true,
  checkoutDisabled = false,
  lockContent,
  onLockedCheckoutClick,
}: {
  data: ResultsUpsellData
  reportData?: ReportData
  showReportOffer?: boolean
  /** Analytics surface. The MTRS calculator passes "mtrs". */
  surface?: string
  /** Scroll target for the "save as PDF" jump link. */
  reportCardId?: string
  emailCardId?: string
  emailInputId?: string
  checkoutDisabled?: boolean
  lockContent?: ReactNode
  onLockedCheckoutClick?: () => void
}) {
  const { isPremium, subscriptionStatus } = useSubscriptionStatus()
  const showUpsell = showReportOffer && !isPremium && subscriptionStatus !== "loading"

  // Results screen reached = a completed calculation. Fired once per mount.
  useEffect(() => {
    trackFunnelEvent("calculator_completed", { group: data.group })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="mt-10 space-y-4 print:hidden">
      <div className="flex items-center gap-2">
        <Badge variant="outline" className="text-xs">Next steps</Badge>
        <div className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
      </div>
      {showUpsell && (
        <ReportUpsell
          data={data}
          reportData={reportData}
          surface={surface}
          reportCardId={reportCardId}
          checkoutDisabled={checkoutDisabled}
          lockContent={lockContent}
          onLockedCheckoutClick={onLockedCheckoutClick}
        />
      )}
      <ResultsEmailCapture data={data} source={surface} cardId={emailCardId} inputId={emailInputId} />
      <PreFilingChecklistCard />
      <details className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/40 px-4 py-3">
        <summary className="cursor-pointer text-[15px] font-medium text-slate-800 dark:text-slate-100">
          Optional: ask for a free advisor match
        </summary>
        <p className="mt-3 text-[15px] leading-relaxed text-slate-700 dark:text-slate-200">
          If you open this form, your name, email, phone, ZIP, retirement timing, and savings range are sent to Mass Pension so we can pass them to a participating financial advisor. We do not sell the list to marketers. Mass Pension may be paid by the advisor. That payment does not change the estimate above.
        </p>
        <div className="mt-4">
          <AdvisorLeadCard
            context={`Pension estimate: ${Math.round(data.annualPension)}/yr · ${data.group} · age ${data.age} · ${data.yearsOfService} YOS`}
          />
        </div>
      </details>
    </div>
  )
}
