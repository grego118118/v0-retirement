import Link from "next/link"
import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Calculator, ExternalLink } from "lucide-react"
import { generateSEOMetadata } from "@/components/seo/metadata"
import { BreadcrumbStructuredData, FAQStructuredData } from "@/components/seo/structured-data"
import { Breadcrumbs } from "@/components/seo/breadcrumbs"
import { OrganicCalculatorConversion } from "@/components/seo/organic-calculator-cta"
import { PensionTaxResidencyQa, PENSION_TAX_RESIDENCY_FAQS } from "@/components/seo/pension-tax-residency-qa"

export const metadata: Metadata = generateSEOMetadata({
  title: "Massachusetts Pension Benefit Factor Chart (Groups 1-4 by Age)",
  description:
    "Official MSRB benefit factor (age factor) chart for Massachusetts state employees. Compare standard MSERS age factors for Groups 1, 2 and 4 by membership date and creditable service; State Police and special retirement rules are separate.",
  path: "/resources/benefit-factors",
  keywords: [
    "Massachusetts benefit factor chart",
    "MA pension age factor",
    "Massachusetts retirement percentage chart",
    "Group 1 benefit factor",
    "Group 2 benefit factor",
    "Group 4 benefit factor",
    "MSRB age factor table",
    "pension multiplier Massachusetts",
  ],
})

// MSERS Retirement Benefit Guide, printed pp. 21–23 (PDF pp. 23–25).
// These are reference schedules, not eligibility determinations or calculator inputs.
const PRE_2012 = [
  [65, 60, 55, 2.5], [64, 59, 54, 2.4], [63, 58, 53, 2.3],
  [62, 57, 52, 2.2], [61, 56, 51, 2.1], [60, 55, 50, 2.0],
  [59, null, 49, 1.9], [58, null, 48, 1.8], [57, null, 47, 1.7],
  [56, null, 46, 1.6], [55, null, 45, 1.5],
] as const

const POST_2012_UNDER_30 = [
  [67, 62, 57, 2.5], [66, 61, 56, 2.35], [65, 60, 55, 2.20],
  [64, 59, 54, 2.05], [63, 58, 53, 1.90], [62, 57, 52, 1.75],
  [61, 56, 51, 1.60], [60, 55, 50, 1.45],
] as const

const POST_2012_AT_LEAST_30 = [
  [67, 62, 57, 2.5], [66, 61, 56, 2.375], [65, 60, 55, 2.250],
  [64, 59, 54, 2.125], [63, 58, 53, 2.0], [62, 57, 52, 1.875],
  [61, 56, 51, 1.750], [60, 55, 50, 1.625],
] as const

const FAQS = [
  {
    question: "What is a Massachusetts pension benefit factor?",
    answer:
      "For standard Group 1, 2 and 4 Option A estimates, multiply the applicable age factor by creditable service and the qualifying average annual regular compensation. The applicable factor depends on membership date, age at last birthday, group, service and any special rules. A listed factor alone does not establish retirement eligibility.",
  },
  {
    question: "What is the maximum Massachusetts pension?",
    answer:
      "For standard Group 1, 2 and 4 allowances, the cap is 80% of the applicable pensionable salary average, generally based on three years for membership before April 2, 2012 and five years for membership on or after that date. Special plans and adjustments have separate rules.",
  },
  {
    question: "Do benefit factors differ for employees who joined on or after April 2, 2012?",
    answer:
      "Yes. The standard MSERS schedules have three tables: membership before April 2, 2012; membership on or after that date with fewer than 30 years of creditable service; and membership on or after that date with at least 30 years. The 30-year schedule is distinct from the pre-2012 schedule.",
  },
]

type FactorRow = readonly [number, number | null, number, number]

