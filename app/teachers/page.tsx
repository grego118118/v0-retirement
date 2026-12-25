import Link from "next/link"
import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, ArrowRight, ExternalLink, Calculator, TrendingUp, FileText } from "lucide-react"
import { generateSEOMetadata } from "@/components/seo/metadata"
import { BreadcrumbStructuredData, FAQStructuredData, CalculatorStructuredData } from "@/components/seo/structured-data"
import { Breadcrumbs } from "@/components/seo/breadcrumbs"
import { RelatedTools } from "@/components/seo/related-tools"
import { MTRSCalculator } from "@/components/mtrs/mtrs-calculator"
import { ChecklistSignup } from "@/components/email/checklist-signup"
import { TEACHERS_PAGE_DESCRIPTION, TEACHERS_PAGE_TITLE } from "@/lib/teachers-seo"
import { PensionTaxResidencyQa, PENSION_TAX_RESIDENCY_FAQS } from "@/components/seo/pension-tax-residency-qa"

export const metadata: Metadata = generateSEOMetadata({
  title: TEACHERS_PAGE_TITLE,
  description: TEACHERS_PAGE_DESCRIPTION,
  path: "/teachers",
  keywords: [
    "MTRS retirement chart",
    "Massachusetts teacher retirement",
    "Massachusetts teacher retirement calculator",
    "MTRS calculator",
    "MTRS pension calculator",
    "Massachusetts teacher pension",
    "RetirementPlus calculator",
    "teacher retirement Massachusetts",
    "MTRS retirement estimate",
    "Massachusetts teachers retirement system",
    "MTRS age factor chart",
    "Tier 1 Tier 2 teacher pension",
  ],
})

const TEACHER_GUIDES = [
  {
    href: "/blog/mtrs-retirement-chart",
    title: "MTRS retirement chart",
    description:
      "Tier 1 and Tier 2 age-factor tables, RetirementPlus add-ons, the 80% cap, and worked Option A dollar examples.",
  },
  {
    href: "/blog/mtrs-vesting",
    title: "MTRS vesting",
    description:
      "The 10-year cliff, deferred retirement at 55 or 60, refunds, and why RetirementPlus does not change vesting.",
  },
  {
    href: "/blog/retirementplus-explained-massachusetts-teachers",
    title: "RetirementPlus explained",
    description:
      "Who is in it, the flat 11% contribution, and when the extra 2% starts — after 24 years for Tier 1, after 23 for Tier 2.",
  },
  {
    href: "/blog/mtrs-80-percent-pension-cap",
    title: "The 80% cap",
    description:
      "When more years stop raising the percentage, how to tell you are there, and what can still change the check.",
  },
  {
    href: "/blog/when-should-a-massachusetts-teacher-retire",
    title: "When should a Massachusetts teacher retire?",
    description:
      "Age factor, years of service, salary averaging, and a worked example labeled as an example. June 30 versus a birthday.",
  },
  {
    href: "/blog/buying-back-mtrs-service",
    title: "Buying back service",
    description:
      "Prior Massachusetts service, out-of-state teaching, military, leaves, and pre-1975 maternity leave — plus how cost and interest work.",
  },
  {
    href: "/blog/mtrs-retirementplus-180-day-transfer",
    title: "RetirementPlus 180-day transfer window",
    description:
      "The 30-year and 20-year tests, the 180-day opt-out after many paraprofessional or municipal transfers, and the 11% contribution tradeoff.",
  },
  {
    href: "/blog/is-option-c-worth-it-massachusetts",
    title: "Is Option C worth it?",
    description:
      "Option A vs B vs C, the two-thirds survivor benefit, the pop-up, and break-even math by age gap.",
  },
  {
    href: "/blog/massachusetts-group-4-retirement-chart",
    title: "Group 4 retirement chart",
    description:
      "Pre- and post-April 2, 2012 age factors for police, firefighters, and corrections, plus the deferred-retirement trap.",
  },
]

