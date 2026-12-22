import type { Metadata } from "next"
import Link from "next/link"
import { Group4DeferredEstimator } from "@/components/calculator/group-4-deferred-estimator"
import { GROUP_4_DEFERRED_CASES_URL } from "@/lib/group-4-deferred-retirement"

export const metadata: Metadata = {
  title: "Massachusetts Group 4 Deferred Retirement Estimate",
  description: "Estimate a narrow set of Massachusetts Group 4 deferred Option A pensions using separate service departure and benefit start dates.",
  alternates: { canonical: "https://www.masspension.com/calculator/group-4/deferred" },
}

export default function Group4DeferredPage() {
  return (
    <main className="container mx-auto max-w-3xl space-y-5 px-4 py-10">
      <Link className="underline" href="/calculator/group-4">Back to Group 4</Link>
      <h1 className="text-3xl font-bold">Group 4 deferred retirement estimate</h1>
      <p>For a narrow set of Massachusetts Group 4 members who leave public service before age 45 and start benefits later. This estimate does not establish eligibility or replace a retirement board estimate.</p>
      <ul className="list-disc space-y-1 pl-6 text-sm">
        <li>You became a member before April 2, 2012.</li>
        <li>Your retirement board confirmed Group 4 classification at separation. You voluntarily left covered public service before age 45 and did not withdraw your retirement contributions.</li>
        <li>You have 20 to fewer than 30 years of creditable service, all counted under Group 4.</li>
        <li>You want the standard non-veteran Option A estimate, without special retirement provisions, mixed service or supplements.</li>
      </ul>
      <p className="text-sm">Benefit starts before age 41, starts at age 55, and February 29 birthdays are not estimated here. Ask your retirement board to confirm any case beyond these limits.</p>
      <Group4DeferredEstimator />
      <p className="text-sm"><a className="underline" href={GROUP_4_DEFERRED_CASES_URL}>Massachusetts PERAC worked examples (Cases 7–9)</a></p>
    </main>
  )
}
