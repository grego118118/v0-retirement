"use client"

import { useState } from "react"
import { Eye, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { formatCurrency } from "@/lib/utils"
import { trackFunnelEvent } from "@/lib/analytics/funnel"

export type ReportPreviewSource = "calculator" | "teachers"

export interface ReportPreviewData {
  annualPension: number
  averageSalary: number
  group: string
  age: number
  yearsOfService: number
}

const SAMPLE_PAGES = [
  {
    id: "summary",
    title: "Calculation summary",
    caption: "Personal details, salary average, years of service, and the base pension from your estimate.",
  },
  {
    id: "options",
    title: "Options A, B, and C",
    caption: "Side-by-side annual and monthly amounts, reductions, and the Option C survivor benefit.",
  },
  {
    id: "lifetime",
    title: "Lifetime dollars and break-even",
    caption: "Lifetime totals, break-even ages, survivor scenarios, and the Massachusetts COLA assumption.",
  },
] as const

function LockedTable({ rows, onPreview }: { rows: string[]; onPreview?: () => void }) {
  const overlay = (
    <span className="inline-flex items-center gap-1 rounded-full bg-mrs-navy-900/90 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
      <Lock className="h-3 w-3" aria-hidden="true" />
      {onPreview ? "Tap to preview sample pages" : "Unlocks in the paid PDF"}
    </span>
  )

  return (
    <div className="relative overflow-hidden rounded-md border border-slate-200 bg-white">
      <table className="w-full text-left text-[11px] text-slate-500 blur-[3px] select-none" aria-hidden="true">
        <tbody>
          {rows.map((row) => (
            <tr key={row} className="border-b border-slate-100 last:border-0">
              <td className="px-2 py-1.5">{row}</td>
              <td className="px-2 py-1.5 text-right">$••,•••</td>
            </tr>
          ))}
        </tbody>
      </table>
      {onPreview ? (
        <button
          type="button"
          onClick={onPreview}
          className="absolute inset-0 flex cursor-pointer items-center justify-center bg-white/55 hover:bg-white/40"
          aria-label="Open locked report preview"
        >
          {overlay}
        </button>
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-white/55">{overlay}</div>
      )}
    </div>
  )
}

function SamplePage({
  page,
  data,
  source,
  onPreview,
}: {
  page: (typeof SAMPLE_PAGES)[number]
  data: ReportPreviewData
  source: ReportPreviewSource
  onPreview?: () => void
}) {
  const isTeacher = source === "teachers"
  const groupLabel = isTeacher ? "MTRS teacher" : data.group.replace("GROUP_", "Group ")

  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-950">
      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-mrs-blue-600">
        Sample preview · {page.title}
      </p>
      <h4 className="mt-1 font-heading text-base font-bold text-mrs-navy-900 dark:text-white">
        MassPension.com Pension Calculation Report
      </h4>
      <p className="mt-1 text-xs text-slate-500">
        Your headline result is shown. Detailed tables stay locked until checkout.
      </p>

      {page.id === "summary" && (
        <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-xs">
          <div>
            <dt className="text-slate-500">Retirement group</dt>
            <dd className="font-semibold text-slate-800 dark:text-slate-100">{groupLabel}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Age / years</dt>
            <dd className="font-semibold text-slate-800 dark:text-slate-100">
              {data.age} / {data.yearsOfService}
            </dd>
          </div>
          <div>
            <dt className="text-slate-500">Average salary</dt>
            <dd className="font-semibold text-slate-800 dark:text-slate-100">{formatCurrency(data.averageSalary)}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Estimated annual pension</dt>
            <dd className="font-semibold text-slate-800 dark:text-slate-100">{formatCurrency(data.annualPension)}</dd>
          </div>
          {isTeacher && (
            <div className="col-span-2 rounded-md bg-blue-50 px-2 py-1.5 text-[11px] text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              Teacher reports use this MTRS estimate, including the RetirementPlus credit when it is already in your
              calculation, and the published MTRS Option C survivor factors.
            </div>
          )}
        </dl>
      )}

      {page.id === "options" && (
        <div className="mt-3 space-y-2">
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Option A is the full allowance. Option B is slightly reduced. Option C is the joint-and-survivor choice.
          </p>
          <LockedTable
            rows={["Option A annual / monthly", "Option B reduction", "Option C survivor benefit"]}
            onPreview={onPreview}
          />
        </div>
      )}

      {page.id === "lifetime" && (
        <div className="mt-3 space-y-2">
          <p className="text-xs text-slate-600 dark:text-slate-300">
            The paid section applies the Massachusetts COLA rule — 3% of the first $13,000, capped at $390 — to
            lifetime totals and break-even ages. Life expectancy in that illustration comes from the Social Security
            Administration period life table. It is a population average, not a Social Security benefit estimate.
          </p>
          <LockedTable
            rows={[
              "Option A / B / C totals through ages 75–95",
              "Break-even age: Option A vs Option C",
              "Survivor scenario if you die at a given age",
            ]}
            onPreview={onPreview}
          />
        </div>
      )}

      <p className="mt-3 text-[11px] leading-relaxed text-slate-500">{page.caption}</p>
    </article>
  )
}

