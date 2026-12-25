/**
 * AEO/BOFU guide for RetirementPlus eligibility and the 180-day transfer window.
 * Figures match MTRS RetirementPlus rules and lib/mtrs-calculations.ts.
 */
export const RPLUS_TRANSFER_TEACHERS_HREF =
  "/teachers?utm_source=blog&utm_medium=organic&utm_campaign=rplus_180_day"

export const mtrsRetirementPlus180DayTransferPost = {
  id: "mtrs-retirementplus-180-day-transfer",
  title: "MTRS RetirementPlus and the 180-Day Paraprofessional Transfer Window",
  description:
    "RetirementPlus eligibility, the 30-year and 20-year tests, the 180-day opt-out for pre-July 1, 2022 transfers, mandatory enrollment after that date, and the 11% contribution tradeoff.",
  date: "December 25, 2026",
  readTime: "11 min read",
  author: "Greg O",
  authorTitle: "Retirement Specialist",
  category: "Teacher Retirement",
  tags: [
    "RetirementPlus",
    "180-day opt-out",
    "paraprofessional transfer",
    "MTRS",
    "11% contribution",
    "M.G.L. c. 32",
  ],
  image: "/images/blog/default-blog-image.svg",
  faqs: [
    {
      question: "Who qualifies for MTRS RetirementPlus?",
      answer:
        "You must be participating, retire with at least 30 years of creditable service, have at least 20 of those years as membership service with the MTRS or the Boston Retirement System as a teacher, and have contributed at 11% for at least five years or made the accelerated payments the MTRS uses. The add-on is 2% for each full year past 24 in Tier 1 or past 23 in Tier 2. The combined percentage still stops at 80%.",
    },
    {
      question: "What is the 180-day RetirementPlus window for a paraprofessional or municipal transfer?",
      answer:
        "If you transfer into the MTRS on or after July 1, 2022 and your prior Massachusetts public service began before July 1, 2022, the MTRS enrolls you in RetirementPlus unless you opt out within 180 days of the transfer. If that prior service began on or after July 1, 2022, participation is mandatory, the same as for a new teacher.",
    },
    {
      question: "What happens if I miss the 180-day RetirementPlus deadline?",
      answer:
        "For a transfer on or after July 1, 2022 with pre-July 1, 2022 prior service, missing the opt-out window leaves you in RetirementPlus at the flat 11% rate. For an older transfer before July 1, 2022, the original rule was 180 days to elect in. The 2023 special election for unanswered earlier transfers is closed.",
    },
    {
      question: "How much more does the 11% RetirementPlus rate cost than 9+2?",
      answer:
        "The MTRS example is $600 a year when salary is at least $30,000. A flat 11% is not the same as 9% of all pay plus 2% of pay over $30,000. Check the pay stub. A 9+2 or RET2 code is not RetirementPlus.",
    },
    {
      question: "Where can I estimate a RetirementPlus pension?",
      answer:
        "Use the free MTRS calculator at masspension.com/teachers. Confirm participation and the official allowance with the MTRS. An optional $39 Complete Retirement Report PDF is available after the estimate.",
    },
  ],
  content: `
      <p><strong>Quick answer:</strong> RetirementPlus can raise an MTRS pension if you participate and retire with at least <strong>30 years of creditable service</strong>, including at least <strong>20 years of membership service</strong> with the MTRS or the Boston Retirement System as a teacher. The add-on is 2% for each full year past 24 (Tier 1) or past 23 (Tier 2), and the total still stops at 80%. A paraprofessional or other municipal transfer into the MTRS on or after July 1, 2022 is enrolled automatically. If the prior Massachusetts service began before July 1, 2022, you have <strong>180 days to opt out</strong>. If that prior service began on or after July 1, 2022, participation is mandatory.</p>
      <p>Look up your transfer dates in the table below, then run the years and average in the <a href="${RPLUS_TRANSFER_TEACHERS_HREF}">free MTRS calculator</a>. The MTRS still decides participation and the official allowance. The enhanced-benefit rules sit in the RetirementPlus statute layered on <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32/Section5" target="_blank" rel="noopener noreferrer">M.G.L. c. 32, § 5</a>.</p>

      <h2 id="eligibility">RetirementPlus eligibility, in one table</h2>
      <table>
        <thead>
          <tr><th>Test</th><th>What the MTRS requires</th></tr>
        </thead>
        <tbody>
          <tr><td>Participation</td><td>You are in RetirementPlus. New MTRS members on or after July 1, 2001 generally had no election.</td></tr>
          <tr><td>30-year total</td><td>At least 30 years of creditable service at retirement. Purchased years can count here.</td></tr>
          <tr><td>20-year teaching membership</td><td>At least 20 years of membership service with the MTRS, or with the Boston Retirement System as a teacher.</td></tr>
          <tr><td>Contribution test</td><td>11% for at least five years, or the accelerated payments the MTRS calculates.</td></tr>
          <tr><td>Add-on</td><td>2% per full year past 24 (Tier 1) or past 23 (Tier 2). 12% or 14% at 30 years. Cap remains 80%.</td></tr>
        </tbody>
      </table>
      <p>Most purchased service counts toward the 30, not the 20. The MTRS counts two purchases toward the 20: a refund repaid to the MTRS or Boston as a teacher, and the mandatory six-month waiting period after temporary or part-time start. The <a href="/blog/massachusetts-pension-service-credit-buyback">service-credit buyback guide</a> covers the purchase types. The year-by-year factors are in the <a href="/blog/mtrs-retirement-chart">MTRS retirement chart</a>.</p>

      <h2 id="180-day">The 180-day transfer decision</h2>
      <p>Paraprofessionals, aides, and other municipal or state employees often start in a city, town, or MSERS account, then transfer into the MTRS when they become teachers. The MTRS table is the rule, not a coworker’s memory of a form.</p>
      <table>
        <thead>
          <tr><th>Your situation</th><th>RetirementPlus result</th></tr>
        </thead>
        <tbody>
          <tr><td>New MTRS member on or after July 1, 2001, first Massachusetts membership through MTRS</td><td>Mandatory. No election form.</td></tr>
          <tr><td>MTRS member before July 1, 2001</td><td>Had until June 30, 2001 to elect in. Most of those elections are closed.</td></tr>
          <tr><td>Transfer into MTRS before July 1, 2022</td><td>Generally 180 days from the transfer to elect in. The January 1–June 30, 2023 special election for unanswered earlier transfers is closed.</td></tr>
          <tr><td>Transfer on or after July 1, 2022, prior Massachusetts service began before July 1, 2022</td><td>Automatic enrollment, with <strong>180 days to opt out</strong>. If you stay in and later miss the 30/20 tests, the MTRS refunds the extra RetirementPlus contributions plus regular interest.</td></tr>
          <tr><td>Transfer on or after July 1, 2022, prior Massachusetts service began on or after July 1, 2022</td><td>Mandatory, like a new teacher. No refund of the 11% rate if you later miss the enhanced benefit.</td></tr>
        </tbody>
      </table>
      <p>The MTRS also says an inactive member who is offered a RetirementPlus election still has to answer. Keep the mailing address current in MyTRS. The official table is on the <a href="https://mtrs.state.ma.us/service/retirementplus/" target="_blank" rel="noopener noreferrer">MTRS RetirementPlus page</a>.</p>

      <h2 id="contribution">11% versus the standard tier rate</h2>
      <table>
        <thead>
          <tr><th></th><th>RetirementPlus</th><th>Standard post-1996 rate (typical)</th></tr>
        </thead>
        <tbody>
          <tr><td>Contribution</td><td>Flat 11% of regular compensation</td><td>9% of all pay, plus 2% of pay over $30,000 (“9+2”)</td></tr>
          <tr><td>MTRS illustration at $30,000+</td><td colspan="2">About $600 a year more for the flat 11% rate</td></tr>
          <tr><td>Pay-stub clue</td><td>Withholding ÷ gross ≈ 0.11</td><td>Codes such as 9+2, RET2, ADDL2%, or PLUS2</td></tr>
          <tr><td>After 30 years, Tier 2</td><td>Rate drops from 11% to 8%</td><td>Rate drops by 3 percentage points</td></tr>
        </tbody>
      </table>
      <p>The extra 2% on pay over $30,000 is not RetirementPlus. Divide the retirement withholding by gross pay before you plan on the add-on. If you elected in and payroll withheld less than 11%, the MTRS requires the shortage to be paid back to the membership date.</p>

      <h2 id="worked">Worked add-on examples, labeled as examples</h2>
      <p>These are not real teachers. Option A, before a veteran’s benefit.</p>
      <table>
        <thead>
          <tr><th>Facts</th><th>Regular %</th><th>RetirementPlus</th><th>Used %</th><th>Annual Option A</th></tr>
        </thead>
        <tbody>
          <tr><td>Tier 1, age 60, 30 years, $85,000</td><td>2.0% × 30 = 60%</td><td>12%</td><td>72%</td><td>$61,200</td></tr>
          <tr><td>Tier 1, age 60, 32 years, $85,000</td><td>2.0% × 32 = 64%</td><td>16%</td><td>80% cap</td><td>$68,000</td></tr>
          <tr><td>Tier 2, age 60, 30 years, $63,000</td><td>1.625% × 30 = 48.75%</td><td>14%</td><td>62.75%</td><td>$39,532.50</td></tr>
        </tbody>
      </table>
      <p>If you want Options A, B, and C for your own transfer years, run the <a href="${RPLUS_TRANSFER_TEACHERS_HREF}">teacher calculator</a>. The optional <a href="${RPLUS_TRANSFER_TEACHERS_HREF}">$39 Complete Retirement Report</a> is the PDF for an MTRS appointment. The broader participation rules are in <a href="/blog/retirementplus-explained-massachusetts-teachers">RetirementPlus explained</a>.</p>

      <h2 id="faq">RetirementPlus 180-day FAQ</h2>
      <h3>Who qualifies for MTRS RetirementPlus?</h3>
      <p>Participation, 30 years of creditable service, 20 years of MTRS or Boston teaching membership service, and the 11% contribution test. Then 2% per full year past 24 or 23, still capped at 80%.</p>
      <h3>What is the 180-day window for a paraprofessional transfer?</h3>
      <p>A transfer on or after July 1, 2022 with prior Massachusetts service that began before that date is enrolled unless you opt out within 180 days. Later-starting prior service is mandatory.</p>
      <h3>How much more is the 11% rate?</h3>
      <p>The MTRS illustration is $600 a year versus 9+2 when salary is at least $30,000.</p>
      <h3>Where can I estimate the pension?</h3>
      <p>Use the <a href="${RPLUS_TRANSFER_TEACHERS_HREF}">free MTRS calculator</a>. The official figure is the one the MTRS calculates.</p>

      <h2 id="next-step">Decide the window, then check the dollars</h2>
      <p>Confirm the transfer date, the start date of the prior Massachusetts service, and the pay-stub rate with the MTRS at 617-679-6877 or in MyTRS. Then estimate the allowance in the <a href="${RPLUS_TRANSFER_TEACHERS_HREF}">MTRS teacher calculator</a>. If you want a board-ready PDF, the Complete Retirement Report is $39 after the free estimate.</p>
      <p><em>Sources: <a href="https://mtrs.state.ma.us/service/retirementplus/" target="_blank" rel="noopener noreferrer">MTRS RetirementPlus</a>; <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32/Section5" target="_blank" rel="noopener noreferrer">M.G.L. c. 32, § 5</a>; <a href="https://mtrs.state.ma.us/members/membership-tier-chart/" target="_blank" rel="noopener noreferrer">MTRS membership tier chart</a>; <a href="https://mtrs.state.ma.us/wp-content/uploads/2025/08/YrMTRSBenefitsBooklet_04012026_WEB.pdf" target="_blank" rel="noopener noreferrer">MTRS benefits booklet, April 1, 2026</a>. If a figure here and a figure from the MTRS disagree, use theirs.</em></p>
    `,
  relatedPosts: [
    "retirementplus-explained-massachusetts-teachers",
    "mtrs-retirement-chart",
    "massachusetts-pension-service-credit-buyback",
  ],
}
