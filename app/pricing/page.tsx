import { PricingSection } from "@/components/pricing/pricing-section"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calculator, Users, Building, FileText, Download } from "lucide-react"
import Link from "next/link"
import { Breadcrumbs } from "@/components/seo/breadcrumbs"
import { ExitIntentModal } from "@/components/premium/exit-intent-modal"
import { ReportMoneyBackGuarantee } from "@/components/calculator/report-money-back-guarantee"

// Feature-specific messaging
const featureMessages = {
  'pdf-reports': {
    badge: 'PDF Reports',
    icon: FileText,
    title: 'Unlock Professional PDF Reports',
    description: 'Generate comprehensive retirement analysis reports with official calculations, projections, and professional formatting.',
    highlight: 'You were trying to access PDF generation - a Premium feature.'
  },
  'wizard': {
    badge: 'Retirement Wizard',
    icon: Calculator,
    title: 'Access the Complete Retirement Wizard',
    description: 'Step-by-step guided analysis combining pension and Social Security benefits with optimization recommendations.',
    highlight: 'You were trying to access the retirement wizard - a Premium feature.'
  },
  'default': {
    badge: 'Flexible Pricing',
    icon: Calculator,
    title: 'Choose Your Perfect Plan',
    description: 'Start free with basic pension calculations, or unlock advanced features with Premium. Enterprise solutions available for organizations.',
    highlight: null
  }
}

const businessFeatures = [
  "White-label pension calculator",
  "Custom branding and domains",
  "Bulk user management",
  "Advanced analytics and reporting",
  "Priority integration support",
  "Dedicated account manager",
  "Custom calculation formulas",
  "API access for integrations"
]

