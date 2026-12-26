import Link from "next/link"

const site = "https://www.masspension.com"
type Question = { question: string; answer: string }
type Page = "home" | "calculator" | "teachers"

export const homeAnswers = [
  {
    question: "Which Massachusetts pension calculator should I use?",
    answer: "Use the state and municipal calculator for Groups 1, 2 and 4. The separate Group 3 estimator covers qualifying Massachusetts State Police Option A retirements before age 55. Members of the Massachusetts Teachers’ Retirement System (MTRS) should use the teacher calculator.",
  },
  {
    question: "Can I get a pension estimate without signing in?",
    answer: "Yes. You can estimate your monthly pension for free without an account. The optional $39 Complete Retirement Report is a separate one-time purchase.",
  },
]

export const stateAnswer = {
  question: "How much could one more year add to my Massachusetts pension?",
  answer: "With a $95,000 salary average, a Group 1 member who joined before April 2, 2012 could receive $427.50 more per month under Option A by retiring at 65 with 30 years of service instead of 64 with 29 years. Both the age factor and service credit increase.",
}

export const teacherAnswer = {
  question: "How much can RetirementPlus add to an MTRS pension?",
  answer: "For a Tier 1 teacher retiring at 60 with 32 years of creditable service, the regular formula gives 64% of the salary average. A qualifying RetirementPlus participant gets 16 additional percentage points, reaching the 80% cap.",
}

// Server-render a single graph per route. Share the exact answers with the visible copy.
export function LandingSchema({ page, title, description, questions }: {
  page: Page
  title: string
  description: string
  questions: readonly Question[]
}) {
  const url = page === "home" ? site + "/" : site + "/" + page
  const publisher = { "@id": site + "/#organization" }
  const graph = [
    { "@type": "Organization", ...publisher, name: "Mass Pension", url: site + "/" },
    page === "home"
      ? { "@type": "WebSite", "@id": site + "/#website", url, name: "Mass Pension", description, publisher }
      : {
          "@type": "WebApplication", "@id": url + "#app", url, name: title, description,
          applicationCategory: "FinanceApplication", operatingSystem: "Web", publisher,
          isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        },
    {
      "@type": "FAQPage", "@id": url + "#faq", url, name: title,
      mainEntity: questions.map(({ question, answer }) => ({
        "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ]
  const data = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c")
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: data }} />
}

const link = "font-semibold text-mrs-blue-600 underline underline-offset-4 hover:text-sky-900 dark:text-sky-300"
const heading = "font-heading text-xl font-bold leading-snug text-mrs-navy-900 dark:text-white sm:text-2xl"

export function PlanAnswers() {
  return (
    <section id="faq" aria-label="Choosing a pension calculator" className="bg-slate-50 px-5 py-12 dark:bg-slate-900">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
        {homeAnswers.map(({ question, answer }, i) => (
          <div key={question}>
            <h2 className={heading}>{question}</h2>
            <p className="mt-3 leading-7 text-slate-700 dark:text-slate-200">{answer}</p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3">
              {i === 0 ? <>
                <Link className={link} href="/calculator">Groups 1, 2 and 4</Link>
                <Link className={link} href="/calculator/group-3">Group 3</Link>
                <Link className={link} href="/teachers">MTRS</Link>
              </> : <Link className={link} href="/resources/options">Compare Options A, B and C</Link>}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export function PensionComparison({ teachers = false }: { teachers?: boolean }) {
  const { question, answer } = teachers ? teacherAnswer : stateAnswer
  const rows = teachers
    ? [["Regular formula", "64%", "$4,533.33"], ["With RetirementPlus", "80%", "$5,666.67"]]
    : [["Age 64 · 29 years", "69.6%", "$5,510.00"], ["Age 65 · 30 years", "75%", "$5,937.50"]]
  return (
    <section id="faq" aria-labelledby="comparison-title" className="my-10 scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-4 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 sm:p-8">
      <h2 id="comparison-title" className={heading}>{question}</h2>
      <p className="mt-3 max-w-3xl leading-7">{answer}</p>
      <table className="my-5 w-full text-right text-sm tabular-nums sm:text-base">
        <caption className="pb-3 text-left text-sm font-semibold">
          {teachers
            ? "Tier 1 · $85,000 salary average · Option A"
            : "Group 1 · Membership before April 2, 2012 · $95,000 salary average · Option A"}
        </caption>
        <thead className="bg-slate-100 dark:bg-slate-900">
          <tr>
            <th scope="col" className="p-2 text-left">{teachers ? "Benefit" : "Age and service"}</th>
            <th scope="col" className="p-2">Percent</th>
            <th scope="col" className="p-2">Monthly</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, percent, monthly]) => (
            <tr key={label} className="border-b border-slate-200 dark:border-slate-600">
              <th scope="row" className="px-2 py-3 text-left font-medium">{label}</th>
              <td className="p-2">{percent}</td>
              <td className="p-2 font-bold text-mrs-navy-900 dark:text-white">{monthly}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {teachers && (
        <p className="mb-4 max-w-3xl leading-7">
          <strong>What changes in Tier 2?</strong> At age 60 with 30 years of service, the regular formula gives 48.75%.
          Eligible RetirementPlus members add 14 percentage points. On a $63,000 five-year average, that works out to
          $39,532.50 a year under Option A.
        </p>
      )}
      <p className="max-w-3xl text-sm leading-6">
        Examples before taxes and deductions, excluding veteran supplements.{" "}
        {teachers ? <>
          The enhanced benefit requires participation, at least 30 years of creditable service, at least 20 years of qualifying teaching membership service and the required contributions. Check the{" "}
          <a className={link} href="https://mtrs.state.ma.us/service/retirementplus/">MTRS RetirementPlus rules</a> and{" "}
          <a className={link} href="https://mtrs.state.ma.us/members/retirement-percentage-charts/">percentage charts</a>.
        </> : <>
          Multiply average regular compensation by years of service and the age factor, then divide by 12 for the monthly amount. Here the factor rises from 2.4% to 2.5%. See the{" "}
          <a className={link} href="https://www.mass.gov/doc/pension-estimate-calculation-chart/download">MSRB Group 1 chart (PDF)</a>.
        </>}
      </p>
      <a className={link + " mt-4 inline-block py-2"} href={teachers ? "#teacher-estimate" : "#state-estimate"}>
        {teachers ? "Estimate my teacher pension" : "Try my retirement age"} ↑
      </a>
    </section>
  )
}
