"use client"

import { useId, useState } from "react"
import Link from "next/link"
import { trackFunnelEvent } from "@/lib/analytics/funnel"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Mail, ShieldCheck } from "lucide-react"

export type ChecklistSignupSource = "blog_post" | "cola_guide" | "teachers" | "checklist"

const CONSENT =
  "Email me the Massachusetts retirement checklist and COLA bill alerts (H.2812 / S.1817). I can unsubscribe anytime."

type SignupStatus = "confirmation_sent" | "already_subscribed" | "saved"

export function ChecklistSignup({
  source,
  className = "",
}: {
  source: ChecklistSignupSource
  className?: string
}) {
  const id = useId()
  const [email, setEmail] = useState("")
  const [consent, setConsent] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [status, setStatus] = useState<SignupStatus | null>(null)
  const [error, setError] = useState("")

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setError("")

    if (!consent) {
      setError("Check the box so we know you want the checklist and COLA alerts.")
      return
    }
    if (!email.includes("@")) {
      setError("Enter a valid email address.")
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch("/api/email/list-signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, consent: true, source }),
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) {
        const message = typeof data.error === "string" ? data.error : "Couldn't sign you up. Please try again."
        setError(message)
        toast.error(message)
        return
      }

      const next = (data.status || "confirmation_sent") as SignupStatus
      setStatus(next)
      if (next === "confirmation_sent" || next === "saved") {
        trackFunnelEvent("email_signup", { source })
      }
      if (next === "confirmation_sent") {
        toast.success("Check your inbox to confirm.")
      }
    } catch {
      setError("Couldn't sign you up. Please try again.")
      toast.error("Couldn't sign you up. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  if (status) {
    const copy =
      status === "confirmation_sent"
        ? "Check your inbox and click confirm. We won't add you to COLA alerts until you do. The checklist is also free to read with no email."
        : status === "saved"
          ? "This address was already on our list, so we didn't send another email. You're set for COLA alerts."
          : "You're already confirmed, so we didn't send another email."

    return (
      <Card className={`border-green-200 bg-green-50 dark:bg-green-950/30 dark:border-green-900 ${className}`}>
        <CardContent className="flex items-start gap-3 py-6">
          <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-semibold text-green-900 dark:text-green-200">
              {status === "confirmation_sent" ? "Confirmation sent." : "You're on the list."}
            </p>
            <p className="text-sm text-green-800 dark:text-green-300 mt-1">
              {copy}{" "}
              <Link href="/checklist" className="underline font-medium">
                Open the checklist
              </Link>
              .
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card
      className={`border-mrs-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-800 dark:to-slate-800/60 dark:border-slate-700 ${className}`}
    >
      <CardContent className="py-6">
        <div className="flex items-start gap-3 mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-mrs-blue-600/10 flex-shrink-0">
            <Mail className="h-5 w-5 text-mrs-blue-600" aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-bold text-lg text-mrs-navy-900 dark:text-white">
              Get COLA alerts + a free Massachusetts retirement checklist
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
              The checklist covers the year before retirement: the MSRB or MTRS application, Option A/B/C, GIC health
              insurance, service buybacks, and the COLA. When the Legislature grants one, it is 3% of the first $13,000
              — up to $390 a year, not 3% of your whole pension. You can read the checklist free on this site. Confirm
              your email and we&apos;ll send a copy, then write only when the COLA bill (H.2812 / S.1817) actually moves.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3" noValidate>
          <div>
            <label htmlFor={`${id}-email`} className="sr-only">
              Email address
            </label>
            <Input
              id={`${id}-email`}
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              disabled={isLoading}
              required
              className="bg-white dark:bg-slate-900"
              suppressHydrationWarning
            />
          </div>

          <label htmlFor={`${id}-consent`} className="flex items-start gap-2 cursor-pointer select-none">
            <input
              id={`${id}-consent`}
              type="checkbox"
              name="consent"
              checked={consent}
              onChange={(event) => setConsent(event.target.checked)}
              disabled={isLoading}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-mrs-blue-600 focus:ring-mrs-blue-500"
              required
            />
            <span className="text-sm text-slate-700 dark:text-slate-300">{CONSENT}</span>
          </label>

          {error ? (
            <p role="alert" className="text-sm text-red-700 dark:text-red-300">
              {error}
            </p>
          ) : null}

          <Button
            type="submit"
            disabled={isLoading}
            className="bg-mrs-blue-600 hover:bg-mrs-blue-700 text-white"
            suppressHydrationWarning
          >
            {isLoading ? "Sending…" : "Email me the checklist"}
          </Button>
        </form>

        <p className="text-xs text-slate-500 dark:text-slate-400 mt-3 flex items-center gap-1">
          <ShieldCheck className="h-3 w-3" aria-hidden="true" />
          We email a confirmation link first. No separate account. Unsubscribe in every email.
        </p>
      </CardContent>
    </Card>
  )
}
