/**
 * AEO/BOFU guide for Massachusetts MTRS and MSERS service-credit buybacks.
 * Caps and interest follow current MTRS and MSRB published pages.
 */
export const BUYBACK_GUIDE_CALCULATOR_HREF =
  "/calculator?utm_source=blog&utm_medium=organic&utm_campaign=service_buyback"

export const BUYBACK_GUIDE_TEACHERS_HREF =
  "/teachers?utm_source=blog&utm_medium=organic&utm_campaign=service_buyback"

export const massachusettsPensionServiceCreditBuybackPost = {
  id: "massachusetts-pension-service-credit-buyback",
  title: "Massachusetts MTRS and State Pension Service Credit Buyback Guide",
  description:
    "How Massachusetts teachers and state employees buy back creditable service: prior public work, out-of-state teaching, military credit under M.G.L. c. 32 § 4(1)(h), refund repayments, interest, and why waiting costs more.",
  date: "December 25, 2026",
  readTime: "12 min read",
  author: "Greg O",
  authorTitle: "Retirement Specialist",
  category: "Pension Basics",
  tags: [
    "service credit buyback",
    "MTRS buyback",
    "MSERS buyback",
    "military buyback",
    "M.G.L. c. 32",
    "creditable service",
  ],
  image: "/images/blog/default-blog-image.svg",
  faqs: [
    {
      question: "What Massachusetts pension service can I buy back?",
      answer:
        "Common purchases include prior Massachusetts public service that was not covered, repayment of a refund from a Massachusetts contributory system, qualifying out-of-state public teaching for MTRS members, and military service. Veterans may purchase up to four years under M.G.L. c. 32, § 4(1)(h). Caps and eligibility differ by board.",
    },
    {
      question: "Why does buying back Massachusetts service earlier cost less?",
      answer:
        "The invoice is generally the contributions that should have been paid, or the amount withdrawn, plus interest to the payment date. MTRS and MSRB currently publish 7.0% actuarial interest and 3.5% buyback interest. Interest compounds, so a later invoice is higher. A missed military deadline can close the purchase entirely.",
    },
    {
      question: "How much out-of-state teaching can an MTRS member buy?",
      answer:
        "Public school teaching in another state can be purchased, up to a combined 10-year cap that also covers certain pre-1973 out-of-state nonpublic teaching and overseas dependents’ school teaching. At retirement you generally need matching Massachusetts membership service. Out-of-state years do not count toward the RetirementPlus 20-year teaching test.",
    },
    {
      question: "How do I start a buyback with MTRS or MSERS?",
      answer:
        "Ask the board that holds the account for the application, send the prior-service records, wait for the invoice, then pay in full or start an allowed installment plan before the retirement date. Most purchases require you to be a member in service when you apply. Refund repayments and Peace Corps purchases have exceptions.",
    },
    {
      question: "Where can I see what extra years do to the pension?",
      answer:
        "Use the MTRS calculator or the Groups 1–4 calculator. The tools show the percentage change. They do not quote your invoice. The optional $39 Complete Retirement Report is available after the free estimate.",
    },
  ],
  content: `
      <p><strong>Quick answer:</strong> A Massachusetts pension buyback turns eligible earlier work into creditable service. The usual price is what you would have contributed, or what you withdrew, plus interest to the day you pay. Waiting raises the invoice because interest compounds. Teachers apply to the MTRS. State employees apply to the MSRB. Other municipal members apply to the local board. The purchase has to be paid before the retirement date, or that date moves.</p>
      <p>Use the comparison table first, then see what the extra years do in the <a href="${BUYBACK_GUIDE_TEACHERS_HREF}">MTRS calculator</a> or the <a href="${BUYBACK_GUIDE_CALCULATOR_HREF}">Groups 1–4 calculator</a>. The invoice from the board is the price. Creditable-service rules sit in <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32/Section4" target="_blank" rel="noopener noreferrer">M.G.L. c. 32, § 4</a> and related § 3 provisions.</p>

      <h2 id="types">Eligible creditable-service types</h2>
      <table>
        <thead>
          <tr><th>Service type</th><th>MTRS teachers</th><th>MSERS / state employees</th></tr>
        </thead>
        <tbody>
          <tr><td>Prior Massachusetts public service, not in a contributory system</td><td>Generally up to 20 years. Consultant and “03” work cannot be purchased.</td><td>Prior non-membership city, town, county, or state service under § 3, plus certain § 4 Commonwealth service</td></tr>
          <tr><td>Refunded Massachusetts service</td><td>Repay what you withdrew, plus interest. No maximum. An MTRS or Boston teacher refund can restore membership service for the RetirementPlus 20-year test.</td><td>Repay the refund plus interest. A buyback does not restore the old membership date or contribution rate.</td></tr>
          <tr><td>Out-of-state public teaching</td><td>Up to 10 years, combined with certain other out-of-state teaching. Matching Massachusetts membership years are required at retirement.</td><td>Generally an MTRS purchase. State employees should not assume the same teaching cap.</td></tr>
          <tr><td>Military service</td><td>Chapter 32 veteran purchase, generally up to 4 years. Apply while active, no later than one year after reaching 10 years of creditable service, with a longer window for some Guard and Reserve members. First MTRS invoice: no interest if paid or placed on a plan by the first due date.</td><td>Veteran purchase up to 4 years under <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32/Section4" target="_blank" rel="noopener noreferrer">M.G.L. c. 32, § 4(1)(h)</a>. MSRB: no interest on this purchase. HERO Act timing: generally by one year after vesting.</td></tr>
          <tr><td>Military leave during membership</td><td>If you left covered Massachusetts service, returned within two years, and the district should have contributed, this can be credited without a member purchase.</td><td>Same leave-of-absence idea: return to public service within two years of discharge.</td></tr>
        </tbody>
      </table>
      <p>The teacher-only detail, including leaves and pre-1975 maternity leave, is in <a href="/blog/buying-back-mtrs-service">Buying back service as a Massachusetts teacher</a>. The older state overview is <a href="/blog/creditable-service-guide-for-ma-state-employees">Creditable service for state employees</a>.</p>

      <h2 id="interest">Cost, interest, and why buying earlier costs less</h2>
      <table>
        <thead>
          <tr><th>Rate now published</th><th>MTRS</th><th>MSRB</th></tr>
        </thead>
        <tbody>
          <tr><td>Actuarial interest</td><td>7.0% as of January 1, 2022, on many § 3 purchases, including refunds, prior public service, and out-of-state teaching</td><td>7.00% actuarial assumed rate</td></tr>
          <tr><td>Buyback interest</td><td>3.5% on listed purchases such as Peace Corps, some nonpublic teaching, and vocational work experience</td><td>3.50% on § 4 purchases and on some refund agreements made inside the one-year window</td></tr>
          <tr><td>One-year window after returning from a refund</td><td>Members who joined on or after April 2, 2012 have one year from re-entry to pay a refund buyback at 3.5%</td><td>Enter the agreement within one year of returning to keep the lower buyback rate on covered purchases</td></tr>
          <tr><td>Military veteran purchase</td><td>No interest on the first invoice if you meet the first due date</td><td>No interest</td></tr>
        </tbody>
      </table>
      <p>Both boards compound interest. An invoice you let expire is replaced with a higher one. The MTRS says the cost of a purchase increases monthly. Pay in full before retirement. A late payment delays the retirement date, and benefits are retroactive only to that date.</p>
      <p>A labeled illustration, not an invoice: if a purchase costs $18,000 and raises Option A by $2,400 a year, $18,000 ÷ $2,400 is 7.5 years of pension payments to recover the price, before taxes. If you are already at the 80% cap, extra years may not raise the percentage. The MTRS says a purchase does not raise an allowance that is already at the maximum.</p>

      <h2 id="steps">Step-by-step with MTRS or MSERS</h2>
      <ol>
        <li>List every stretch of work that might count: Massachusetts public jobs, refunds, out-of-state teaching, military service.</li>
        <li>Ask the board that will pay the pension which purchases are open. Teachers: MTRS, 617-679-6877 or MyTRS. State employees: MSRB buyback unit.</li>
        <li>File the application while you are a member in service, unless an exception applies. MTRS exceptions include a Massachusetts refund buyback and Peace Corps service.</li>
        <li>Wait for the invoice. Do not treat a verbal estimate as the bill.</li>
        <li>Pay in full, or start an allowed installment plan, by the due date. Interest continues on an unpaid balance.</li>
        <li>Finish payment before the retirement date. Then rerun the years in the calculator.</li>
      </ol>
      <p>RetirementPlus members should also ask whether the purchased years count toward the 30-year total, the 20-year teaching test, or only the total. Most purchases count toward 30, not 20. See the <a href="/blog/mtrs-retirementplus-180-day-transfer">RetirementPlus 180-day transfer guide</a>.</p>

      <h2 id="faq">Service-credit buyback FAQ</h2>
      <h3>What Massachusetts pension service can I buy back?</h3>
      <p>Prior uncovered Massachusetts public work, refund repayments, qualifying out-of-state teaching for MTRS members, and military credit, including the veteran purchase under M.G.L. c. 32, § 4(1)(h).</p>
      <h3>Why does buying earlier cost less?</h3>
      <p>Interest compounds until you pay. Current published rates are 7.0% actuarial and 3.5% buyback. A missed military deadline can close the purchase.</p>
      <h3>How do I start?</h3>
      <p>Apply to the MTRS or MSRB, wait for the invoice, and pay before retirement.</p>
      <h3>Where can I see the pension change?</h3>
      <p>Use the <a href="${BUYBACK_GUIDE_TEACHERS_HREF}">teacher calculator</a> or the <a href="${BUYBACK_GUIDE_CALCULATOR_HREF}">state calculator</a>. The $39 Complete Retirement Report is available after the estimate.</p>

      <h2 id="next-step">Get the invoice, then price the extra years</h2>
      <p>Ask the board for the written cost. Then put the current years and the purchased years into the <a href="${BUYBACK_GUIDE_CALCULATOR_HREF}">Massachusetts calculator</a> or the <a href="${BUYBACK_GUIDE_TEACHERS_HREF}">MTRS calculator</a>. If you want Options A, B, and C in a PDF, the Complete Retirement Report is $39 after the free estimate. Confirm eligibility, the cap, and the invoice with the board before you pay.</p>
      <p><em>Sources: <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32/Section4" target="_blank" rel="noopener noreferrer">M.G.L. c. 32, § 4</a>; <a href="https://mtrs.state.ma.us/service/creditable-service/" target="_blank" rel="noopener noreferrer">MTRS creditable service</a>; <a href="https://www.mass.gov/info-details/buyback-rate-msrb" target="_blank" rel="noopener noreferrer">MSRB buyback rates</a>; <a href="https://www.mass.gov/info-details/veterans-creditable-service-purchase-buyback-msrb" target="_blank" rel="noopener noreferrer">MSRB veteran purchase</a>; <a href="https://www.mass.gov/how-to/request-a-buyback-of-prior-public-service" target="_blank" rel="noopener noreferrer">PERAC refund buyback</a>. Rates and deadlines change. The board invoice is the price.</em></p>
    `,
  relatedPosts: [
    "buying-back-mtrs-service",
    "creditable-service-guide-for-ma-state-employees",
    "mtrs-retirementplus-180-day-transfer",
  ],
}
