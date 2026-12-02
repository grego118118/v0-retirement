import Link from "next/link"
import { Calendar, CheckCircle, Clock, ExternalLink, Landmark, Shield } from "lucide-react"
import { Breadcrumbs } from "@/components/seo/breadcrumbs"
import { ChecklistSignup } from "@/components/email/checklist-signup"
import { Button } from "@/components/ui/button"
import {
  CHECKLIST_DISCLAIMER,
  CHECKLIST_PHASES,
  FILING_BOARDS,
} from "@/lib/content/retirement-checklist"

const PHASE_ICON = {
  "one-year": Clock,
  "six-months": Shield,
  "ninety-days": Calendar,
} as const

export default function ChecklistPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="bg-mrs-navy-900 text-white py-14 md:py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <p className="text-mrs-gold-400 text-sm font-semibold tracking-wide uppercase mb-3">
            Free to read
          </p>
          <h1 className="text-3xl md:text-4xl font-heading font-bold tracking-tight mb-4">
            Massachusetts retirement checklist
          </h1>
          <p className="text-lg text-blue-100 leading-relaxed">
            What to do 1 year, 6 months, and 90 days before you retire from Massachusetts public
            service. The MSRB or MTRS application, the Option A/B/C choice, GIC health insurance,
            creditable-service buybacks, and the COLA — in the order they actually come due.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-3xl py-10">
        <Breadcrumbs items={[{ label: "Retirement Checklist" }]} className="mb-8" />

        <ChecklistSignup source="checklist" className="mb-10" />

        <section className="mb-12" aria-labelledby="where-to-file">
          <h2 id="where-to-file" className="text-2xl font-bold text-mrs-navy-900 dark:text-white mb-2">
            Where you file
          </h2>
          <p className="text-slate-600 dark:text-slate-300 mb-4">
            One employer, one board. File with the board that holds your account.
          </p>
          <ul className="space-y-3">
            {FILING_BOARDS.map((board) => (
              <li
                key={board.id}
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4"
              >
                <div className="flex items-start gap-3">
                  <Landmark className="h-5 w-5 text-mrs-blue-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-semibold text-mrs-navy-900 dark:text-white">{board.who}</h3>
                    <p className="text-sm font-medium text-mrs-blue-700 dark:text-blue-300">{board.where}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">{board.detail}</p>
                    <a
                      href={board.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-mrs-blue-600 hover:underline mt-2"
                    >
                      Official site
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {CHECKLIST_PHASES.map((phase) => {
          const Icon = PHASE_ICON[phase.id as keyof typeof PHASE_ICON] ?? CheckCircle
          return (
            <section key={phase.id} id={phase.id} className="mb-12 scroll-mt-24" aria-labelledby={`${phase.id}-heading`}>
              <div className="flex items-center gap-2 mb-2">
                <Icon className="h-5 w-5 text-mrs-gold-600" aria-hidden="true" />
                <h2 id={`${phase.id}-heading`} className="text-2xl font-bold text-mrs-navy-900 dark:text-white">
                  {phase.when}
                </h2>
              </div>
              <p className="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">{phase.summary}</p>
              <ol className="space-y-4">
                {phase.items.map((item) => (
                  <li
                    key={item.id}
                    id={item.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 scroll-mt-24"
                  >
                    <h3 className="font-semibold text-mrs-navy-900 dark:text-white flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-mrs-gold-600 mt-1 flex-shrink-0" aria-hidden="true" />
                      {item.title}
                    </h3>
                    <p className="text-slate-700 dark:text-slate-300 mt-2 leading-relaxed">{item.detail}</p>
                  </li>
                ))}
              </ol>
            </section>
          )
        })}

        <section className="mb-12" aria-labelledby="tools-heading">
          <h2 id="tools-heading" className="text-2xl font-bold text-mrs-navy-900 dark:text-white mb-3">
            Run the numbers before you file
          </h2>
          <p className="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
            The checklist tells you what to ask the board. The calculator shows what a birthday, an
            extra year of service, or Option C does to the allowance.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <Button asChild className="bg-mrs-blue-600 hover:bg-mrs-blue-700 text-white">
              <Link href="/calculator">State pension calculator</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/teachers">Teacher (MTRS) calculator</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/resources/options">Options A, B, and C</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/resources/cola">COLA explained</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/service-guide">Service credit and buybacks</Link>
            </Button>
          </div>
        </section>

        <ChecklistSignup source="checklist" className="mb-10" />

        <aside className="text-sm text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-700 pt-6 leading-relaxed">
          <p className="mb-3">{CHECKLIST_DISCLAIMER}</p>
          <p>
            Bill text:{" "}
            <a className="text-mrs-blue-600 hover:underline" href="https://malegislature.gov/Bills/194/H2812" target="_blank" rel="noopener noreferrer">
              H.2812
            </a>
            {" · "}
            <a className="text-mrs-blue-600 hover:underline" href="https://malegislature.gov/Bills/194/S1817" target="_blank" rel="noopener noreferrer">
              S.1817
            </a>
            . Health insurance:{" "}
            <a className="text-mrs-blue-600 hover:underline" href="https://www.mass.gov/orgs/group-insurance-commission" target="_blank" rel="noopener noreferrer">
              Group Insurance Commission
            </a>
            .
          </p>
        </aside>
      </div>
    </div>
  )
}
