import { ExternalLink } from "lucide-react"
import {
  CHECKLIST_DISCLAIMER,
  CHECKLIST_OFFICIAL_LINKS,
  CHECKLIST_SECTIONS,
} from "@/lib/retirement-checklist"

/**
 * Full Massachusetts filing checklist. Safe to render from a server page or
 * from the client signup success state.
 */
export function MaRetirementChecklist({ id = "ma-retirement-checklist" }: { id?: string }) {
  return (
    <div id={id} className="space-y-8">
      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-l-4 border-amber-400 pl-4">
        {CHECKLIST_DISCLAIMER}
      </p>

      <ol className="space-y-8 list-none p-0 m-0">
        {CHECKLIST_SECTIONS.map((section, index) => (
          <li key={section.id} id={section.id} className="scroll-mt-24">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
              <span className="text-mrs-blue-600 mr-2">{index + 1}.</span>
              {section.title}
            </h2>
            <div className="space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {section.paragraphs.map((paragraph, paragraphIndex) => (
                <p key={paragraphIndex}>{paragraph}</p>
              ))}
              {section.bullets && (
                <ul className="list-disc pl-5 space-y-1.5">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </div>
            <ul className="mt-3 flex flex-col gap-1.5">
              {section.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-mrs-blue-600 hover:underline"
                  >
                    {link.label}
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
        <p className="text-sm font-medium text-slate-900 dark:text-white mb-2">Official sites</p>
        <ul className="flex flex-col gap-1.5">
          {CHECKLIST_OFFICIAL_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm text-mrs-blue-600 hover:underline"
              >
                {link.label}
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/** Section titles and one-sentence summaries, shown before the email gate opens. */
export function ChecklistPreview() {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/40 p-5">
      <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
        The full steps, document list, and official links open on this page as soon as you sign up.
        We also email you the link.
      </p>
      <ol className="space-y-3 list-decimal pl-5 text-sm text-slate-700 dark:text-slate-300">
        {CHECKLIST_SECTIONS.map((section) => (
          <li key={section.id}>
            <span className="font-medium text-slate-900 dark:text-white">{section.title}. </span>
            {section.summary}
          </li>
        ))}
      </ol>
    </div>
  )
}
