import { REPORT_MONEY_BACK_GUARANTEE, REPORT_SUPPORT_EMAIL } from "@/lib/report-guarantee"

export function ReportMoneyBackGuarantee({
  className = "",
  tone = "default",
}: {
  className?: string
  tone?: "default" | "onDark"
}) {
  const textClass =
    tone === "onDark"
      ? "text-slate-200"
      : "text-slate-600 dark:text-slate-300"
  const linkClass =
    tone === "onDark"
      ? "font-medium text-white underline underline-offset-2"
      : "font-medium text-mrs-navy-900 underline underline-offset-2 dark:text-white"

  return (
    <p className={`text-xs leading-relaxed ${textClass} ${className}`}>
      {REPORT_MONEY_BACK_GUARANTEE}{" "}
      <a href={`mailto:${REPORT_SUPPORT_EMAIL}`} className={linkClass}>
        {REPORT_SUPPORT_EMAIL}
      </a>
    </p>
  )
}
