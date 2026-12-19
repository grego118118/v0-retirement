"use client"

import { useEffect } from "react"
import { trackFunnelEvent } from "@/lib/analytics/funnel"

export function ReportPurchaseTracker({
  sessionId,
  paid,
  value = 39,
}: {
  sessionId: string
  paid: boolean
  value?: number
}) {
  useEffect(() => {
    if (!paid || !sessionId) return
    const key = `masspension-purchase:${sessionId}`
    try {
      if (sessionStorage.getItem(key)) return
      sessionStorage.setItem(key, "1")
    } catch {
      // Private mode can block sessionStorage; still record the purchase once per mount.
    }
    trackFunnelEvent("purchase", {
      transaction_id: sessionId,
      value,
      currency: "USD",
      item_name: "Complete Retirement Report",
    })
  }, [paid, sessionId, value])

  return null
}
