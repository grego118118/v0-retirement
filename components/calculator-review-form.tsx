"use client"

import { useRef, useState, type FormEvent } from "react"
import { validateCalculatorReview } from "@/lib/calculator-review"

export function CalculatorReviewForm() {
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState("")
  const [usedCalculator, setUsedCalculator] = useState(false)
  const [publicationConsent, setPublicationConsent] = useState(false)
  const [busy, setBusy] = useState(false)
  const [accepted, setAccepted] = useState(false)
  const [error, setError] = useState("")
  const id = useRef<string | null>(null)
  const honeypot = useRef<HTMLInputElement>(null)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy || accepted) return
    id.current ??= crypto.randomUUID()
    const data = { id: id.current, rating, comment, publicationConsent, usedCalculator, website: honeypot.current?.value || "" }
    const invalid = validateCalculatorReview(data)
    if (invalid) { setError(invalid); return }
    setBusy(true)
    setError("")
    try {
      const response = await fetch("/api/calculator-reviews", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data), cache: "no-store", referrerPolicy: "same-origin",
      })
      if (response.status === 202) setAccepted(true)
      else if (response.status === 429) setError("Please wait before submitting another review.")
      else if (response.status === 400) setError("Check your selections and remove identifying or financial details.")
      else setError("Reviews are unavailable right now. Please try again later.")
    } catch {
      setError("Could not submit your review. Please try again.")
    } finally {
      setBusy(false)
    }
  }

  if (accepted) return (
    <div role="status" className="space-y-2 rounded-lg border p-4 text-foreground">
      <p>Thank you for sharing your honest experience. Your review is private unless you gave publication permission and it passes privacy and spam moderation.</p>
      <p className="text-sm">Save this anonymous reference if you want to request removal: <strong className="break-all">{id.current}</strong></p>
    </div>
  )

  return (
    <form onSubmit={submit} className="space-y-5 rounded-xl border bg-card p-5 sm:p-7">
      <fieldset disabled={busy} className="space-y-2">
        <legend className="font-semibold">How was your calculator experience?</legend>
        <div className="flex flex-wrap gap-2">
          {[1, 2, 3, 4, 5].map(value => (
            <label key={value} className="flex min-h-11 items-center gap-1 rounded-md border px-3 py-2 focus-within:ring-2 focus-within:ring-ring">
              <input type="radio" name="rating" value={value} checked={rating === value} onChange={() => setRating(value)} required aria-label={value + (value === 1 ? " star" : " stars")} />
              <span aria-hidden="true">{value} ★</span>
            </label>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">One = very poor, five = excellent. All ratings are welcome.</p>
      </fieldset>
      <div>
        <label className="block font-medium" htmlFor="review-comment">Comment (optional)</label>
        <textarea id="review-comment" value={comment} onChange={event => setComment(event.target.value)} maxLength={500} disabled={busy} rows={4} className="mt-2 w-full rounded-md border bg-background p-3" aria-describedby="review-privacy" />
        <p id="review-privacy" className="mt-1 text-sm text-muted-foreground">Ordinary numbers such as Group 2 are fine. Do not include names, employers, contact details, identifying numbers, salary, pension amounts or other personal information. {comment.length}/500</p>
      </div>
      <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
        <input ref={honeypot} name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="flex items-start gap-3 text-sm"><input className="mt-1" type="checkbox" required disabled={busy} checked={usedCalculator} onChange={event => setUsedCalculator(event.target.checked)} />I confirm I used the free MassPension calculator and this review reflects my own experience.</label>
      <label className="flex items-start gap-3 text-sm"><input className="mt-1" type="checkbox" disabled={busy} checked={publicationConsent} onChange={event => setPublicationConsent(event.target.checked)} />I give permission for MassPension to publish this review anonymously after moderation. Leave unchecked to keep feedback private.</label>
      {error && <p role="alert" className="text-sm text-red-700 dark:text-red-300">{error}</p>}
      <button type="submit" disabled={busy} className="min-h-11 w-full rounded-lg bg-primary px-4 py-2 font-medium text-primary-foreground disabled:opacity-50 sm:w-auto">{busy ? "Submitting…" : "Submit review"}</button>
    </form>
  )
}