const TEACHER_FAQS = [
  {
    question: "How is a Massachusetts teacher's pension calculated?",
    answer:
      "It depends on your membership tier under Chapter 32. Tier 1 (membership before April 2, 2012) uses the higher of your highest 3 consecutive years or your last 3 years, times years of creditable service, times an age factor from 1.5% at age 55 up to 2.5% at 65. Tier 2 (membership on or after April 2, 2012) uses a 5-year average, and the factor runs from 1.45% at age 60 (or 1.625% if you have 30 or more years) up to 2.5% at 67. RetirementPlus, if you qualify, adds 2% for each full year past 24 (Tier 1) or past 23 (Tier 2). The total percentage is capped at 80% of that average.",
  },
  {
    question: "What is RetirementPlus for Massachusetts teachers?",
    answer:
      "RetirementPlus is the enhanced MTRS benefit. Teachers who first joined a Massachusetts public retirement system through MTRS on or after July 1, 2001 generally participate automatically. Different election rules can apply to transfers and earlier members. You receive the extra percentage only if you retire with at least 30 years of creditable service, at least 20 of them membership service with the MTRS or the Boston Retirement System as a teacher, and you have paid 11% for at least five years or made accelerated payments. The add-on is 2% per full year past 24 for Tier 1 (12% at 30 years) and past 23 for Tier 2 (14% at 30 years), up to the 80% cap.",
  },
  {
    question: "When can a Massachusetts teacher retire?",
    answer:
      "Teachers who joined before April 2, 2012 can retire at age 55 with 10 or more years of creditable service, or at any age with 20 or more years. Teachers with a membership date before January 1, 1978 can retire at 55 with no minimum years of service. Teachers who joined on or after April 2, 2012 need to be at least 60 with 10 or more years.",
  },
  {
    question: "What is the maximum MTRS pension?",
    answer:
      "80% of your salary average: a 3-year average for Tier 1, a 5-year average for Tier 2. No combination of age factor, years, and RetirementPlus can push the percentage past 80%. A qualifying veteran's benefit ($15 per year of creditable service, up to $300 a year) is added on top of that maximum.",
  },
  {
    question: "Do Massachusetts teachers get Social Security?",
    answer:
      "Massachusetts teachers do not pay into Social Security for their teaching service. However, with the Social Security Fairness Act repealing WEP and GPO, teachers who earned Social Security credits from other jobs (or through a spouse) now receive their full Social Security benefit alongside their MTRS pension.",
  },
]

