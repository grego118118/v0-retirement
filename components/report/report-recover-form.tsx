"use client"

import { FormEvent, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Loader2, Mail } from "lucide-react"

const GENERIC_SUCCESS = "If we found a paid report for that email, we just sent your download link."

export function ReportRecoverForm() {
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle")
  const [message, setMessage] = useState("")

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus("submitting")
    setMessage("")

    try {
      const response = await fetch("/api/report/resend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      })
      const data = await response.json().catch(() => ({}))

      if (response.status === 429) {
        setStatus("error")
        setMessage(data.error || "Too many requests. Please try again in a little while.")
        return
      }

      if (!response.ok) {
        setStatus("error")
        setMessage(data.error || "A valid email address is required.")
        return
      }

      setStatus("done")
      setMessage(data.message || GENERIC_SUCCESS)
    } catch {
      setStatus("error")
      setMessage("We couldn't send the email right now. Please try again shortly.")
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 text-left">
      <div className="space-y-2">
        <Label htmlFor="report-recover-email">Email used at checkout</Label>
        <Input
          id="report-recover-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
        />
      </div>
      <Button
        type="submit"
        className="w-full bg-mrs-gold-500 hover:bg-mrs-gold-600 text-white font-bold"
        disabled={status === "submitting"}
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Sending link
          </>
        ) : (
          <>
            <Mail className="mr-2 h-4 w-4" />
            Resend my report link
          </>
        )}
      </Button>
      {message && (
        <p
          role="status"
          className={status === "error" ? "text-sm text-red-600" : "text-sm text-slate-700 dark:text-slate-200"}
        >
          {message}
        </p>
      )}
    </form>
  )
}