function PricingPageContent({ feature, reportCanceled }: { feature: string; reportCanceled: boolean }) {
  const featureConfig = featureMessages[feature as keyof typeof featureMessages] || featureMessages.default
  const FeatureIcon = featureConfig.icon

  return (

    <div className="flex flex-col min-h-screen whitespace-normal">
      {/* Hero Section - Matching Site Standard */}
      <section className="bg-mrs-navy-900 text-white py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="container mrs-page-wrapper relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4 bg-blue-500/20 text-blue-100 border-blue-400/30">
              <FeatureIcon className="mr-1 h-3 w-3" />
              {featureConfig.badge}
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 leading-tight">
              {featureConfig.title}
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 leading-relaxed max-w-2xl mx-auto">
              {featureConfig.description}
            </p>
          </div>
        </div>
      </section>

      <main className="flex-1 bg-slate-50 dark:bg-slate-900 py-12 md:py-20">
        <div className="container mrs-page-wrapper">
          <Breadcrumbs
            items={[{ label: "Pricing" }]}
            className="mb-8"
          />
          {/* Feature-specific highlight banner */}
          {featureConfig.highlight && (
            <div className="mb-12 p-6 bg-amber-50 border border-amber-200 rounded-2xl text-center shadow-sm">
              <div className="flex items-center justify-center gap-3 text-amber-800">
                <FeatureIcon className="w-6 h-6" />
                <span className="font-bold text-lg">{featureConfig.highlight}</span>
              </div>
            </div>
          )}

          {reportCanceled && (
            <div className="mb-10 max-w-4xl mx-auto rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm dark:border-slate-700 dark:bg-slate-800">
              <p className="text-base font-medium text-slate-800 dark:text-slate-100">
                Checkout was canceled — no charge was made. Return to the calculator anytime to generate your $39 report.
              </p>
              <div className="mt-4 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button variant="outline" asChild>
                  <Link href="/calculator">State &amp; Municipal Employees</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/teachers">MTRS Teachers</Link>
                </Button>
              </div>
            </div>
          )}

          {/* One-time report — prominent beside/above the subscription plans */}
          <div className="mb-12 max-w-4xl mx-auto">
            <Card className="relative overflow-hidden border-mrs-gold-300 dark:border-mrs-gold-500/40">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-mrs-gold-400 to-mrs-gold-600" />
              <CardHeader>
                <div className="flex items-center gap-2 mb-1">
                  <FileText className="h-5 w-5 text-mrs-gold-600" />
                  <Badge className="bg-mrs-gold-100 text-mrs-gold-800 dark:bg-mrs-gold-500/20 dark:text-mrs-gold-300">One-time · No subscription</Badge>
                </div>
                <CardTitle className="text-2xl">Complete Retirement Report — $39</CardTitle>
                <CardDescription>
                  Not ready to subscribe? Buy a single, professional PDF analysis of your pension — pay once, no recurring charge.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 gap-3 mb-6">
                  {[
                    "Personalized pension estimate",
                    "Options A, B & C with survivor benefits",
                    "Estimated lifetime totals and break-even ages",
                    "Professional PDF to keep or share with an advisor",
                  ].map((f, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm">
                      <Download className="h-4 w-4 text-mrs-gold-600 flex-shrink-0" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-col gap-3">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                    <Button className="bg-gradient-to-r from-mrs-gold-500 to-mrs-gold-600 hover:from-mrs-gold-400 hover:to-mrs-gold-500 text-white font-bold" asChild>
                      <Link href="/calculator">
                        <Calculator className="mr-2 h-4 w-4" />
                        State &amp; Municipal Employees
                      </Link>
                    </Button>
                    <Button variant="outline" asChild>
                      <Link href="/teachers">MTRS Teachers</Link>
                    </Button>
                    <Button variant="outline" asChild>
                      <a href="/samples/masspension-retirement-report.pdf" target="_blank" rel="noopener noreferrer">View sample report (PDF)</a>
                    </Button>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    Enter your details in the free calculator, then buy your report on the results page.
                  </span>
                  <ReportMoneyBackGuarantee />
                  <p className="text-sm text-muted-foreground">
                    Already bought a report?{" "}
                    <Link href="/report/recover" className="font-medium text-mrs-navy-900 underline dark:text-white">
                      Resend your download link
                    </Link>
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Pricing Section */}
          <PricingSection />

          {/* Enterprise Section */}
          <div className="mt-20">
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-200">
                <Building className="mr-1 h-3 w-3" />
                Enterprise Solutions
              </Badge>
              <h2 className="text-3xl font-bold tracking-tight mb-4">
                Built for Organizations
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Custom solutions for HR departments, unions, financial advisors, and government agencies
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
              <Card className="relative">
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="h-5 w-5 text-indigo-500" />
                    <CardTitle className="text-xl">For HR Departments</CardTitle>
                  </div>
                  <CardDescription>
                    Help your employees understand their retirement benefits
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start gap-2 text-sm">
                      <div className="h-1.5 w-1.5 rounded-full bg-indigo-500 mt-2 flex-shrink-0"></div>
                      <span>Branded calculator for your employees</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm">
                      <div className="h-1.5 w-1.5 rounded-full bg-indigo-500 mt-2 flex-shrink-0"></div>
                      <span>Bulk user management and analytics</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm">
                      <div className="h-1.5 w-1.5 rounded-full bg-indigo-500 mt-2 flex-shrink-0"></div>
                      <span>Integration with HR systems</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm">
                      <div className="h-1.5 w-1.5 rounded-full bg-indigo-500 mt-2 flex-shrink-0"></div>
                      <span>Custom reporting and insights</span>
                    </li>
                  </ul>
                  <Button className="w-full" variant="outline" asChild>
                    <Link href="/contact?type=hr">Request Demo</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="relative">
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Building className="h-5 w-5 text-green-500" />
                    <CardTitle className="text-xl">For Financial Advisors</CardTitle>
                  </div>
                  <CardDescription>
                    Add value for your state employee clients
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start gap-2 text-sm">
                      <div className="h-1.5 w-1.5 rounded-full bg-green-500 mt-2 flex-shrink-0"></div>
                      <span>White-label solution with your branding</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm">
                      <div className="h-1.5 w-1.5 rounded-full bg-green-500 mt-2 flex-shrink-0"></div>
                      <span>Client portfolio management</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm">
                      <div className="h-1.5 w-1.5 rounded-full bg-green-500 mt-2 flex-shrink-0"></div>
                      <span>Advanced scenario modeling tools</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm">
                      <div className="h-1.5 w-1.5 rounded-full bg-green-500 mt-2 flex-shrink-0"></div>
                      <span>Professional reporting features</span>
                    </li>
                  </ul>
                  <Button className="w-full" variant="outline" asChild>
                    <Link href="/contact?type=advisor">Get Started</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>

            <Card className="max-w-4xl mx-auto mt-8">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Enterprise Features</CardTitle>
                <CardDescription>
                  Everything in Premium, plus advanced organization tools
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    {businessFeatures.slice(0, 4).map((feature, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="h-2 w-2 rounded-full bg-primary"></div>
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-3">
                    {businessFeatures.slice(4).map((feature, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="h-2 w-2 rounded-full bg-primary"></div>
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="text-center mt-8">
                  <Button size="lg" asChild>
                    <Link href="/contact?type=enterprise">
                      Contact Sales Team
                    </Link>
                  </Button>
                  <p className="text-sm text-muted-foreground mt-2">
                    Custom pricing based on your needs
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* FAQ Section */}
          <div className="mt-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-lg text-muted-foreground">
                Everything you need to know about our pricing
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="space-y-6">
                <div>
                  <h3 className="font-medium mb-2">How accurate are the calculations?</h3>
                  <p className="text-sm text-muted-foreground">
                    Our calculations use the official Massachusetts retirement system formulas and are updated regularly to reflect current regulations.
                  </p>
                </div>
                <div>
                  <h3 className="font-medium mb-2">Can I switch plans anytime?</h3>
                  <p className="text-sm text-muted-foreground">
                    Yes, you can upgrade or downgrade your plan at any time. Changes take effect at your next billing cycle.
                  </p>
                </div>
                <div>
                  <h3 className="font-medium mb-2">Is there a setup fee?</h3>
                  <p className="text-sm text-muted-foreground">
                    No setup fees for individual or Premium plans. Enterprise solutions may include implementation fees based on complexity.
                  </p>
                </div>
              </div>
              <div className="space-y-6">
                <div>
                  <h3 className="font-medium mb-2">What happens to my data if I cancel?</h3>
                  <p className="text-sm text-muted-foreground">
                    You can export your saved calculations before canceling. We retain data for 30 days in case you want to reactivate.
                  </p>
                </div>
                <div>
                  <h3 className="font-medium mb-2">Do you offer discounts for groups?</h3>
                  <p className="text-sm text-muted-foreground">
                    Yes, we offer volume discounts for groups of 10+ users. Contact our sales team for custom pricing.
                  </p>
                </div>
                <div>
                  <h3 className="font-medium mb-2">Is support included?</h3>
                  <p className="text-sm text-muted-foreground">
                    Email support is included with all plans. Premium users get priority support, and Enterprise customers get dedicated support.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <ExitIntentModal />
    </div>
  )

}

interface PricingPageProps {
  searchParams: Promise<{ feature?: string | string[]; report?: string | string[] }>
}

export default async function PricingPage({ searchParams }: PricingPageProps) {
  const params = await searchParams
  const rawFeature = params.feature
  const feature = (Array.isArray(rawFeature) ? rawFeature[0] : rawFeature) || "default"
  const rawReport = params.report
  const report = (Array.isArray(rawReport) ? rawReport[0] : rawReport) || ""

  return <PricingPageContent feature={feature} reportCanceled={report === "canceled"} />
}