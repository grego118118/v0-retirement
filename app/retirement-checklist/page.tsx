import { Suspense } from "react"
import type { Metadata } from "next"
import Link from "next/link"
import { generateSEOMetadata } from "@/components/seo/metadata"
import { Breadcrumbs } from "@/components/seo/breadcrumbs"
import { BreadcrumbStructuredData, FAQStructuredData } from "@/components/seo/structured-data"
import { ChecklistSignup } from "@/components/email/checklist-signup"
import { ChecklistGate } from "@/components/checklist/checklist-gate"
import { ChecklistPreview, MaRetirementChecklist } from "@/components/checklist/ma-retirement-checklist"
import { CHECKLIST_DISCLAIMER } from "@/lib/retirement-checklist"

const TITLE = "Massachusetts Retirement Checklist | Filing, Options, GIC, Social Security"
const DESCRIPTION =
  "Free Massachusetts retirement checklist: when to file with the MSRB, MTRS, or your local board, documents, Option A/B/C, service buybacks, GIC health insurance, and the WEP/GPO repeal. Linked to official sources."

export const metadata: Metadata = generateSEOMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/retirement-checklist",
  keywords: [
    "Massachusetts retirement checklist",
    "MSRB retirement application",
    "MTRS retirement checklist",
    "Massachusetts pension option A B C",
    "GIC retiree health insurance",
    "WEP GPO repeal Massachusetts",
  ],
})

const FAQS = [
  {
    question: "When should a Massachusetts state employee file for retirement?",
    answer:
      "The MSRB superannuation application says you may file within 120 days before your retirement date if you are still employed or on leave, or within 60 days after you separate. The board strongly recommends filing at least 30 to 60 days before you leave and contacting them several months earlier. Teachers file with the MTRS and are told to mail the application three to four months ahead. City and town employees file with their own retirement board.",
  },
  {
    question: "What is the difference between Massachusetts pension Options A, B, and C?",
    answer:
      "Option A is the full allowance with no survivor benefit. Option B is a reduced allowance that pays any remaining annuity-savings balance to a beneficiary if you die first. Option C is a reduced allowance that pays your named beneficiary two-thirds for their lifetime, and reverts to Option A if that beneficiary dies first. The MSRB says the choice cannot be changed after your effective retirement date. Your board calculates the actual reduction.",
  },
  {
    question: "Did the WEP and GPO repeal give Massachusetts public employees Social Security credits?",
    answer:
      "No. The Social Security Fairness Act, signed January 5, 2025, repealed the Windfall Elimination Provision and the Government Pension Offset. Social Security you already earned on other work, or a spouse or survivor benefit, is no longer reduced because of a Massachusetts pension. Years worked in a non-covered Massachusetts job still do not earn Social Security credits.",
  },
]

export default function RetirementChecklistPage() {
  return (
    <>
      <BreadcrumbStructuredData
        items={[
          { name: "Home", url: "https://www.masspension.com" },
          { name: "Massachusetts Retirement Checklist", url: "https://www.masspension.com/retirement-checklist" },
        ]}
      />
      <FAQStructuredData faqs={FAQS} />

      <div className="bg-mrs-navy-900 text-white py-14 md:py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-heading font-bold tracking-tight mb-4">
            Massachusetts Retirement Checklist
          </h1>
          <p className="text-lg text-blue-100 leading-relaxed">
            When to file with the MSRB, the MTRS, or your local board. The documents, the option choice, buybacks,
            GIC health insurance, and what the Social Security WEP/GPO repeal does — and does not — change.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-3xl py-10 md:py-14">
        <Breadcrumbs items={[{ label: "Massachusetts Retirement Checklist" }]} className="mb-8" />

        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-8">{CHECKLIST_DISCLAIMER}</p>

        <ChecklistSignup source="retirement-checklist" delivery="anchor" className="mb-10" />

        <Suspense fallback={<ChecklistPreview />}>
          <ChecklistGate preview={<ChecklistPreview />}>
            <MaRetirementChecklist id="ma-retirement-checklist-steps" />
          </ChecklistGate>
        </Suspense>

        <section className="mt-12 space-y-6">
          <h2 className="text-2xl font-heading font-bold text-slate-900 dark:text-white">Common questions</h2>
          {FAQS.map((faq) => (
            <div key={faq.question}>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1.5">{faq.question}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </section>

        <p className="mt-10 text-sm text-slate-600 dark:text-slate-300">
          Planning further out? The{" "}
          <Link href="/checklist" className="text-mrs-blue-600 hover:underline">
            longer retirement planning checklist
          </Link>{" "}
          covers the years before you file. Estimate the pension itself with the{" "}
          <Link href="/calculator" className="text-mrs-blue-600 hover:underline">
            state calculator
          </Link>{" "}
          or the{" "}
          <Link href="/teachers" className="text-mrs-blue-600 hover:underline">
            teacher calculator
          </Link>
          .
        </p>
      </div>
    </>
  )
}
