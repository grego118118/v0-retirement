"use client"

import { ReviewInvitation } from "@/components/review-invitation"
import { useState, type FormEvent } from "react"
import { estimateGroup3 } from "@/lib/group-3-state-police"

const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" })

export function Group3Estimator() {
  const [result, setResult] = useState<ReturnType<typeof estimateGroup3> | null>(null)
  function calculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    // IDs only, no names: avoid sending age, salary or service via URL.
    const input = (id: string) => event.currentTarget.elements.namedItem(id) as HTMLInputElement | null
    const field = (id: string) => input(id)?.value ?? ""
    const number = (id: string) => field(id) === "" ? NaN : Number(field(id))
    const salary = field("compensation")
    setResult(estimateGroup3({
      serviceEntry: field("serviceEntry"),
      retirementAge: number("retirementAge"),
      serviceYears: number("serviceYears"),
      serviceMonths: number("serviceMonths"),
      finalCompensationCents: /^\d+(\.\d{1,2})?$/.test(salary) ? Math.round(Number(salary) * 100) : NaN,
      confirmedScope: input("confirmedScope")?.checked === true,
    }))
  }
  const inputClass = "block w-full rounded-md border bg-background px-3 py-2"
  return (
    <>
    <form onSubmit={calculate} onChange={() => setResult(null)} className="space-y-5 rounded-lg border p-5">
      <label className="flex items-start gap-3 text-sm">
        <input className="mt-1" type="checkbox" id="confirmedScope" required />
        <span>I confirm every scope condition above applies to my estimate.</span>
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label>First covered membership
          <select className={inputClass} id="serviceEntry" defaultValue="" required>
            <option value="" disabled>Select membership period</option>
            <option value="before_2012">Before April 2, 2012</option>
            <option value="after_2012">On or after April 2, 2012</option>
          </select>
        </label>
        <label>Age at retirement (last birthday)
          <input className={inputClass} id="retirementAge" type="number" min="18" max="54" step="1" required />
        </label>
        <label>Full years of confirmed State Police service
          <input className={inputClass} id="serviceYears" type="number" min="20" max="36" step="1" required />
        </label>
        <label>Additional full months
          <input className={inputClass} id="serviceMonths" type="number" min="0" max="11" step="1" defaultValue="0" required />
        </label>
        <label className="sm:col-span-2">Regular compensation for the final 12 months ($)
          <input className={inputClass} id="compensation" type="number" min="0.01" max="1000000" step="0.01" required />
        </label>
      </div>
      <button className="rounded-md bg-primary px-4 py-2 text-primary-foreground" type="submit">Estimate Option A pension</button>
      <div aria-live="polite">
        {result && (result.ok ? (
          <div className="space-y-1 rounded-md border p-4">
            <p className="text-xl font-semibold">{dollars.format(result.monthlyCents / 100)} per month</p>
            <p>{dollars.format(result.annualCents / 100)} per year ({result.percentage.toFixed(3).replace(/0+$/, "").replace(/\.$/, "")}% of final regular compensation).</p>
            <p className="text-sm">Gross Option A estimate before taxes, deductions or future COLA.{result.capped ? " The 75% base cap applies." : ""}</p>
          </div>
        ) : <p role="alert" className="text-sm">{result.error}</p>)}
      </div>
    </form>
    {result?.ok && <ReviewInvitation />}
    </>
  )
}
