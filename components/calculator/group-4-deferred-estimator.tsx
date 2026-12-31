"use client"

import { ReviewInvitation } from "@/components/review-invitation"
import { useState, type FormEvent } from "react"
import { estimateGroup4Deferred } from "@/lib/group-4-deferred-retirement"

const dollars = new Intl.NumberFormat("en-US", {style: "currency", currency: "USD"})

export function Group4DeferredEstimator() {
  const [result, setResult] = useState<ReturnType<typeof estimateGroup4Deferred> | null>(null)
  function calculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    // IDs bind inputs locally without serializing dates/pay in a native submission.
    const input = (id: string) => event.currentTarget.elements.namedItem(id) as HTMLInputElement | null
    const field = (id: string) => input(id)?.value ?? ""
    setResult(estimateGroup4Deferred({
      birthDate: field("birthDate"),
      separationDate: field("separationDate"),
      benefitStartDate: field("benefitStartDate"),
      serviceYears: field("serviceYears") === "" ? NaN : Number(field("serviceYears")),
      serviceMonths: field("serviceMonths") === "" ? NaN : Number(field("serviceMonths")),
      averageCompensationCents: /^\d+(\.\d{1,2})?$/.test(field("compensation"))
        ? Math.round(Number(field("compensation")) * 100) : NaN,
      confirmedScope: input("confirmedScope")?.checked === true,
    }))
  }
  const inputClass = "block w-full rounded-md border bg-background px-3 py-2"
  return (
    <>
    <form onSubmit={calculate} onChange={() => setResult(null)} className="space-y-5 rounded-lg border p-5">
      <label className="flex items-start gap-3 text-sm">
        <input className="mt-1" type="checkbox" id="confirmedScope" required />
        <span>I confirm all the conditions listed above apply to my estimate.</span>
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label>Date of birth<input className={inputClass} id="birthDate" type="date" required /></label>
        <label>Date you left Group 4 service<input className={inputClass} id="separationDate" type="date" required /></label>
        <label>Benefit start date<input className={inputClass} id="benefitStartDate" type="date" required /></label>
        <label>Average annual regular compensation ($)
          <input className={inputClass} id="compensation" type="number" min="0.01" max="1000000" step="0.01" required />
        </label>
        <label>Full years of creditable service<input className={inputClass} id="serviceYears" type="number" min="20" max="29" step="1" required /></label>
        <label>Additional full months of creditable service<input className={inputClass} id="serviceMonths" type="number" min="0" max="11" step="1" defaultValue="0" required /></label>
      </div>
      <button className="rounded-md bg-primary px-4 py-2 text-primary-foreground" type="submit">Estimate monthly pension</button>
      <div aria-live="polite">
        {result && (result.ok ? (
          <div className="space-y-1 rounded-md border p-4">
            <p className="text-xl font-semibold">{dollars.format(result.monthlyCents / 100)} per month</p>
            <p className="text-sm">Option A estimate before taxes. Age when you left: {result.separationAge}. Age at benefit start: {result.startAge}. Group {result.factorGroup} factor: {result.ratePercent.toFixed(1)}% per creditable year.</p>
          </div>
        ) : <p role="alert" className="text-sm">{result.error}</p>)}
      </div>
    </form>
    {result?.ok && <ReviewInvitation />}
    </>
  )
}
