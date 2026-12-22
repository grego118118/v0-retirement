"use client"

import { useState, type FormEvent } from "react"
import { categories, plans, tiers, validateReport } from "@/lib/estimate-feedback"

const field = "block mt-1 w-full min-w-0 rounded-lg border border-slate-400 bg-background p-2.5 text-base font-normal text-foreground"

export function FeedbackForm() {
  const [error, setError] = useState("")
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending) return
    const data = Object.fromEntries(new FormData(event.currentTarget))
    const problem = validateReport(data)
    setError(problem)
    if (problem) return
    setSending(true)
    try {
      const result = await fetch("/api/feedback", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data), credentials: "omit", referrerPolicy: "no-referrer"
      })
      if (result.status === 202 && (await result.json()).accepted) setSent(true)
      else setError(result.status === 429 ? "Please wait ten minutes before trying again." : "We couldn’t confirm delivery. Please try again later.")
    } catch {
      setError("We couldn’t confirm delivery. Check your connection and try again.")
    } finally {
      setSending(false)
    }
  }

  if (sent) return <p role="status" className="p-4 text-center font-medium">Thank you. Your report was submitted for review.</p>
  return (
    <form onSubmit={submit} className="mx-auto max-w-xl text-left text-base font-normal normal-case tracking-normal text-foreground">
      <fieldset disabled={sending} className="min-w-0 space-y-4">
        <p>Tell us what looks wrong. We only email what you enter here to the MassPension team at Go Web Automations. Your estimate and calculator inputs stay out of the report.</p>
        <label className="block font-medium">Issue
          <select name="category" className={field}>{categories.map(x => <option key={x}>{x}</option>)}</select>
        </label>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="font-medium">Group or plan (optional)
            <select className={field} name="plan"><option value="">Unsure</option>{plans.map(x => <option key={x}>{x}</option>)}</select>
          </label>
          <label className="font-medium">Tier (optional)
            <select className={field} name="tier"><option value="">Unsure</option>{tiers.map(x => <option key={x}>{x}</option>)}</select>
          </label>
        </div>
        <label className="block font-medium">What did you expect to happen?
          <span className="block text-sm font-normal">Leave out names, dates of birth, salaries, ID numbers and contact details. Use 12–1,200 characters.</span>
          <textarea required minLength={12} maxLength={1200} rows={4} name="details" className={field} placeholder="For example, I expected my service credit to include partial years." />
        </label>
        <label className="block font-medium">Mass.gov or MTRS link (optional)
          <input name="source" type="url" maxLength={300} className={field} />
        </label>
        <label className="block font-medium">Email for follow-up (optional)
          <input name="email" type="email" maxLength={200} autoComplete="off" className={field} />
        </label>
        <label className="flex items-start gap-2"><input type="checkbox" name="safe" required className="mt-1 h-5 w-5 shrink-0" />I left personal and financial details out of my description.</label>
        {error && <p role="alert" className="text-red-700 dark:text-red-300">{error}</p>}
        <button type="submit" className="rounded-lg bg-blue-800 px-5 py-3 font-semibold text-white hover:bg-blue-900 disabled:opacity-60">{sending ? "Sending…" : "Send report"}</button>
      </fieldset>
    </form>
  )
}

export function EstimateFeedback() {
  return (
    <details className="mx-auto mt-4 max-w-xl print:hidden">
      <summary className="cursor-pointer py-2 text-base font-medium text-blue-800 underline underline-offset-4 dark:text-blue-300">Report a calculation issue</summary>
      <div className="mt-2 rounded-xl border bg-background p-4"><FeedbackForm /></div>
    </details>
  )
}
