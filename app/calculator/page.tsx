import { LandingSchema, PensionComparison, stateAnswer } from "@/components/seo/pension-landing"
import { Suspense } from "react"
import Link from "next/link"
import { generateSEOMetadata } from "@/components/seo/metadata"
import { BreadcrumbStructuredData } from "@/components/seo/structured-data"
import PensionCalculatorWrapper from "@/components/pension-calculator-wrapper"
import { Skeleton } from "@/components/ui/skeleton"
import { AuthDisabledNotice } from "@/components/auth-disabled-notice"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ArrowRight, BookOpen, Users, DollarSign, Calculator, TrendingUp, FileText, Clock, Shield } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Breadcrumbs } from "@/components/seo/breadcrumbs"
import { RelatedTools } from "@/components/seo/related-tools"
import { ExitIntentModal } from "@/components/premium/exit-intent-modal"
import {
  STATE_CALCULATOR_DESCRIPTION,
  STATE_CALCULATOR_H1,
  STATE_CALCULATOR_TITLE,
} from "@/lib/seo/calculator-intent"
import { PensionTaxResidencyQa, PENSION_TAX_RESIDENCY_FAQS } from "@/components/seo/pension-tax-residency-qa"

export const metadata = generateSEOMetadata({
  title: STATE_CALCULATOR_TITLE,
  description: STATE_CALCULATOR_DESCRIPTION,
  path: "/calculator",
  keywords: [
    "Massachusetts State Retirement Calculator",
    "Massachusetts State Retirement Calculator Groups 1-4",
    "pension calculator ma",
    "ma retirement calculator",
    "Massachusetts pension calculator",
    "MSRB pension calculator",
    "Massachusetts retirement calculator",
    "state employee pension estimator",
    "Massachusetts retirement benefits calculator",
    "Group 1 pension calculator",
    "Group 4 pension calculator",
    "state employee retirement calculator",
    "pension COLA calculator Massachusetts",
  ],
})