export function ReportPreview({
  data,
  source,
}: {
  data: ReportPreviewData
  source: ReportPreviewSource
}) {
  const [open, setOpen] = useState(false)
  const isTeacher = source === "teachers"

  const openPreview = () => {
    setOpen(true)
    trackFunnelEvent("report_preview_opened", { source })
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-900/50">
      <div className="mb-2 flex items-center justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-mrs-gold-700 dark:text-mrs-gold-400">
          Sample preview
        </p>
        <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-medium text-slate-500 dark:bg-slate-800">
          Not the paid PDF
        </span>
      </div>

      <div className="overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-950">
        <div className="border-b-2 border-mrs-blue-600 px-3 py-2 text-center">
          <p className="font-heading text-sm font-bold text-mrs-blue-600">MassPension.com</p>
          <p className="text-[11px] text-slate-600 dark:text-slate-300">Pension Calculation Report</p>
        </div>
        <div className="space-y-2 px-3 py-3">
          <p className="text-xs text-slate-500">Your estimate on this page</p>
          <p className="text-lg font-bold text-mrs-navy-900 dark:text-white">
            {formatCurrency(data.annualPension)}
            <span className="ml-1 text-xs font-medium text-slate-500">/ year</span>
          </p>
          <p className="text-[11px] text-slate-600 dark:text-slate-300">
            {isTeacher ? "MTRS teacher" : data.group.replace("GROUP_", "Group ")} · age {data.age} ·{" "}
            {data.yearsOfService} years
          </p>
          <ul className="space-y-1 text-[11px] text-slate-600 dark:text-slate-300">
            <li>Calculation summary</li>
            <li>Options A / B / C with survivor math</li>
            <li>Lifetime totals, break-even, and COLA assumption</li>
            {isTeacher && <li>MTRS Option C factors and RetirementPlus already in the estimate</li>}
          </ul>
          <LockedTable rows={["Lifetime comparison table", "Survivor totals"]} onPreview={openPreview} />
        </div>
      </div>

      <Button
        type="button"
        variant="outline"
        className="mt-3 w-full cursor-pointer border-mrs-navy-900 font-semibold text-mrs-navy-900 hover:bg-mrs-navy-900 hover:text-white"
        onClick={openPreview}
      >
        <Eye className="h-4 w-4" />
        Preview sample pages
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Sample preview of the $39 Complete Retirement Report</DialogTitle>
            <DialogDescription>
              These pages follow the same sections as the paid PDF. Your headline estimate is filled in. Detailed
              breakdown tables stay locked until you buy the report.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-3 md:grid-cols-3">
            {SAMPLE_PAGES.map((page) => (
              <SamplePage key={page.id} page={page} data={data} source={source} onPreview={openPreview} />
            ))}
          </div>
          <p className="text-xs text-slate-500">
            A fictional sample PDF is also available at{" "}
            <a
              href="/samples/masspension-retirement-report.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              /samples/masspension-retirement-report.pdf
            </a>
            .
          </p>
        </DialogContent>
      </Dialog>
    </div>
  )
}
