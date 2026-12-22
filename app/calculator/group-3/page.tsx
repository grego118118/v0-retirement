import type { Metadata } from "next"
import Link from "next/link"
import { Group3Estimator } from "@/components/calculator/group-3-estimator"
import { GROUP_3_CHART } from "@/lib/group-3-state-police"

export const metadata: Metadata = {
  title: "Massachusetts State Police Group 3 Option A Pension Estimate",
  description: "Estimate a limited Massachusetts State Police service retirement pension before age 55 using final 12-month pensionable pay and the applicable Group 3 percentage schedule.",
  alternates: { canonical: "https://www.masspension.com/calculator/group-3" },
}

export default function Group3CalculatorPage() {
  return (
    <main className="container mx-auto max-w-3xl space-y-5 px-4 py-10">
      <Link className="underline" href="/calculator">Back to pension calculators</Link>
      <h1 className="text-3xl font-bold">Massachusetts State Police Group 3 pension estimate</h1>
      <p>Group 3 has its own statutory formula. It is not the general pension calculator. For a qualified ordinary service retirement before age 55, the base percentage starts at 60% for members before April 2, 2012, and 50% for members on or after that date. Full months beyond 20 years add at annual rates of 3 and 2.5 percentage points respectively, up to a 75% base allowance.</p>
      <p className="font-semibold">This free estimator covers only the following cases:</p>
      <ul className="list-disc space-y-1 pl-6 text-sm">
        <li>Your board has confirmed Group 3 classification as a sworn Massachusetts State Police officer and at least 20 full qualifying State Police years.</li>
        <li>All service entered is confirmed qualifying State Police service, and you are voluntarily retiring directly from active service before age 55.</li>
        <li>Your compensation is the eligible regular compensation for your final 12 months of creditable service, not gross pay or the highest three or five years.</li>
        <li>You want the ordinary non-veteran Option A benefit without transferred or purchased service, disability retirement, alternative statutory provisions or supplements.</li>
      </ul>
      <p className="text-sm">If any of these conditions do not apply, including age 55 or older, mixed service, Options B/C, deferred retirement or veteran allowances, ask the retirement board for an individual estimate. The state’s own general pension estimator also refers State Police members to the board. This estimate is not an eligibility determination or an official award.</p>
      <Group3Estimator />
      <p className="text-sm">Sources: <a className="underline" href={GROUP_3_CHART}>MSRB Group 3 percentage chart</a>; <a className="underline" href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32/Section26">M.G.L. c.32 §26</a>; <a className="underline" href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32/Section28A">§28A</a>. <a className="underline" href="https://www.mass.gov/info-details/retirement-pension-estimator">Contact the retirement board for an official estimate.</a></p>
    </main>
  )
}
