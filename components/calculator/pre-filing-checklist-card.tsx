import {
  PRE_FILING_CHECKLIST_DISCLAIMER,
  PRE_FILING_CHECKLIST_INTRO,
  PRE_FILING_CHECKLIST_ITEMS,
  PRE_FILING_CHECKLIST_TITLE,
} from "@/lib/content/pre-filing-checklist"

export function PreFilingChecklistCard({ className = "" }: { className?: string }) {
  return (
    <section
      id="pre-filing-checklist"
      className={`rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900 ${className}`}
    >
      <h2 className="text-lg font-bold text-mrs-navy-900 dark:text-white">{PRE_FILING_CHECKLIST_TITLE}</h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        {PRE_FILING_CHECKLIST_INTRO}
      </p>
      <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
        {PRE_FILING_CHECKLIST_ITEMS.map((item) => (
          <li key={item.id}>
            <strong>{item.title}.</strong> {item.detail}
          </li>
        ))}
      </ol>
      <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">{PRE_FILING_CHECKLIST_DISCLAIMER}</p>
    </section>
  )
}
