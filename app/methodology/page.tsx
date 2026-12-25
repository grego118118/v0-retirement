import { Metadata } from "next"
import Link from "next/link"
import { Calculator, BookOpen, Scale, ArrowLeft } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { STATE_CALCULATOR_ANCHOR, TEACHER_CALCULATOR_ANCHOR } from "@/lib/seo/calculator-intent"
import { PensionTaxResidencyQa } from "@/components/seo/pension-tax-residency-qa"

export const metadata: Metadata = {
  title: "MSRB Pension Formulas and Calculation Methodology",
  description: "The official MSRB formulas, assumptions, and statutory sources behind Mass Pension estimates.",
}

export default function MethodologyPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-mrs-navy-900 text-white py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="container mrs-page-wrapper relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Link href="/about" className="inline-flex items-center text-blue-100 hover:text-white mb-6 transition-colors font-medium">
              <ArrowLeft size={16} className="mr-2" /> Back to About
            </Link>
            <Badge className="mb-4 bg-mrs-gold-500/20 text-mrs-gold-100 border-mrs-gold-400/30 flex w-fit mx-auto items-center gap-1">
              <Scale size={14} />
              <span>Transparency First</span>
            </Badge>
            <h1 className="text-4xl md:text-5xl font-heading font-bold tracking-tight mb-6 leading-tight">
              MSRB Pension Formulas and Calculation Methodology
            </h1>
            <p className="text-xl text-blue-100 leading-relaxed max-w-2xl mx-auto font-sans">
              We believe in showing our work. Here are the exact official formulas and assumptions used to generate your estimates.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 bg-slate-50 dark:bg-slate-900 py-12 md:py-16">
        <div className="container mrs-page-wrapper max-w-4xl mx-auto space-y-8">

          {/* Disclaimer Card */}
          <div className="bg-mrs-gold-50 border border-mrs-gold-200 rounded-2xl p-6 md:p-8 flex gap-4">
            <div className="shrink-0 text-mrs-gold-600 mt-1">
              <BookOpen size={24} />
            </div>
            <div>
              <h3 className="text-mrs-navy-900 dark:text-white font-bold text-lg mb-2 font-heading">Research Basis</h3>
              <p className="text-mrs-navy-800/80 dark:text-slate-300 leading-relaxed text-sm">
                This page documents the logic derived from{" "}
                <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32" className="underline" target="_blank" rel="noopener noreferrer">
                  M.G.L. c. 32
                </a>
                , including the superannuation formula in § 5, group classification in § 3, and Options A/B/C in § 12, plus MSRB regulations. While we strive for 100% statutory accuracy, these results are approximations for planning purposes. Official final determinations are always made by the State Retirement Board.
              </p>
            </div>
          </div>

          {/* Core Formula Section */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm p-8 md:p-10">
            <h2 className="text-2xl font-bold font-heading text-mrs-navy-900 dark:text-white mb-6 flex items-center gap-3">
              <span className="w-10 h-10 rounded-lg bg-mrs-navy-100 text-mrs-navy-600 flex items-center justify-center text-sm font-bold">1</span>
              The Core Pension Formula
            </h2>
            <div className="bg-slate-50 rounded-xl p-6 border border-slate-200 mb-6 text-center">
              <p className="text-lg md:text-xl font-mono text-slate-700 font-bold">
                Annual Pension = <span className="text-mrs-navy-600">Avg. Salary</span> × <span className="text-mrs-blue-600">Years of Service</span> × <span className="text-mrs-gold-600">Benefit Factor</span>
              </p>
            </div>
            <ul className="space-y-4 text-slate-600 dark:text-slate-300">
              <li className="flex gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-mrs-navy-400 mt-2 shrink-0" />
                <span><strong className="text-mrs-navy-900 dark:text-white">Average Salary:</strong> The average of your highest 36 consecutive months of regular compensation (or highest 5 years for those hired after April 2, 2012).</span>
              </li>
              <li className="flex gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-mrs-blue-400 mt-2 shrink-0" />
                <span><strong className="text-mrs-navy-900 dark:text-white">Benefit Factor:</strong> A percentage based on your age at retirement and your Group classification (1, 2, or 4). This typically ranges from 1.5% to 2.5% per year of service.</span>
              </li>
              <li className="flex gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-mrs-gold-400 mt-2 shrink-0" />
                <span><strong className="text-mrs-navy-900 dark:text-white">The 80% Cap:</strong> Your base pension cannot exceed 80% of your average salary under M.G.L. c. 32, § 5(2)(c).</span>
              </li>
            </ul>
          </div>

          {/* COLA Section */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm p-8 md:p-10">
            <h2 className="text-2xl font-bold font-heading text-mrs-navy-900 dark:text-white mb-6 flex items-center gap-3">
              <span className="w-10 h-10 rounded-lg bg-mrs-gold-100 text-mrs-gold-600 flex items-center justify-center text-sm font-bold">2</span>
              Cost of Living Adjustment (COLA)
            </h2>
            <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
              Massachusetts state retirees typically receive an annual COLA. The current statutory base is often misunderstood.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                <h4 className="font-bold text-mrs-navy-900 dark:text-white mb-2">The "$13,000 Base"</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  The standard 3% COLA is only applied to the first $13,000 of your annual pension allowance, not the total amount.
                </p>
              </div>
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                <h4 className="font-bold text-mrs-navy-900 dark:text-white mb-2">Maximum Annual Increase</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  This results in a maximum increase of roughly $390/year (or $32.50/month), compounding annually over time.
                </p>
              </div>
            </div>
          </div>

          {/* Option C Section */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm p-8 md:p-10">
            <h2 className="text-2xl font-bold font-heading text-mrs-navy-900 dark:text-white mb-6 flex items-center gap-3">
              <span className="w-10 h-10 rounded-lg bg-mrs-navy-100 text-mrs-navy-600 flex items-center justify-center text-sm font-bold">3</span>
              Survivor Options (Rate Factors)
            </h2>
            <p className="text-slate-600 mb-4 leading-relaxed">
              We calculate Option C based on the actuarial tables provided by PERAC. The reduction factor depends on the age difference between you and your beneficiary.
            </p>
            <ul className="space-y-3 text-slate-600 dark:text-slate-300 text-sm">
              <li className="flex gap-2 items-center">
                <span className="font-bold text-mrs-navy-900 dark:text-white">Option A:</span> No survivor benefits suitable (100% payout).
              </li>
              <li className="flex gap-2 items-center">
                <span className="font-bold text-mrs-navy-900 dark:text-white">Option B:</span> Declining account balance (approx. 1-3% reduction).
              </li>
              <li className="flex gap-2 items-center">
                <span className="font-bold text-mrs-navy-900 dark:text-white">Option C:</span> Joint and Survivor annuity (~9-12% reduction typ.).
              </li>
            </ul>
          </div>

          <PensionTaxResidencyQa heading="Tax, moving, and the statute" />

          {/* CTA */}
          <div className="flex justify-center gap-4 pt-8">
            <Button size="lg" className="bg-mrs-navy-800 hover:bg-mrs-navy-900 font-bold" asChild>
              <Link href="/calculator">
                <Calculator className="mr-2 h-5 w-5" />
                {STATE_CALCULATOR_ANCHOR}
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/teachers">
                {TEACHER_CALCULATOR_ANCHOR}
              </Link>
            </Button>
          </div>

        </div>
      </main>
    </div>
  )
}