export default function CalculatorPage() {
  return (
    <>
      {/* Enhanced AI-optimized structured data */}
      <LandingSchema
        page="calculator"
        title={STATE_CALCULATOR_TITLE}
        description={STATE_CALCULATOR_DESCRIPTION}
        questions={[stateAnswer, ...PENSION_TAX_RESIDENCY_FAQS]}
      />
      <BreadcrumbStructuredData
        items={[
          { name: "Home", url: "https://www.masspension.com" },
          { name: "Pension Calculator", url: "https://www.masspension.com/calculator" },
        ]}
      />

      <div className="py-8 px-4 bg-slate-100 dark:bg-slate-900 min-h-screen">
        <div className="container mx-auto max-w-6xl max-sm:px-0">
          <Breadcrumbs
            items={[{ label: "Pension Calculator" }]}
            className="mb-6"
          />
          <div className="mb-6 text-center">
            <h1 className="text-3xl md:text-5xl font-heading font-bold tracking-tight mb-4 text-mrs-navy-900 dark:text-white">{STATE_CALCULATOR_H1}</h1>
            <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto text-lg leading-relaxed">
              Estimate your monthly pension for Massachusetts state and municipal Groups 1, 2 and 4.
              Compare Options A, B and C for free without signing in.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
              <a className="rounded-lg bg-mrs-blue-600 px-5 py-3 font-semibold text-white hover:bg-sky-800" href="#state-estimate">Estimate my pension ↓</a>
              <a className="py-2 font-semibold text-mrs-blue-600 underline underline-offset-4 dark:text-sky-300" href="#faq">Compare ages 64 and 65</a>
            </div>
          </div>
          <nav aria-label="Other pension calculators" className="mb-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm font-semibold text-mrs-blue-600 dark:text-sky-300">
            <Link className="underline underline-offset-4" href="/calculator/group-3">State Police · Group 3 Option A estimator</Link>
            <Link className="underline underline-offset-4" href="/teachers">MTRS teacher calculator</Link>
          </nav>
          <AuthDisabledNotice className="mb-6" />
          <section id="state-estimate" aria-label="State and municipal pension estimate" tabIndex={-1} className="scroll-mt-28">
            <p className="mb-4 text-center text-sm text-slate-700 dark:text-slate-200">
              Have your membership date, retirement age, service credit and regular pay ready.{" "}
              <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32/Section5" className="underline underline-offset-2">M.G.L. c. 32, § 5</a>
            </p>
            <Suspense fallback={<CalculatorSkeleton />}>
              <PensionCalculatorWrapper />
            </Suspense>
          </section>
          <PensionComparison />

          {/* Group-Specific Calculators for SEO */}
          <div className="mt-16 border-t border-slate-200 pt-12">
            <h2 className="text-3xl font-heading font-bold mb-6 text-center text-mrs-navy-900 dark:text-white">Calculate by Retirement Group</h2>
            <p className="text-center text-slate-600 dark:text-slate-300 mb-10 max-w-2xl mx-auto">Check your group with your retirement board. Group 3 uses a separate formula.</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <Link href="/calculator/group-1" className="group" title="Group 1 Pension Calculator - General Employees">
                <Card className="h-full hover:shadow-xl transition-all hover:border-mrs-gold-400 hover:-translate-y-1 border-slate-200 bg-white">
                  <CardContent className="pt-8 text-center">
                    <div className="w-14 h-14 rounded-full bg-slate-100 text-mrs-navy-900 flex items-center justify-center mx-auto mb-4 font-bold text-xl border border-slate-200 group-hover:bg-mrs-gold-500 group-hover:text-white transition-colors">1</div>
                    <p className="text-lg font-bold text-mrs-navy-900 dark:text-white mb-1">Group 1</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wide">General Employees</p>
                  </CardContent>
                </Card>
              </Link>
              <Link href="/calculator/group-2" className="group" title="Group 2 Pension Calculator - Probation Officers">
                <Card className="h-full hover:shadow-xl transition-all hover:border-mrs-gold-400 hover:-translate-y-1 border-slate-200 bg-white">
                  <CardContent className="pt-8 text-center">
                    <div className="w-14 h-14 rounded-full bg-slate-100 text-mrs-navy-900 flex items-center justify-center mx-auto mb-4 font-bold text-xl border border-slate-200 group-hover:bg-mrs-gold-500 group-hover:text-white transition-colors">2</div>
                    <p className="text-lg font-bold text-mrs-navy-900 dark:text-white mb-1">Group 2</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wide">Probation, Court</p>
                  </CardContent>
                </Card>
              </Link>
              <Link href="/calculator/group-3" className="group" title="Group 3 Pension Calculator - State Police">
                <Card className="h-full hover:shadow-xl transition-all hover:border-mrs-gold-400 hover:-translate-y-1 border-slate-200 bg-white">
                  <CardContent className="pt-8 text-center">
                    <div className="w-14 h-14 rounded-full bg-slate-100 text-mrs-navy-900 flex items-center justify-center mx-auto mb-4 font-bold text-xl border border-slate-200 group-hover:bg-mrs-gold-500 group-hover:text-white transition-colors">3</div>
                    <p className="text-lg font-bold text-mrs-navy-900 dark:text-white mb-1">Group 3</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wide">State Police</p>
                  </CardContent>
                </Card>
              </Link>
              <Link href="/calculator/group-4" className="group" title="Group 4 Pension Calculator - Police & Fire">
                <Card className="h-full hover:shadow-xl transition-all hover:border-mrs-gold-400 hover:-translate-y-1 border-slate-200 bg-white">
                  <CardContent className="pt-8 text-center">
                    <div className="w-14 h-14 rounded-full bg-slate-100 text-mrs-navy-900 flex items-center justify-center mx-auto mb-4 font-bold text-xl border border-slate-200 group-hover:bg-mrs-gold-500 group-hover:text-white transition-colors">4</div>
                    <p className="text-lg font-bold text-mrs-navy-900 dark:text-white mb-1">Group 4</p>
                    <p className="text-[15px] text-slate-600 dark:text-slate-300 font-medium uppercase tracking-wide">Police, fire, corrections</p>
                  </CardContent>
                </Card>
              </Link>
            </div>
          </div>

          {/* Related Resources - Internal Linking for SEO */}
          <div className="mt-10">
            <h2 className="text-xl font-semibold mb-6 text-center">Related Resources</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Link href="/resources/groups" className="group" title="Massachusetts Retirement Groups 1-4 Explained">
                <Card className="h-full hover:shadow-md transition-shadow">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm flex items-center gap-2 group-hover:text-blue-600">
                      <Users className="h-4 w-4" />
                      Retirement Groups
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">Learn about Groups 1-4 and their benefit factors</p>
                  </CardContent>
                </Card>
              </Link>
              <Link href="/resources/cola" className="group" title="Massachusetts COLA Explained">
                <Card className="h-full hover:shadow-md transition-shadow">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm flex items-center gap-2 group-hover:text-blue-600">
                      <DollarSign className="h-4 w-4" />
                      COLA Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">Understand cost of living adjustments</p>
                  </CardContent>
                </Card>
              </Link>
              <Link href="/resources/options" className="group" title="Massachusetts Pension Options A, B, C Comparison">
                <Card className="h-full hover:shadow-md transition-shadow">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm flex items-center gap-2 group-hover:text-blue-600">
                      <Calculator className="h-4 w-4" />
                      Pension Options
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">Compare Options A, B, and C</p>
                  </CardContent>
                </Card>
              </Link>
              <Link href="/social-security" className="group" title="Social Security Integration Calculator">
                <Card className="h-full hover:shadow-md transition-shadow">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm flex items-center gap-2 group-hover:text-blue-600">
                      <Shield className="h-4 w-4" />
                      Social Security
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">WEP/GPO elimination benefits</p>
                  </CardContent>
                </Card>
              </Link>
            </div>
          </div>

          <PensionTaxResidencyQa />

          {/* Featured Guides - Links to specific blog posts */}
          <div className="mt-10">
            <h2 className="text-xl font-semibold mb-6 text-center">Essential Retirement Guides</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Link href="/blog/mtrs-retirement-chart" className="group" title="MTRS Retirement Chart">
                <Card className="h-full hover:shadow-lg transition-all hover:border-blue-300">
                  <CardHeader>
                    <Badge variant="outline" className="w-fit mb-2 text-xs">MTRS</Badge>
                    <CardTitle className="text-base group-hover:text-blue-600 flex items-center gap-2">
                      <FileText className="h-4 w-4 flex-shrink-0" />
                      MTRS retirement chart
                    </CardTitle>
                    <CardDescription className="text-sm">
                      Tier 1 vs Tier 2 age factors, RetirementPlus milestones, and worked Option A examples
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <span className="text-sm text-blue-600 flex items-center gap-1 group-hover:gap-2 transition-all">
                      Read Guide <ArrowRight className="h-4 w-4" />
                    </span>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/blog/massachusetts-group-4-retirement-chart" className="group" title="Massachusetts Group 4 Retirement Chart">
                <Card className="h-full hover:shadow-lg transition-all hover:border-blue-300">
                  <CardHeader>
                    <Badge variant="outline" className="w-fit mb-2 text-xs">Group 4</Badge>
                    <CardTitle className="text-base group-hover:text-blue-600 flex items-center gap-2">
                      <FileText className="h-4 w-4 flex-shrink-0" />
                      Group 4 retirement chart
                    </CardTitle>
                    <CardDescription className="text-sm">
                      Pre- and post-2012 age factors for police, firefighters, and corrections
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <span className="text-sm text-blue-600 flex items-center gap-1 group-hover:gap-2 transition-all">
                      Read Guide <ArrowRight className="h-4 w-4" />
                    </span>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/blog/is-option-c-worth-it-massachusetts" className="group" title="Is Option C Worth It?">
                <Card className="h-full hover:shadow-lg transition-all hover:border-blue-300">
                  <CardHeader>
                    <Badge variant="outline" className="w-fit mb-2 text-xs">Option C</Badge>
                    <CardTitle className="text-base group-hover:text-blue-600 flex items-center gap-2">
                      <FileText className="h-4 w-4 flex-shrink-0" />
                      Is Option C worth it?
                    </CardTitle>
                    <CardDescription className="text-sm">
                      Survivor break-even math by age gap, plus the pop-up if the survivor dies first
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <span className="text-sm text-blue-600 flex items-center gap-1 group-hover:gap-2 transition-all">
                      Read Guide <ArrowRight className="h-4 w-4" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              <Link href="/blog/massachusetts-cola-2026-complete-guide" className="group" title="Massachusetts COLA 2027 Complete Guide">
                <Card className="h-full hover:shadow-lg transition-all hover:border-blue-300">
                  <CardHeader>
                    <Badge variant="outline" className="w-fit mb-2 text-xs">COLA</Badge>
                    <CardTitle className="text-base group-hover:text-blue-600 flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 flex-shrink-0" />
                      Massachusetts COLA 2027 Guide
                    </CardTitle>
                    <CardDescription className="text-sm">
                      Everything about the 3% COLA on the first $13,000 and how it affects your pension
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <span className="text-sm text-blue-600 flex items-center gap-1 group-hover:gap-2 transition-all">
                      Read Guide <ArrowRight className="h-4 w-4" />
                    </span>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/blog/understanding-massachusetts-pension-options" className="group" title="Understanding Massachusetts Pension Options A, B, C">
                <Card className="h-full hover:shadow-lg transition-all hover:border-blue-300">
                  <CardHeader>
                    <Badge variant="outline" className="w-fit mb-2 text-xs">Options</Badge>
                    <CardTitle className="text-base group-hover:text-blue-600 flex items-center gap-2">
                      <FileText className="h-4 w-4 flex-shrink-0" />
                      Pension Options A, B, C Guide
                    </CardTitle>
                    <CardDescription className="text-sm">
                      Compare survivor benefits and choose the right option for your situation
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <span className="text-sm text-blue-600 flex items-center gap-1 group-hover:gap-2 transition-all">
                      Read Guide <ArrowRight className="h-4 w-4" />
                    </span>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/blog/retirement-planning-for-massachusetts-state-employees" className="group" title="Retirement Planning Timeline for Massachusetts Employees">
                <Card className="h-full hover:shadow-lg transition-all hover:border-blue-300">
                  <CardHeader>
                    <Badge variant="outline" className="w-fit mb-2 text-xs">Planning</Badge>
                    <CardTitle className="text-base group-hover:text-blue-600 flex items-center gap-2">
                      <Clock className="h-4 w-4 flex-shrink-0" />
                      Retirement Planning Timeline
                    </CardTitle>
                    <CardDescription className="text-sm">
                      Year-by-year checklist from 5 years before retirement to your last day
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <span className="text-sm text-blue-600 flex items-center gap-1 group-hover:gap-2 transition-all">
                      Read Guide <ArrowRight className="h-4 w-4" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            </div>

            <div className="text-center mt-6">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium"
                title="View all Massachusetts retirement blog articles"
              >
                <BookOpen className="h-4 w-4" />
                View All Retirement Guides
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <RelatedTools currentSlug="calculator" />
        </div>
      </div>
      <ExitIntentModal />
    </>
  )
}

function CalculatorSkeleton() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>
      <div className="space-y-2">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>
      <Skeleton className="h-40 w-full" />
    </div>
  )
}
