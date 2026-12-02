"use client"

import { useEffect, useState, type ReactNode } from "react"
import { useSearchParams } from "next/navigation"
import { CHECKLIST_STORAGE_KEY, CHECKLIST_UNLOCK_EVENT } from "@/lib/retirement-checklist"

/**
 * Shows the full checklist after a signup on this browser, or when the
 * welcome email lands on ?view=checklist. Otherwise shows the preview.
 */
export function ChecklistGate({
  preview,
  children,
}: {
  preview: ReactNode
  children: ReactNode
}) {
  const params = useSearchParams()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fromEmail = params.get("view") === "checklist"
    let stored = false
    try {
      stored = sessionStorage.getItem(CHECKLIST_STORAGE_KEY) === "1"
    } catch {
      stored = false
    }
    if (fromEmail || stored) {
      setOpen(true)
      if (fromEmail) {
        try {
          sessionStorage.setItem(CHECKLIST_STORAGE_KEY, "1")
        } catch {
          // Private mode can block storage; the query param still unlocks this view.
        }
      }
    }

    const onUnlock = () => setOpen(true)
    window.addEventListener(CHECKLIST_UNLOCK_EVENT, onUnlock)
    return () => window.removeEventListener(CHECKLIST_UNLOCK_EVENT, onUnlock)
  }, [params])

  return (
    <div id="ma-retirement-checklist">
      {open ? children : preview}
    </div>
  )
}
