"use client"

import { useId, useMemo, useState } from "react"
import dynamic from "next/dynamic"
import { track } from "@vercel/analytics"
import { toast } from "sonner"
import { CheckCircle, Mail, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { CHECKLIST_STORAGE_KEY, CHECKLIST_UNLOCK_EVENT } from "@/lib/retirement-checklist"

const MaRetirementChecklist = dynamic(
  () => import("@/components/checklist/ma-retirement-checklist").then((mod) => mod.MaRetirementChecklist),
  { loading: () => <p className="text-sm text-green-800">Loading your checklist…</p> }
)
import {
  SIGNUP_GROUPS,
  normalizeSignupGroup,
  type ChecklistSource,
  type SignupGroup,
} from "@/lib/email/checklist-signup"

interface ChecklistSignupProps {
  source: ChecklistSource
  /** Calculator or teachers page can pre-select a group. The visitor can change it. */
  defaultGroup?: string
  className?: string
  /**
   * "inline" renders the checklist in the success state (blog, teachers, results).
   * "anchor" unlocks the checklist already on the page (the /retirement-checklist gate).
   */
  delivery?: "inline" | "anchor"
}

const GROUP_LABELS: Record<SignupGroup, string> = {
  "1": "Group 1 — general employees",
  "2": "Group 2",
  "3": "Group 3 — State Police",
  "4": "Group 4 — police, fire, some corrections",
  teacher: "Teacher (MTRS)",
}

const selectClassName =
  "flex min-h-[44px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"

export function ChecklistSignup({
  source,
  defaultGroup,
  className = "",
  delivery = "inline",
}: ChecklistSignupProps) {
  const fieldId = useId()
  const initialGroup = normalizeSignupGroup(defaultGroup) ?? ""
  const [email, setEmail] = useState("")
  const [group, setGroup] = useState<string>(initialGroup)
  const [year, setYear] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [emailStatus, setEmailStatus] = useState<"sent" | "skipped" | "failed" | "already-subscribed" | null>(null)

  const years = useMemo(() => {
    const start = new Date().getFullYear()
    return Array.from({ length: 31 }, (_, index) => start + index)
  }, [])

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!email.includes("@")) {
      toast.error("Please enter a valid email address")
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          checklist: true,
          source,
          group: group || undefined,
          retirementYear: year || undefined,
        }),
      })
      const payload = await response.json().catch(() => ({}))
      if (!response.ok) {
        toast.error(payload.error || "Couldn't sign you up. Please try again.")
        return
      }

      track("email_signup", { source })
      try {
        sessionStorage.setItem(CHECKLIST_STORAGE_KEY, "1")
      } catch {
        // Storage can fail in private mode. The success state still shows the checklist.
      }
      window.dispatchEvent(new Event(CHECKLIST_UNLOCK_EVENT))
      setEmailStatus(payload.emailStatus ?? "skipped")
      if (delivery === "anchor") {
        document.getElementById("ma-retirement-checklist")?.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    } catch {
      toast.error("Couldn't sign you up. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  if (emailStatus) {
    const emailNote =
      emailStatus === "sent"
        ? "We also emailed you a link to this checklist."
        : emailStatus === "failed"
          ? "We saved your signup, but the email didn't go out. The checklist is right here."
          : emailStatus === "already-subscribed"
            ? "You were already on the list. Here's the checklist again."
            : "Your checklist is below."

    return (
      <Card className={`border-green-200 bg-green-50 dark:bg-green-950/30 dark:border-green-900 ${className}`}>
        <CardContent className="py-6">
          <div className="flex items-start gap-3 mb-6">
            <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-green-900 dark:text-green-200">You're on the COLA and pension-law list.</h3>
              <p className="text-sm text-green-800 dark:text-green-300 mt-1">{emailNote} Unsubscribe anytime from any email.</p>
            </div>
          </div>
          {delivery === "inline" && <MaRetirementChecklist />}
        </CardContent>
      </Card>
    )
  }

  return (
    <Card
      data-testid="checklist-signup"
      className={`border-mrs-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-800 dark:to-slate-800/60 dark:border-slate-700 ${className}`}
    >
      <CardContent className="py-6">
        <div className="flex items-start gap-3 mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-mrs-blue-600/10 flex-shrink-0">
            <Mail className="h-5 w-5 text-mrs-blue-600" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white">
              Get COLA & pension law alerts + free MA Retirement Checklist
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
              Filing deadlines, documents, Option A/B/C, buybacks, GIC health insurance, and the Social Security
              WEP/GPO repeal — plus an email when the COLA bills actually move.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3" aria-describedby={`${fieldId}-consent ${fieldId}-unsubscribe`}>
          <div className="space-y-1.5">
            <Label htmlFor={`${fieldId}-email`}>Email</Label>
            <Input
              id={`${fieldId}-email`}
              type="email"
              name="email"
              autoComplete="email"
              required
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              disabled={isLoading}
              className="bg-white dark:bg-slate-900"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor={`${fieldId}-group`}>Retirement group (optional)</Label>
              <select
                id={`${fieldId}-group`}
                name="group"
                value={group}
                onChange={(event) => setGroup(event.target.value)}
                disabled={isLoading}
                className={`${selectClassName} bg-white dark:bg-slate-900`}
              >
                <option value="">Select a group</option>
                {SIGNUP_GROUPS.map((value) => (
                  <option key={value} value={value}>
                    {GROUP_LABELS[value]}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor={`${fieldId}-year`}>Target retirement year (optional)</Label>
              <select
                id={`${fieldId}-year`}
                name="retirementYear"
                value={year}
                onChange={(event) => setYear(event.target.value)}
                disabled={isLoading}
                className={`${selectClassName} bg-white dark:bg-slate-900`}
              >
                <option value="">Select a year</option>
                {years.map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <p id={`${fieldId}-consent`} className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            By signing up you agree to receive Massachusetts COLA and pension-law alerts, and this free checklist, at
            this email address.
          </p>
          <p id={`${fieldId}-unsubscribe`} className="text-xs text-slate-500 dark:text-slate-400 flex items-start gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 mt-0.5 flex-shrink-0" aria-hidden="true" />
            <span>Unsubscribe in one click from any email. We never sell or share your address.</span>
          </p>

          <Button type="submit" disabled={isLoading} className="w-full sm:w-auto bg-mrs-blue-600 hover:bg-mrs-blue-700 text-white">
            {isLoading ? "Signing up..." : "Send me the checklist"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