export default function TeachersPage() {
  return (
    <>
      <CalculatorStructuredData
        pageUrl="https://www.masspension.com/teachers"
        calculatorType="pension"
      />
      <BreadcrumbStructuredData
        items={[
          { name: "Home", url: "https://www.masspension.com" },
          { name: "Teacher Retirement Calculator", url: "https://www.masspension.com/teachers" },
        ]}
      />
      <FAQStructuredData faqs={[...TEACHER_FAQS, ...PENSION_TAX_RESIDENCY_FAQS]} />

      {/* Hero */}
      <div className="bg-mrs-navy-900 text-white py-14 md:py-20">
        <div className="container mx-auto px-4 max-w-5xl">
          <Badge className="mb-4 bg-mrs-blue-600/30 text-white border-mrs-blue-400/30">
            <GraduationCap className="w-3 h-3 mr-1 text-mrs-gold-400" />
            For MTRS Members
          </Badge>
          <h1 className="text-3xl md:text-5xl font-heading font-bold tracking-tight mb-4">
            MTRS Retirement Chart &amp; Calculator
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-3xl leading-relaxed">
            Look up the <strong className="text-white">MTRS retirement chart</strong> for Tier 1, Tier 2, and
            RetirementPlus, then estimate your <strong className="text-white">Massachusetts teacher pension</strong>{" "}
            in 60 seconds — including the published{" "}
            <strong className="text-white">MTRS Option C survivor factors</strong> and the 80% cap. Free, no
            login required. Optional $39 Complete Retirement Report PDF after you calculate.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-3 text-sm text-blue-50">
            <li className="rounded-xl border border-white/15 bg-white/5 px-4 py-3">
              <strong className="block text-white">RetirementPlus 2%</strong>
              Extra 2% for each full year past 24 (Tier 1) or past 23 (Tier 2), if you qualify.
            </li>
            <li className="rounded-xl border border-white/15 bg-white/5 px-4 py-3">
              <strong className="block text-white">Exact MTRS Option C</strong>
              Survivor factors from the published closer-birthday table, not the state Group 1 lookup.
            </li>
            <li className="rounded-xl border border-white/15 bg-white/5 px-4 py-3">
              <strong className="block text-white">Optional $39 report</strong>
              Instant PDF with Options A/B/C, survivor math, and a copy for your MTRS appointment.
            </li>
          </ul>
          <p className="text-xs text-blue-300/80 mt-4 max-w-2xl">
            Independent planning tool. Not affiliated with the Massachusetts Teachers&rsquo; Retirement System (MTRS) or
            the Commonwealth of Massachusetts. Estimates only — your official benefit is determined by the MTRS at
            retirement.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-5xl py-10 md:py-14">
        <Breadcrumbs items={[{ label: "Teacher Retirement Calculator" }]} className="mb-8" />

        {/* Answer-first summary for AEO */}
        <div className="mb-10 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 p-6">
          <h2 className="text-lg font-bold text-mrs-navy-900 dark:text-white mb-2">How your teacher pension works</h2>
          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
            Your MTRS pension is your <strong>salary average × years of creditable service × an age factor</strong>, under{" "}
            <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32/Section5" className="underline underline-offset-2" target="_blank" rel="noopener noreferrer">
              M.G.L. c. 32, § 5
            </a>
            .
            Tier 1 (membership before April 2, 2012) uses a 3-year average and a factor from 1.5% at 55 up to 2.5% at
            65. Tier 2 (on or after April 2, 2012) uses a 5-year average and a different table: 1.45% at age 60 with
            fewer than 30 years, or 1.625% at age 60 with 30 or more years, up to 2.5% at 67.{" "}
            <strong>RetirementPlus</strong>, if you qualify, adds <strong>2% for each full year past 24</strong> (Tier
            1) or <strong>past 23</strong> (Tier 2). The percentage stops at <strong>80%</strong> of the average.
            Example, Tier 1: age 60, 32 years, $85,000 average → 64% + 16% RetirementPlus = the 80% cap ={" "}
            <strong>$68,000/year</strong>. Example, Tier 2, from the MTRS chart: age 60, 30 years, $63,000 five-year
            average → 48.75% + 14% = 62.75% = <strong>$39,533/year</strong> before any veteran benefit.{" "}
            <Link href="/blog/mtrs-retirement-chart" className="text-mrs-blue-700 dark:text-mrs-blue-300 underline underline-offset-2">
              See the full MTRS retirement chart
            </Link>
            . Group 4 police, fire, and corrections members can use the{" "}
            <Link href="/blog/massachusetts-group-4-retirement-chart" className="text-mrs-blue-700 dark:text-mrs-blue-300 underline underline-offset-2">
              Massachusetts Group 4 retirement chart
            </Link>
            .
          </p>
        </div>

        {/* The calculator */}
        <MTRSCalculator />

        {/* Educational content */}
        <section className="mt-16 grid md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-mrs-gold-600" /> RetirementPlus
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-600 dark:text-slate-300">
              Participation and eligibility are separate, and transfer rules can differ. If you qualify, Tier 1 adds 2% per year
              past 24 (12% at 30 years). Tier 2 adds 2% per
              year past 23 (14% at 30 years).
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Calculator className="h-4 w-4 text-mrs-gold-600" /> Eligibility
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-600 dark:text-slate-300">
              Joined before April 2, 2012: retire at 55 with 10+ years, or any age with 20+ years. Joined on/after April
              2, 2012: age 60 with 10+ years.
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <FileText className="h-4 w-4 text-mrs-gold-600" /> Social Security
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-600 dark:text-slate-300">
              Teaching service isn&rsquo;t covered by Social Security, but the WEP/GPO repeal means credits from other
              work now pay in full.{" "}
              <Link href="/social-security" className="text-mrs-blue-600 hover:underline">
                Check your Social Security benefit
              </Link>
              .
            </CardContent>
          </Card>
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-heading font-bold text-mrs-navy-900 dark:text-white mb-2">Teacher guides</h2>
          <p className="text-slate-600 dark:text-slate-300 mb-6 max-w-3xl">
            Longer explanations of the rules behind the calculator. Each one cites the MTRS or the statute, and each one
            says where the rule is different for teachers who joined on or after April 2, 2012.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {TEACHER_GUIDES.map((guide) => (
              <Link
                key={guide.href}
                href={guide.href}
                className="group rounded-xl border border-slate-200 dark:border-slate-700 p-5 hover:border-mrs-blue-400 dark:hover:border-mrs-blue-500 transition-colors"
              >
                <h3 className="font-semibold text-mrs-navy-900 dark:text-white mb-1.5 group-hover:text-mrs-blue-700 dark:group-hover:text-mrs-blue-300">
                  {guide.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{guide.description}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* FAQ (visible copy mirrors the schema) */}
        <section className="mt-16">
          <h2 className="text-2xl font-heading font-bold text-mrs-navy-900 dark:text-white mb-6">
            Massachusetts teacher retirement FAQ
          </h2>
          <div className="space-y-6">
            {TEACHER_FAQS.map((faq) => (
              <div key={faq.question}>
                <h3 className="font-semibold text-mrs-navy-900 dark:text-white mb-1.5">{faq.question}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <PensionTaxResidencyQa />

        <section className="mt-16">
          <ChecklistSignup source="teachers" />
        </section>

        {/* Cross-links */}
        <section className="mt-16 rounded-2xl bg-gradient-to-br from-mrs-navy-900 to-mrs-navy-800 text-white p-8 text-center">
          <h2 className="text-2xl font-heading font-bold mb-3">State or municipal employee instead?</h2>
          <p className="text-blue-100 mb-6 max-w-xl mx-auto">
            If you&rsquo;re in the state retirement system (Groups 1&ndash;4) rather than MTRS, use the state calculator —
            it applies your group&rsquo;s factors and eligibility rules.
          </p>
          <Button size="lg" className="bg-gradient-to-r from-mrs-gold-500 to-mrs-gold-600 hover:from-mrs-gold-400 hover:to-mrs-gold-500 text-white font-bold" asChild>
            <Link href="/calculator">
              <Calculator className="mr-2 h-5 w-5" />
              State Employee Calculator
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </section>

        {/* Source citation */}
        <div className="mt-12 text-sm text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-700 pt-6">
          <p className="mb-2">
            <strong>Sources:</strong>{" "}
            <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32/Section5" target="_blank" rel="noopener noreferrer" className="underline">
              M.G.L. c. 32, § 5
            </a>
            , MTRS RetirementPlus page, Membership Tier 1 vs. Tier 2 chart, Your MTRS
            Benefits booklet (April 1, 2026 edition), the Tier 2 retirement-percentage chart, and the MTRS actuarial
            valuation as of January 1, 2025 (section 10). Figures are estimates; your official benefit is calculated by
            the MTRS at retirement.
          </p>
          <a
            href="https://mtrs.state.ma.us/members/retirement-benefit-estimator/"
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="inline-flex items-center gap-1 text-mrs-blue-600 hover:underline"
          >
            MTRS: Retirement benefit estimators
            <ExternalLink className="h-3 w-3" />
          </a>
          <span className="mx-2">·</span>
          <a
            href="https://mtrs.state.ma.us/members/membership-tier-chart/"
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="inline-flex items-center gap-1 text-mrs-blue-600 hover:underline"
          >
            MTRS: Membership Tier 1 vs. Tier 2
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        <RelatedTools currentSlug="teachers" />
      </div>
    </>
  )
}
