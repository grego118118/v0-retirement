import TrustShield from "@/components/marketing/TrustShield";
import { User, Cpu, Landmark, ShieldCheck, Mail, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";


export const metadata = {
  title: "About Mass Pension | MassPension.com",
  description: "Mass Pension is an independent calculator built by Gregory (Greg) Oravec, a 30-year Massachusetts state employee and NEPBA member. Not affiliated with any union, the MSRB, or MTRS.",
};


export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section - Matching Site Standard */}
      <section className="bg-mrs-navy-900 text-white py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="container mrs-page-wrapper relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="bg-mrs-gold-500/20 text-mrs-gold-100 border-mrs-gold-400/30 font-heading">
                <User className="w-3 h-3 mr-1" />
                Mission & Purpose
              </Badge>
              <h1 className="text-4xl md:text-6xl font-heading font-bold tracking-tight leading-tight">
                About <span className="text-transparent bg-clip-text bg-gradient-to-r from-mrs-gold-400 to-mrs-gold-600">Mass Pension</span>
              </h1>
              <p className="text-xl md:text-2xl text-blue-100 leading-relaxed max-w-xl font-sans">
                A plain calculator for Massachusetts public employees and retirees, built by someone who is in the system himself.
              </p>
              <div className="pt-4">
                <Button size="lg" className="bg-white text-mrs-navy-900 hover:bg-slate-100 font-bold rounded-xl inline-flex flex-row flex-nowrap items-center" asChild>
                  <a href="mailto:hello@masspension.com" className="inline-flex flex-row flex-nowrap items-center gap-2">
                    <Mail className="h-5 w-5 shrink-0" />
                    Contact Greg
                  </a>
                </Button>
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="aspect-square rounded-3xl overflow-hidden bg-white/10 border border-white/20 backdrop-blur-sm relative group shadow-2xl">
                <Image
                  src="/images/about-hero.webp"
                  alt="Developed in Western Massachusetts"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8">
                  <p className="text-white font-bold text-2xl mb-2 font-heading">Developed in Western MA</p>
                  <p className="text-blue-100/90 text-sm italic leading-relaxed font-sans">
                    "Built by technologists in the Pioneer Valley, for the retirees who built our communities."
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Main Content Sections */}
      <main className="flex-1 bg-slate-50 dark:bg-slate-900 py-12 md:py-20">
        <div className="container mrs-page-wrapper">
          <Breadcrumbs
            items={[{ label: "About" }]}
            className="mb-8"
          />
          {/* Trust Ticker */}
          <div className="mb-20">
            <TrustShield />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-slate-800 p-8 md:p-10 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center mb-6">
                <Landmark className="text-blue-600" size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Regulatory Accuracy</h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
                We stay deep in the weeds of PERAC memos and MSRB policy updates. When a new law like the Social Security Fairness Act passes, we update our logic within 48 hours.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 p-8 md:p-10 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-indigo-100 flex items-center justify-center mb-6">
                <Cpu className="text-indigo-600" size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Modern User Experience</h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
                Benefit calculations shouldn't require a 40-page PDF and a calculator. Our "Audit-as-a-Service" model simplifies complex math into clear, visual signals.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 p-8 md:p-10 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center mb-6">
                <ShieldCheck className="text-green-600" size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Data Sovereignty</h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
                We pioneered the "No-Store" guarantee. Your pension data is processed in your browser's memory and vanishes the moment you close the tab. Security by design.
              </p>
            </div>
          </div>

          {/* Who built this */}
          <div className="mt-20 bg-white dark:bg-slate-800 rounded-3xl p-8 md:p-12 shadow-sm border border-slate-200 dark:border-slate-700">
            <div className="max-w-3xl">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">Who built this</h2>
              <p className="text-lg text-slate-700 dark:text-slate-200 mb-4 leading-relaxed">
                Mass Pension was built by Gregory (Greg) Oravec. Greg is a 30-year Massachusetts state employee and a current union member (NEPBA).
              </p>
              <p className="text-lg text-slate-700 dark:text-slate-200 mb-4 leading-relaxed">
                The site is independent. It is not affiliated with or endorsed by any union, the Massachusetts State Retirement Board (MSRB), or the Massachusetts Teachers&rsquo; Retirement System (MTRS).
              </p>
              <p className="text-lg text-slate-700 dark:text-slate-200 mb-6 leading-relaxed">
                The site was built by Greg&rsquo;s web company,{" "}
                <a href="https://gowebautomations.com" className="text-blue-700 dark:text-blue-300 underline font-semibold" rel="noopener noreferrer">
                  Go Web Automations
                </a>.
              </p>
              <p className="text-lg text-slate-700 dark:text-slate-200 mb-4 leading-relaxed">
                Follow Mass Pension on{" "}
                <a
                  href="https://www.linkedin.com/company/masspension-com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Mass Pension on LinkedIn"
                  className="text-blue-700 dark:text-blue-300 underline font-semibold"
                >
                  LinkedIn
                </a>.
              </p>
              <p className="text-lg text-slate-700 dark:text-slate-200 mb-6 leading-relaxed">
                Planning a New York public pension? Use the{" "}
                <a
                  href="https://nypensioncalculator.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 dark:text-blue-300 underline font-semibold"
                >
                  NY Pension Calculator
                </a>.
              </p>
              <p className="text-[15px] text-slate-700 dark:text-slate-200 mb-8 leading-relaxed">
                Formulas checked against MSRB and MTRS published rules, December 2026.
              </p>
              <Link
                href="/methodology"
                className="flex items-center gap-2 text-blue-700 dark:text-blue-300 font-bold hover:gap-3 transition-all w-fit"
              >
                How the formulas are checked <ArrowRight size={20} />
              </Link>
            </div>
          </div>

          {/* Disclaimer Section */}
          <div className="mt-20 p-8 md:p-12 rounded-3xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center">
            <h4 className="text-slate-900 dark:text-slate-200 font-bold mb-4 uppercase tracking-widest text-xs">Official Disclosure</h4>
            <p className="text-slate-700 dark:text-slate-200 text-[15px] max-w-4xl mx-auto leading-relaxed">
              MassPension.com is a private, third-party research and educational platform. We are NOT affiliated with, endorsed by, or representing the Massachusetts State Retirement Board (MSRB), the Massachusetts Teachers' Retirement System (MTRS), PERAC, or any government agency. All calculators provide estimates based on current publicly available statutes and are for planning purposes only.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

