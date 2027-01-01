import { track as vercelTrack } from "@vercel/analytics"

export const FUNNEL_EVENTS = [
  "calculator_completed",
  "report_upsell_viewed",
  "email_signup",
  "email_captured",
  "results_email_capture_viewed",
  "report_checkout_started",
  "report_preview_opened",
  "checkout_started",
  "purchase",
  "teacher_report_locked_viewed",
  "teacher_report_unlocked",
  "teacher_report_checkout_ready",
  "teacher_report_unlock_prompted",
  "report_cta_clicked",
  "email_cta_clicked",
  "upgrade_clicked",
  "calculator_cta_clicked",
] as const

export type FunnelEventName = (typeof FUNNEL_EVENTS)[number] | (string & {})

type EventParams = Record<string, unknown>

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    dataLayer?: unknown[]
  }
}

const recentGaEvents = new Map<string, number>()
const DEDUPE_MS = 1500

function sanitizeParams(params?: EventParams): Record<string, string | number | boolean> | undefined {
  if (!params) return undefined
  const clean: Record<string, string | number | boolean> = {}
  for (const [key, value] of Object.entries(params)) {
    if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
      clean[key] = value
    }
  }
  return Object.keys(clean).length > 0 ? clean : undefined
}

function gaConsentDenied(): boolean {
  if (typeof window === "undefined") return true
  const denied = (window as Window & { gaConsentDenied?: boolean }).gaConsentDenied
  return denied === true
}

function gaEventKey(name: string, params?: EventParams): string {
  return `${name}:${JSON.stringify(sanitizeParams(params) ?? {})}`
}

/** Send a GA4 event when gtag is present. Safe if analytics never loaded. */
export function sendGa4Event(name: string, params?: EventParams): void {
  if (typeof window === "undefined") return
  if (gaConsentDenied()) return
  const gtag = window.gtag
  if (typeof gtag !== "function") return

  const key = gaEventKey(name, params)
  const now = Date.now()
  const previous = recentGaEvents.get(key)
  if (previous && now - previous < DEDUPE_MS) return
  recentGaEvents.set(key, now)

  try {
    const payload = sanitizeParams(params)
    if (payload) gtag("event", name, payload)
    else gtag("event", name)
  } catch {
    // Analytics must never break the product flow.
  }
}

/**
 * Record a funnel event in Vercel Analytics and GA4.
 * Each destination is called once per invocation.
 */
export function trackFunnelEvent(name: FunnelEventName, params?: EventParams): void {
  try {
    vercelTrack(name, params as Record<string, string | number | boolean | null> | undefined)
  } catch {
    // Keep GA4 forwarding independent of Vercel Analytics.
  }
  sendGa4Event(name, params)
}

export function resetFunnelEventDedupeForTests(): void {
  recentGaEvents.clear()
}