function FactorTable({ caption, rows }: { caption: string; rows: readonly FactorRow[] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
      <table className="w-full text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="bg-slate-100 dark:bg-slate-800">
            {["Group 1 age", "Group 2 age", "Group 4 age", "Age factor"].map((label) => (
              <th scope="col" key={label} className="px-3 py-3 text-center font-semibold text-mrs-navy-900 dark:text-white">{label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([g1, g2, g4, factor], i) => (
            <tr key={factor} className="border-t border-slate-200 dark:border-slate-700">
              {[g1, g2, g4].map((age, group) => (
                <td key={group} className="px-3 py-3 text-center text-slate-700 dark:text-slate-300">
                  {age === null ? "—" : i === 0 ? `${age}+` : age}
                </td>
              ))}
              <td className="px-3 py-3 text-center font-semibold text-slate-700 dark:text-slate-300">
                {factor.toFixed(3).replace(/0$/, "")}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function BenefitFactorsPage() {
  return (
    <>
      <BreadcrumbStructuredData
        items={[
          { name: "Home", url: "https://www.masspension.com" },
          { name: "Resources", url: "https://www.masspension.com/resources" },
          { name: "Benefit Factor Chart", url: "https://www.masspension.com/resources/benefit-factors" },
        ]}
      />
      <FAQStructuredData faqs={[...FAQS, ...PENSION_TAX_RESIDENCY_FAQS]} />

      <div className="bg-mrs-navy-900 text-white py-14 md:py-20">
        <div className="container mx-auto px-4 max-w-5xl">
          <Badge className="mb-4 bg-mrs-blue-600/30 text-white border-mrs-blue-400/30">
            <Calculator className="w-3 h-3 mr-1 text-mrs-gold-400" />
            MSRB Reference
          </Badge>
          <h1 className="text-3xl md:text-5xl font-heading font-bold tracking-tight mb-4">
            Massachusetts Pension Benefit Factor Chart
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-3xl leading-relaxed">
            The benefit factor is the percentage you earn per year of service under{" "}
            <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32/Section5" className="underline underline-offset-2" target="_blank" rel="noopener noreferrer">
              M.G.L. c. 32, § 5
            </a>
            . Your annual pension is{" "}
            <strong className="text-white">Average Salary × Years of Service × Benefit Factor</strong>, capped at 80% of
            your qualifying pensionable salary average for standard Group 1, 2 and 4 benefits. Below are the standard MSERS reference schedules; eligibility and special provisions must be checked separately.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-5xl py-10 pb-24 md:py-14 md:pb-24">
        <Breadcrumbs
          items={[{ label: "Resources", href: "/resources" }, { label: "Benefit Factor Chart" }]}
          className="mb-8"
        />

        {/* Answer-first summary box */}
        <div className="mb-10 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 p-6">
          <h2 className="text-lg font-bold text-mrs-navy-900 dark:text-white mb-2">Quick answer</h2>
          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
            The ordinary maximum age factor is <strong>2.5%</strong>. For pre-April 2, 2012 membership, the standard factor reaches 2.5% at ages 65, 60 and 55 for Groups 1, 2 and 4 respectively. For later membership, those ages are 67, 62 and 57. A separate schedule applies to later members with at least 30 years of service. Age factors are not a guarantee of eligibility.
          </p>
        </div>

        <OrganicCalculatorConversion
          campaign="benefit_factors"
          audience="both"
          message="Looked up your age factor? Calculate your exact Option A/B/C pension from salary, years, and age."
          className="mb-10"
        />

        <section className="mb-12">
          <h2 className="text-2xl font-heading font-bold text-mrs-navy-900 dark:text-white mb-2">
            Benefit factors — membership before April 2, 2012
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mb-5 text-sm">
            Standard MSERS reference; earlier retirement and deferred cases may use different rules. See the <Link href="/calculator/group-4" className="underline">Group 4 guide</Link> and <Link href="/calculator/group-4/deferred" className="underline">limited deferred retirement estimator</Link>.
          </p>
          <FactorTable caption="Standard pre-2012 MSERS age factors" rows={PRE_2012} />
        </section>
        <section className="mb-12">
          <h2 className="text-2xl font-heading font-bold text-mrs-navy-900 dark:text-white mb-2">
            Benefit factors — membership on or after April 2, 2012 (under 30 years of service)
          </h2>
          <FactorTable caption="MSERS age factors for post-2012 membership under 30 years" rows={POST_2012_UNDER_30} />
        </section>
        <section className="mb-12">
          <h2 className="text-2xl font-heading font-bold text-mrs-navy-900 dark:text-white mb-2">
            Benefit factors — membership on or after April 2, 2012 (30 or more years of service)
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mb-5 text-sm">
            Use this separate schedule at 30 years of creditable service or more, not the pre-2012 chart.
          </p>
          <FactorTable caption="MSERS age factors for post-2012 membership with at least 30 years" rows={POST_2012_AT_LEAST_30} />
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-4">
            Example: Group 1, age 60, 30 years, $100,000 qualifying average salary: 1.625% × 30 × $100,000 = $48,750 per year ($4,062.50 per month), before adjustments.
          </p>
        </section>
        <section className="mb-12 text-sm text-slate-600 dark:text-slate-400 space-y-3">
          <p>Use age at your last birthday. The dash indicates no age is listed in this reference row, not a determination of individual eligibility. Service in multiple groups, earlier retirement, deferred retirement and other special provisions require board review.</p>
          <p>Group 3 State Police retirement has separate statutory rules; the charts above do not apply. See <a className="underline" href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32/Section26">M.G.L. c. 32 § 26</a> and consult your retirement board.</p>
          <p>Teachers may have additional MTRS or RetirementPlus rules; use the <Link href="/teachers" className="underline">MTRS Teacher Retirement Calculator</Link> and confirm eligibility. The teacher year-by-year tables are in the <Link href="/blog/mtrs-retirement-chart" className="underline">MTRS retirement chart</Link>. Group 4 members can look up every row in the <Link href="/blog/massachusetts-group-4-retirement-chart" className="underline">Massachusetts Group 4 retirement chart</Link>.</p>
        </section>
        <PensionTaxResidencyQa />
        <section className="mb-12">
          <h2 className="text-2xl font-heading font-bold mb-4">Frequently asked questions</h2>
          {FAQS.map(({ question, answer }) => (
            <div className="mb-4" key={question}><h3 className="font-semibold">{question}</h3><p className="text-sm text-slate-600 dark:text-slate-400">{answer}</p></div>
          ))}
        </section>

        {/* Options note */}
        <section className="mb-12 grid md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Option A</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-600 dark:text-slate-300">
              Full allowance, no reduction. No survivor benefit after your death.
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Option B</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-600 dark:text-slate-300">
              Reduction varies; the MSERS guide gives approximate examples from 1% to 5%. Any remaining annuity reserve is paid to your beneficiary.
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Option C</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-600 dark:text-slate-300">
              Often 7&ndash;15% less than Option A, but reductions may be larger. Eligible survivors receive two-thirds of the member allowance for life.
            </CardContent>
          </Card>
        </section>

        {/* CTA */}
        <div className="rounded-2xl bg-gradient-to-br from-mrs-navy-900 to-mrs-navy-800 text-white p-8 text-center mb-12">
          <h2 className="text-2xl font-heading font-bold mb-3">See your own numbers</h2>
          <p className="text-blue-100 mb-6 max-w-xl mx-auto">
            Use the free calculator for supported standard estimates. Check assumptions, eligibility and any adjustments with your retirement board.
          </p>
          <Button size="lg" className="h-auto min-h-12 w-full whitespace-normal bg-gradient-to-r from-mrs-gold-500 to-mrs-gold-600 px-4 py-3 text-center text-white font-bold hover:from-mrs-gold-400 hover:to-mrs-gold-500 sm:w-auto" asChild>
            <Link href="/calculator?utm_source=organic&utm_medium=internal_cta&utm_campaign=benefit_factors">
              <Calculator className="mr-2 h-5 w-5 shrink-0" />
              Calculate Your Exact Option A/B/C Pension →
              <ArrowRight className="ml-2 h-5 w-5 shrink-0" />
            </Link>
          </Button>
        </div>

        {/* Source citation for E-E-A-T / AEO */}
        <div className="text-sm text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-700 pt-6">
          <p className="mb-2">
            <strong>Source:</strong> Massachusetts State Retirement Board (MSRB) benefit factor schedules under M.G.L. c.
            32. Figures are for estimation; your official benefit is determined by the MSRB at retirement.
          </p>
          <a
            href="https://www.mass.gov/doc/msers-retirement-benefit-guide-0/download#page=23"
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="inline-flex items-center gap-1 text-mrs-blue-600 hover:underline"
          >
            MSERS Retirement Benefit Guide: age-factor charts and examples
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </>
  )
}
