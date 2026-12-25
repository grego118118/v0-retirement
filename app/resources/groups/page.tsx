import { Metadata } from "next"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BreadcrumbStructuredData, FAQStructuredData } from "@/components/seo/structured-data"
import { Breadcrumbs } from "@/components/seo/breadcrumbs"
import { ArrowRight, BookOpen, Calculator, Users, FileText } from "lucide-react"
import { OrganicCalculatorConversion } from "@/components/seo/organic-calculator-cta"

export const metadata: Metadata = {
  title: "Massachusetts Pension Groups (1–4) Explained",
  description: "Understand Massachusetts retirement groups, minimum ages, and benefit multipliers for Groups 1–4 with clear tables and examples.",
}

const faqs = [
  { question: "What is Group 1?", answer: "Most state and municipal employees, including clerical and professional staff. Teachers are Group 1 in the teachers' system. Minimum retirement age depends on when you were hired." },
  { question: "What is Group 2?", answer: "Certain jobs whose duties include care or custody, such as probation officers and court officers. Minimum retirement age is generally 55." },
  { question: "What is Group 3?", answer: "Massachusetts State Police only. Not municipal police. Separate retirement rules require individual eligibility review and generally 20 full years of qualifying State Police service for ordinary voluntary retirement before age 55." },
  { question: "What is Group 4?", answer: "Police officers, firefighters, and corrections officers, both state and municipal. Massachusetts State Police are Group 3, not Group 4. Minimum retirement age is generally 50." },
]

export default function GroupsPage() {
  const breadcrumbs = [
    { name: "Resources", url: "https://www.masspension.com/resources" },
    { name: "Groups 1–4", url: "https://www.masspension.com/resources/groups" },
  ]

  return (
    <div className="container py-10 pb-24">
      <BreadcrumbStructuredData items={breadcrumbs} />
      <FAQStructuredData faqs={faqs} />

      {/* Visual Breadcrumbs */}
      <Breadcrumbs
        items={[
          { label: "Resources", href: "/resources" },
          { label: "Retirement Groups 1-4" }
        ]}
        className="mb-4"
      />

      <h1 className="text-3xl font-bold mb-4">Massachusetts Pension Groups (1–4) Explained</h1>
      <p className="text-muted-foreground mb-6">Minimum retirement ages and multipliers vary by group. The ordinary 80% cap for Groups 1, 2 and 4 applies before Option B/C reductions. Group 3 has a separate 75% base cap.</p>

      <OrganicCalculatorConversion
        campaign="groups_1_4"
        audience="both"
        message="Know your group? Calculate your exact Option A/B/C pension with that group's factors."
        className="mb-8"
      />

      <div className="grid gap-6 md:grid-cols-2">
      {/* Answer box for AEO */}
      <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded">
        <strong>Answer:</strong> Group eligibility and multipliers differ: Group 1 (age 60, 2.0–2.5%), Group 2 (age 55, 2.0–2.5%), Group 3 (State Police, separate rules), Group 4 (age 50, 2.0–2.5%).
      </div>
        <Card>
          <CardHeader><CardTitle>Group 1</CardTitle></CardHeader>
          <CardContent>
            <p>Most state and municipal employees. Teachers belong to the teachers&apos; system. Minimum age is 60 if you were hired on or after April 2, 2012.</p>
            <ul className="list-disc pl-5">
              <li>Multiplier: 2.0% at 60 to 2.5% at 65</li>
              <li>80% cap applies</li>
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Group 2</CardTitle></CardHeader>
          <CardContent>
            <p>Probation officers, court officers, and similar care or custody jobs. Minimum age is generally 55.</p>
            <ul className="list-disc pl-5">
              <li>Multiplier: 2.0% at 55 to 2.5% at 60</li>
              <li>80% cap applies</li>
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Group 3</CardTitle></CardHeader>
          <CardContent>
            <p>Massachusetts State Police only. Not city or town police. Separate rules apply to qualifying State Police officers.</p>
            <ul className="list-disc pl-5">
              <li>Base percentage after 20 qualifying years: 60% before April 2, 2012; 50% on or after.</li>
              <li>75% base cap; final 12 months of regular compensation.</li>
              <li><Link className="underline" href="/calculator/group-3">Dedicated Group 3 Option A estimator</Link></li>
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Group 4</CardTitle></CardHeader>
          <CardContent>
            <p>Police officers, firefighters, and corrections officers, state and municipal. State Police are Group 3. Minimum age is generally 50.</p>
            <ul className="list-disc pl-5">
              <li>Multiplier: 2.0% at 50 to 2.5% at 55</li>
              <li>80% cap applies</li>
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Related Blog Posts */}
      <div className="mt-10">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <BookOpen className="h-5 w-5" />
          Related Guides
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Link href="/blog/massachusetts-retirement-groups-1-4-complete-guide" className="group" title="Complete Guide to Massachusetts Retirement Groups">
            <Card className="h-full hover:shadow-md transition-shadow hover:border-blue-300">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center gap-2 group-hover:text-blue-600">
                  <Users className="h-4 w-4" />
                  Complete Guide to Retirement Groups 1-4
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground mb-2">In-depth explanation of each group's eligibility, multipliers, and retirement age requirements</p>
                <span className="text-xs text-blue-600 flex items-center gap-1">Read More <ArrowRight className="h-3 w-3" /></span>
              </CardContent>
            </Card>
          </Link>
          <Link href="/blog/maximizing-your-state-pension-benefits" className="group" title="Strategies to Maximize Your Pension Benefits">
            <Card className="h-full hover:shadow-md transition-shadow hover:border-blue-300">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center gap-2 group-hover:text-blue-600">
                  <FileText className="h-4 w-4" />
                  Maximize Your Pension Benefits
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground mb-2">Proven strategies to increase your retirement income regardless of your group</p>
                <span className="text-xs text-blue-600 flex items-center gap-1">Read More <ArrowRight className="h-3 w-3" /></span>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>

      <div className="mt-8 space-x-2">
        <Link href="/resources/cola" className="underline" title="Massachusetts COLA Explained">COLA Rules</Link>
        <span>•</span>
        <Link href="/resources/options" className="underline" title="Massachusetts Pension Options A, B, C">Options A/B/C</Link>
        <span>•</span>
        <Link href="/calculator?utm_source=organic&utm_medium=internal_cta&utm_campaign=groups_1_4" className="underline" title="Massachusetts State Retirement Calculator (Groups 1–4)">
          <span className="inline-flex items-center gap-1"><Calculator className="h-3 w-3" /> Massachusetts State Retirement Calculator (Groups 1–4)</span>
        </Link>
      </div>
    </div>
  )
}

