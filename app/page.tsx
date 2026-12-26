import React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  Calculator,
  Clock,
  TrendingUp,
  CheckCircle,
  Shield,
  FileText,
  Lock,
  BookOpen
} from "lucide-react"
import { generateSEOMetadata } from "@/components/seo/metadata"
import { LandingSchema, PlanAnswers, homeAnswers } from "@/components/seo/pension-landing"
import { NewsletterSignup } from "@/components/email/newsletter-signup"
import { AnimateOnScroll, StaggerChildren, StaggerItem } from "@/components/ui/animate-on-scroll"
import {
  HOME_PAGE_DESCRIPTION,
  HOME_PAGE_TITLE,
} from "@/lib/seo/calculator-intent"

export const metadata = generateSEOMetadata({
  title: HOME_PAGE_TITLE,
  description: HOME_PAGE_DESCRIPTION,
  path: "/",
  keywords: [
    "Massachusetts public employee retirement",
    "MSRB pension planning",
    "Group 1 vs Group 4 pension",
    "Massachusetts COLA 2026",
    "Option C survivor benefits",
    "social security windfall elimination ma"
  ],
})

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <LandingSchema page="home" title={HOME_PAGE_TITLE} description={HOME_PAGE_DESCRIPTION} questions={homeAnswers} />

      {/* Hero Section - Free-calculator-first, trust-led */}
      <section className="bg-mrs-navy-900 text-white py-10 md:py-16 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-slate-900/50"></div>

        <div className="container px-4 md:px-6 relative z-10">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="space-y-6">
              {/* Trust Badge */}
              <div className="flex items-center gap-2">
                <Badge className="bg-mrs-blue-600/30 text-white border-sky-400/30 backdrop-blur-md shadow-sm">
                  <Shield className="w-3 h-3 mr-1 text-mrs-gold-400" />
                  Independent public pension estimates
                </Badge>
              </div>

              {/* Headline */}
              <h1 className="text-[clamp(1.7rem,8vw,2.25rem)] font-heading font-bold leading-tight tracking-tight sm:text-5xl xl:text-6xl">
                Massachusetts{" "}
                <span className="block text-mrs-gold-400">pension calculator</span>
              </h1>
              <p className="text-lg leading-relaxed text-slate-100 md:text-xl">
                How much could you receive each month? Choose your retirement system to see how age, service and pay affect your estimate.
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-blue-100">
                <span className="inline-flex items-center gap-2"><CheckCircle className="h-4 w-4 text-mrs-gold-400" />Free estimate</span>
                <span className="inline-flex items-center gap-2"><Lock className="h-4 w-4 text-mrs-gold-400" />No login required</span>
              </div>
              <nav aria-label="Choose a pension calculator" className="grid max-w-lg gap-3">
                <Link href="/calculator" className="flex items-center justify-between gap-3 rounded-xl bg-mrs-gold-400 px-5 py-3 font-bold text-mrs-navy-900 hover:bg-yellow-300">
                  <span>State and municipal employees{" "}<span className="block text-sm font-medium">Groups 1, 2 and 4</span></span>
                  <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0" />
                </Link>
                <Link href="/teachers" className="flex items-center justify-between gap-3 rounded-xl bg-white px-5 py-3 font-bold text-mrs-navy-900 hover:bg-blue-50">
                  <span>Massachusetts teachers{" "}<span className="block text-sm font-medium">MTRS and RetirementPlus</span></span>
                  <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0" />
                </Link>
                <Link href="/calculator/group-3" className="w-fit py-2 font-semibold text-blue-100 underline underline-offset-4 hover:text-white">
                  State Police · Group 3 Option A estimator
                </Link>
              </nav>
              <p className="max-w-xl text-sm leading-relaxed text-slate-300">
                Mass Pension is independent of the Commonwealth and its retirement boards. Your board determines your official benefit.
              </p>
            </div>

            {/* Hero Visual - Honest example estimate */}
            <div className="mx-auto w-full max-w-lg lg:mx-0 relative">
              <div className="absolute inset-0 bg-gradient-to-r from-mrs-gold-400/20 to-mrs-gold-600/20 rounded-3xl blur-3xl"></div>
              <div className="relative bg-white/95 backdrop-blur-sm border border-white/20 rounded-3xl shadow-2xl overflow-hidden">
                <div className="p-4 sm:p-6">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                      <Calculator className="h-5 w-5 text-mrs-blue-600" />
                      <span className="font-semibold text-mrs-navy-900">Group 1 estimate</span>
                    </div>
                    <Badge className="bg-slate-100 text-slate-600 border border-slate-200 font-medium">
                      Example
                    </Badge>
                  </div>

                  {/* Sample inputs */}
                  <div className="space-y-3 mb-5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">Group</span>
                      <span className="font-semibold text-mrs-navy-900">Group 1 · Age 65</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">Avg. highest 3-yr salary</span>
                      <span className="font-semibold text-mrs-navy-900">$95,000</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">Years of service</span>
                      <span className="font-semibold text-mrs-navy-900">30 years</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">Benefit factor</span>
                      <span className="font-semibold text-mrs-navy-900">2.5%</span>
                    </div>
                  </div>

                  {/* Estimated result */}
                  <div className="bg-gradient-to-br from-mrs-navy-900/5 to-mrs-blue-600/5 rounded-xl p-4 border border-slate-100 text-center mb-4">
                    <div className="text-xs text-slate-600 mb-1 uppercase tracking-wider">Estimated Option A pension</div>
                    <div className="text-3xl font-bold text-mrs-navy-900">$71,250<span className="text-base font-medium text-slate-600">/yr</span></div>
                    <div className="text-sm text-gray-600 mt-1">$5,937.50 per month before deductions</div>
                  </div>

                  <div className="text-sm text-slate-600 text-center mb-4">
                    Joined before April 2, 2012. $95,000 × 30 × 2.5% = $71,250.
                  </div>

                  {/* CTA Button */}
                  <Button className="w-full bg-mrs-blue-600 text-white hover:bg-sky-800" asChild>
                    <Link href="/calculator#state-estimate">
                      <Calculator className="mr-2 h-4 w-4" />
                      Estimate my state pension
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PlanAnswers />

      {/* Latest Retirement Guides Section - SEO Internal Linking */}
      <section className="py-16 bg-mrs-navy-900 border-t border-mrs-navy-800">
        <div className="container mx-auto px-4">
          <AnimateOnScroll variant="fade-up">
            <div className="text-center mb-10">
              <Badge className="mb-4 bg-mrs-blue-900/50 text-blue-100 border-mrs-blue-700/50">
                <BookOpen className="w-3 h-3 mr-1" />
                Expert Guides
              </Badge>
              <h2 className="text-3xl font-heading font-bold text-white mb-4">
                Latest Retirement Planning Guides
              </h2>
              <p className="text-lg text-blue-200 max-w-2xl mx-auto">
                Expert insights on Massachusetts pension benefits, COLA adjustments, and retirement optimization strategies.
              </p>
            </div>
          </AnimateOnScroll>

          <StaggerChildren className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* COLA 2026 Guide */}
            <StaggerItem>
            <Link href="/blog/massachusetts-cola-2026-complete-guide" className="group" title="Massachusetts COLA 2026 Complete Guide">
              <Card className="h-full bg-mrs-navy-800 border-mrs-navy-700 hover:shadow-xl transition-all duration-300 hover:border-mrs-gold-500/50 hover:-translate-y-1">
                <CardHeader>
                  <Badge variant="outline" className="w-fit mb-2 text-xs bg-green-900/30 text-green-200 border-green-700/50">COLA Updates</Badge>
                  <CardTitle className="text-lg text-white group-hover:text-mrs-gold-400 transition-colors flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-green-400 flex-shrink-0" />
                    Massachusetts COLA 2026 Guide
                  </CardTitle>
                  <CardDescription className="text-slate-400">
                    Everything about the 3% COLA rate, $13,000 cap, and how annual adjustments affect your retirement income.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500 flex items-center gap-1">
                      <Clock className="h-3 w-3" /> 10 min read
                    </span>
                    <span className="text-mrs-gold-500 flex items-center gap-1 group-hover:gap-2 transition-all">
                      Read Guide <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
            </StaggerItem>

            {/* Social Security Fairness Act */}
            <StaggerItem>
            <Link href="/blog/social-security-fairness-act-what-massachusetts-state-employees-need-to-know" className="group" title="Social Security Fairness Act Guide">
              <Card className="h-full bg-mrs-navy-800 border-mrs-navy-700 hover:shadow-xl transition-all duration-300 hover:border-mrs-gold-500/50 hover:-translate-y-1">
                <CardHeader>
                  <Badge variant="outline" className="w-fit mb-2 text-xs bg-purple-900/30 text-purple-200 border-purple-700/50">Breaking News</Badge>
                  <CardTitle className="text-lg text-white group-hover:text-mrs-gold-400 transition-colors flex items-center gap-2">
                    <Shield className="h-5 w-5 text-purple-400 flex-shrink-0" />
                    Social Security Fairness Act
                  </CardTitle>
                  <CardDescription className="text-slate-400">
                    How the elimination of WEP/GPO increases your Social Security benefits and what to expect.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500 flex items-center gap-1">
                      <Clock className="h-3 w-3" /> 8 min read
                    </span>
                    <span className="text-mrs-gold-500 flex items-center gap-1 group-hover:gap-2 transition-all">
                      Read Guide <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
            </StaggerItem>

            {/* Pension Options Guide */}
            <StaggerItem>
            <Link href="/blog/understanding-massachusetts-pension-options" className="group" title="Massachusetts Pension Options A, B, C Guide">
              <Card className="h-full bg-mrs-navy-800 border-mrs-navy-700 hover:shadow-xl transition-all duration-300 hover:border-mrs-gold-500/50 hover:-translate-y-1">
                <CardHeader>
                  <Badge variant="outline" className="w-fit mb-2 text-xs bg-blue-900/30 text-blue-200 border-blue-700/50">Essential</Badge>
                  <CardTitle className="text-lg text-white group-hover:text-mrs-gold-400 transition-colors flex items-center gap-2">
                    <FileText className="h-5 w-5 text-blue-400 flex-shrink-0" />
                    Pension Options A, B, C
                  </CardTitle>
                  <CardDescription className="text-slate-400">
                    Complete guide to choosing between maximum benefits, survivor protection, and joint options.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500 flex items-center gap-1">
                      <Clock className="h-3 w-3" /> 8 min read
                    </span>
                    <span className="text-mrs-gold-500 flex items-center gap-1 group-hover:gap-2 transition-all">
                      Read Guide <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
            </StaggerItem>
          </StaggerChildren>

          {/* View All Link */}
          <div className="text-center mt-10">
            <Button variant="outline" size="lg" asChild className="group border-mrs-blue-200 text-mrs-blue-700 hover:bg-mrs-blue-50 hover:text-mrs-blue-800 hover:border-mrs-blue-300">
              <Link href="/blog" title="View all Massachusetts retirement planning articles">
                <BookOpen className="mr-2 h-5 w-5" />
                View All Retirement Guides
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter Signup Section */}
      <section className="py-16 bg-gradient-to-br from-mrs-navy-900 to-mrs-navy-800 text-white">
        <div className="container mx-auto px-4">
          <AnimateOnScroll variant="fade-up">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-heading font-bold text-white mb-4">
                Stay Ahead of Your Retirement
              </h2>
              <p className="text-lg text-blue-100">
                Get exclusive Massachusetts retirement planning insights, COLA updates, and calculator enhancements delivered to your inbox.
              </p>
            </div>
            <NewsletterSignup variant="default" dark={true} className="bg-white/10 border-white/20 text-white placeholder:text-blue-200" />
          </div>
          </AnimateOnScroll>
        </div>
      </section>
    </div>
  );
}
