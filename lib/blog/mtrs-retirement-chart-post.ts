/**
 * SEO guide targeting "mtrs retirement chart". Figures match
 * lib/mtrs-calculations.ts and the April 1, 2026 MTRS benefits booklet.
 */
export const MTRS_CHART_BLOG_HREF =
  "/teachers?utm_source=blog&utm_medium=organic&utm_campaign=mtrs_chart"

export const mtrsRetirementChartPost = {
  id: "mtrs-retirement-chart",
  title: "MTRS Retirement Chart: Tier 1, Tier 2, and RetirementPlus Age Factors",
  description:
    "MTRS retirement chart for Massachusetts teachers: Tier 1 and Tier 2 age factors, RetirementPlus, the 80% cap, and worked Option A examples you can check.",
  date: "December 19, 2026",
  readTime: "12 min read",
  author: "Greg O",
  authorTitle: "Retirement Specialist",
  category: "Teacher Retirement",
  tags: [
    "MTRS retirement chart",
    "Massachusetts teacher retirement",
    "age factor",
    "Tier 1",
    "Tier 2",
    "RetirementPlus",
    "MTRS",
  ],
  image: "/images/blog/default-blog-image.svg",
  faqs: [
    {
      question: "What is the MTRS retirement chart?",
      answer:
        "The MTRS retirement chart is the age-factor table that sets the percentage of salary average you earn for each year of creditable service. Multiply the factor for your age on your last birthday by your years of service. Tier 1 (membership before April 2, 2012) uses one table that reaches 2.5% at age 65. Tier 2 (membership on or after April 2, 2012) uses two tables that reach 2.5% at age 67: one for fewer than 30 years, and one for 30 or more years.",
    },
    {
      question: "What is the MTRS age factor at age 60?",
      answer:
        "At age 60, the Tier 1 factor is 2.0%. The Tier 2 factor is 1.45% with fewer than 30 years of creditable service, or 1.625% with 30 or more years. Those Tier 2 figures are the anchors the MTRS publishes on the membership tier chart and in the April 1, 2026 benefits booklet.",
    },
    {
      question: "How does RetirementPlus change the MTRS chart?",
      answer:
        "RetirementPlus does not replace the age-factor chart. If you qualify and retire with at least 30 years of creditable service, add 2% for each full year past 24 (Tier 1) or past 23 (Tier 2). At 30 years that add-on is 12% for Tier 1 and 14% for Tier 2. The combined percentage still stops at 80% of the salary average.",
    },
    {
      question: "What is the maximum Massachusetts teacher pension?",
      answer:
        "The superannuation percentage cannot exceed 80% of the salary average. Tier 1 uses a 3-year average. Tier 2 uses a 5-year average. A qualifying veteran’s benefit of $15 per year of creditable service, up to $300 a year, is added on top of that maximum.",
    },
    {
      question: "Where can I calculate my own MTRS pension from this chart?",
      answer:
        "Use the free teacher calculator at masspension.com/teachers. It applies the same Tier 1 and Tier 2 age factors, RetirementPlus thresholds, and 80% cap. The official allowance is still the one the MTRS calculates at retirement. An optional $39 Complete Retirement Report PDF is available after you run the calculator.",
    },
  ],
  content: `
      <p><strong>Quick answer:</strong> The MTRS retirement chart is the age-factor table behind a Massachusetts teacher’s pension. Your Option A allowance is <strong>salary average × years of creditable service × the age factor</strong> for your age on your last birthday. Tier 1 (membership before April 2, 2012) uses a 3-year average and one factor table that reaches 2.5% at 65. Tier 2 (membership on or after April 2, 2012) uses a 5-year average and two factor tables that reach 2.5% at 67. RetirementPlus, if you qualify, adds 2% for each full year past 24 (Tier 1) or past 23 (Tier 2). The percentage stops at 80%.</p>
      <p>Look up your row below, then run the same age, years, and average in the <a href="${MTRS_CHART_BLOG_HREF}">free MTRS calculator</a>. These tables match the factors in the MTRS benefits booklet dated April 1, 2026, and the calculation constants this site uses. The MTRS still calculates the official allowance.</p>

      <h2 id="which-chart">Which MTRS retirement chart applies to you</h2>
      <p>Your effective membership date in a Massachusetts public retirement system picks the tier. Before April 2, 2012 is Tier 1. On or after that date is Tier 2. The <a href="https://mtrs.state.ma.us/members/membership-tier-chart/" target="_blank" rel="noopener noreferrer">MTRS membership tier chart</a> is the short official comparison. The age factors themselves come from <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32/Section5" target="_blank" rel="noopener noreferrer">M.G.L. c. 32, § 5</a>.</p>
      <table>
        <thead>
          <tr><th>Age on last birthday</th><th>Tier 1 (before April 2, 2012)</th><th>Tier 2, fewer than 30 years</th><th>Tier 2, 30 or more years</th></tr>
        </thead>
        <tbody>
          <tr><td>55</td><td>1.5%</td><td>Not used</td><td>Not used</td></tr>
          <tr><td>60</td><td>2.0%</td><td>1.45%</td><td>1.625%</td></tr>
          <tr><td>62</td><td>2.2%</td><td>1.75%</td><td>1.875%</td></tr>
          <tr><td>65</td><td>2.5%</td><td>2.20%</td><td>2.250%</td></tr>
          <tr><td>67 and older</td><td>2.5%</td><td>2.50%</td><td>2.500%</td></tr>
        </tbody>
      </table>
      <p>Read down the column for your tier. A Tier 2 member does not borrow the Tier 1 2.0% row at age 60. The full year-by-year tables follow.</p>
      <ul>
        <li><strong>Tier 1 eligibility:</strong> 20 or more years of creditable service at any age, or age 55 with 10 or more years. A membership date before January 1, 1978 can retire at 55 with no minimum years.</li>
        <li><strong>Tier 2 eligibility:</strong> age 60 with 10 or more years. The “20 years at any age” rule is not yours.</li>
        <li><strong>Salary average:</strong> Tier 1 uses the higher of your three highest consecutive years or your last three years. Tier 2 uses five years on the same “highest consecutive or last years, whichever is greater” rule.</li>
      </ul>
      <p>The MTRS uses your age on your last birthday. They do not round your age up. Full years and full months count in the percentage. Leftover days drop. In the booklet example, 32 years, 6 months, and 10 days is counted as 32.6 years.</p>

      <h2 id="tier-1-chart">Tier 1 MTRS age-factor chart</h2>
      <p>Tier 1 has one Option A age-factor table. Superannuation can start before 55 if you have 20 years; the factor for those younger ages is in the booklet. The rows teachers look up most often start at 55.</p>
      <table>
        <thead>
          <tr><th>Age on last birthday</th><th>Age factor</th><th>Percent per year of service</th></tr>
        </thead>
        <tbody>
          <tr><td>55</td><td>0.015</td><td>1.5%</td></tr>
          <tr><td>56</td><td>0.016</td><td>1.6%</td></tr>
          <tr><td>57</td><td>0.017</td><td>1.7%</td></tr>
          <tr><td>58</td><td>0.018</td><td>1.8%</td></tr>
          <tr><td>59</td><td>0.019</td><td>1.9%</td></tr>
          <tr><td>60</td><td>0.020</td><td>2.0%</td></tr>
          <tr><td>61</td><td>0.021</td><td>2.1%</td></tr>
          <tr><td>62</td><td>0.022</td><td>2.2%</td></tr>
          <tr><td>63</td><td>0.023</td><td>2.3%</td></tr>
          <tr><td>64</td><td>0.024</td><td>2.4%</td></tr>
          <tr><td>65 and older</td><td>0.025</td><td>2.5%</td></tr>
        </tbody>
      </table>
      <p>From 55 to 65 the factor rises by 0.1 percentage point each year. After 65 it stays at 2.5%.</p>

      <h2 id="tier-2-chart">Tier 2 MTRS age-factor chart</h2>
      <p>Tier 2 cannot use a factor before 60. There are two tables. With fewer than 30 years, the factor is 1.45% at 60 and rises 0.15 percentage point a year. With 30 or more years, it is 1.625% at 60 and rises 0.125 percentage point a year. Both tables reach 2.5% at 67. Tier 2 does <em>not</em> switch to the older Tier 1 table at 30 years.</p>
      <table>
        <thead>
          <tr><th>Age on last birthday</th><th>Fewer than 30 years</th><th>30 or more years</th></tr>
        </thead>
        <tbody>
          <tr><td>60</td><td>1.45%</td><td>1.625%</td></tr>
          <tr><td>61</td><td>1.60%</td><td>1.750%</td></tr>
          <tr><td>62</td><td>1.75%</td><td>1.875%</td></tr>
          <tr><td>63</td><td>1.90%</td><td>2.000%</td></tr>
          <tr><td>64</td><td>2.05%</td><td>2.125%</td></tr>
          <tr><td>65</td><td>2.20%</td><td>2.250%</td></tr>
          <tr><td>66</td><td>2.35%</td><td>2.375%</td></tr>
          <tr><td>67 and older</td><td>2.50%</td><td>2.500%</td></tr>
        </tbody>
      </table>
      <p>The MTRS Tier 2 retirement-percentage chart is the same math in percentage form. Age 60 with 10 years and fewer than 30 years of service is 14.50%. Age 60 with 30 years is 48.75% before RetirementPlus, because 1.625% × 30 = 48.75%.</p>

      <h2 id="how-to-read">How to read a row and turn it into dollars</h2>
      <ol>
        <li>Confirm Tier 1 or Tier 2 from the membership date.</li>
        <li>Take the age factor for your last birthday, on the correct table. For Tier 2, pick the under-30 or 30-plus column from your years of service.</li>
        <li>Multiply by years and full months of creditable service.</li>
        <li>If you qualify for RetirementPlus, add that percentage on full years only.</li>
        <li>If the sum is over 80%, use 80%.</li>
        <li>Multiply by the salary average. That is the Option A annual allowance, before a veteran’s benefit.</li>
      </ol>
      <p>Only regular compensation goes into the average. For each year used, pensionable earnings generally cannot rise by more than 10% over the average of the prior two years, unless an exception applies. The MTRS applies that rule at retirement.</p>

      <h2 id="retirementplus">RetirementPlus on top of the chart</h2>
      <p>RetirementPlus is an add-on, not a different age-factor table. You need all of these: you participate, you retire with at least 30 years of creditable service, at least 20 of those years are membership service with the MTRS or the Boston Retirement System as a teacher, and you contributed at 11% for at least five years or made the accelerated payments the MTRS uses. The <a href="/blog/retirementplus-explained-massachusetts-teachers">RetirementPlus guide</a> covers who is in. Transfers, including the 180-day window for many paraprofessional and municipal moves into the MTRS, are in the <a href="/blog/mtrs-retirementplus-180-day-transfer">RetirementPlus 180-day transfer guide</a>.</p>
      <p>Only full years count. 32.9 years uses 32 for the add-on.</p>
      <table>
        <thead>
          <tr><th>Full years</th><th>Tier 1 add-on (past 24)</th><th>Tier 2 add-on (past 23)</th></tr>
        </thead>
        <tbody>
          <tr><td>30</td><td>12%</td><td>14%</td></tr>
          <tr><td>31</td><td>14%</td><td>16%</td></tr>
          <tr><td>32</td><td>16%</td><td>18%</td></tr>
          <tr><td>33</td><td>18%</td><td>20%</td></tr>
          <tr><td>34</td><td>20%</td><td>22%</td></tr>
          <tr><td>35</td><td>22%</td><td>24%</td></tr>
        </tbody>
      </table>
      <p>The add-on is 2% per full year past the threshold, and it continues past 35. The <a href="/blog/mtrs-80-percent-pension-cap">80% cap</a> still applies to the total.</p>

      <h2 id="worked-examples">Worked dollar examples, labeled as examples</h2>
      <p>These are not real teachers. The salaries are round so the arithmetic is easy to check. All figures are Option A, before a veteran’s benefit.</p>

      <h3 id="example-tier-1-regular">Tier 1, regular formula, no RetirementPlus</h3>
      <p>Age 62, 25 years, $80,000 three-year average. The Tier 1 factor at 62 is 2.2%.</p>
      <p>2.2% × 25 = 55%. $80,000 × 55% = <strong>$44,000 a year</strong>.</p>

      <h3 id="example-tier-1-rplus">Tier 1, RetirementPlus, at the 80% cap</h3>
      <p>Age 60, 32 years, $85,000 three-year average. The factor is 2.0%. RetirementPlus is 16%.</p>
      <p>2.0% × 32 = 64%. 64% + 16% = 80%. $85,000 × 80% = <strong>$68,000 a year</strong>. Another year at this age does not raise the percentage. It can still raise the dollars if it raises the three-year average.</p>

      <h3 id="example-tier-1-booklet">Tier 1 booklet worksheet</h3>
      <p>The MTRS booklet uses age 58, 35 years, a $65,000 average, and RetirementPlus. The factor is 1.8%. 1.8% × 35 = 63%. RetirementPlus is 22%. 85% is cut to 80%. $65,000 × 80% = <strong>$52,000 a year</strong>. A qualifying veteran is then shown at $52,300, because the veteran’s benefit sits on top.</p>

      <h3 id="example-tier-2-under-30">Tier 2, fewer than 30 years</h3>
      <p>Age 60, 28 years, $60,000 five-year average. The under-30 factor is 1.45%. RetirementPlus does not apply below 30 years.</p>
      <p>1.45% × 28 = 40.60%. $60,000 × 40.60% = <strong>$24,360 a year</strong>.</p>

      <h3 id="example-tier-2-thirty">Tier 2, 30 years, RetirementPlus</h3>
      <p>This is the MTRS Tier 2 worksheet case: age 60, 30 years, $63,000 five-year average. The 30-year factor is 1.625%. RetirementPlus is 14%.</p>
      <p>1.625% × 30 = 48.75%. 48.75% + 14% = 62.75%. $63,000 × 62.75% = <strong>$39,532.50 a year</strong>. The MTRS worksheet prints $39,533 before the separate $300 veteran’s benefit.</p>

      <h3 id="example-tier-2-cap">Tier 2, RetirementPlus already at the cap</h3>
      <p>Age 65, 30 years, $100,000 five-year average. The 30-year factor at 65 is 2.25%. 2.25% × 30 = 67.50%. Plus 14% is 81.50%, cut to 80%. The Option A allowance is <strong>$80,000 a year</strong>.</p>
      <p>On the MTRS Tier 2 chart, a RetirementPlus member at age 60 is at 70% with 32 years and at 80% with 35 years. Read the row for your age. Do not borrow a Tier 1 row.</p>
      <p>Put your own age, years, and average into the <a href="${MTRS_CHART_BLOG_HREF}">Massachusetts teacher retirement calculator</a>. Treat the result as a planning estimate.</p>

      <h2 id="options-abc">Option A, Option B, and Option C after the chart</h2>
      <p>The chart produces the Option A percentage. Chapter 32 then lets you choose one of three options. The MTRS describes them this way in the 2026 booklet:</p>
      <ul>
        <li><strong>Option A</strong> pays the full allowance from the chart. Payments stop at your death. There is no continuing survivor pension.</li>
        <li><strong>Option B</strong> is approximately 1% to 3% less than Option A. The reduction can be larger depending on age and your annuity account balance. If you die before the account is depleted, the remaining balance goes to your beneficiary as a lump sum. It does not pay a lifetime survivor pension.</li>
        <li><strong>Option C</strong> is approximately 9% to 11% less than Option A. The exact cut comes from the published Option C factor for your closer-birthday age and your beneficiary’s closer-birthday age. After you die, that beneficiary receives two-thirds of the Option C allowance. The beneficiary must be a parent, child, sibling, spouse, or unmarried former spouse. If the beneficiary dies first, the booklet says the allowance pops up to the Option A amount, plus COLAs.</li>
      </ul>
      <p>The teacher calculator uses the published MTRS Option C table, not a flat 9% to 11% guess. If you want Options A, B, and C side by side for your own numbers, run the calculator and, if you want a PDF for an MTRS appointment, the optional <a href="${MTRS_CHART_BLOG_HREF}">$39 Complete Retirement Report</a>.</p>

      <h2 id="faq">MTRS retirement chart FAQ</h2>
      <h3>What is the MTRS retirement chart?</h3>
      <p>It is the age-factor table that sets the percentage of salary average you earn for each year of creditable service. Multiply the factor for your age on your last birthday by your years of service. Tier 1 uses one table that reaches 2.5% at age 65. Tier 2 uses two tables that reach 2.5% at age 67.</p>
      <h3>What is the MTRS age factor at age 60?</h3>
      <p>Tier 1: 2.0%. Tier 2 with fewer than 30 years: 1.45%. Tier 2 with 30 or more years: 1.625%.</p>
      <h3>How does RetirementPlus change the chart?</h3>
      <p>It adds 2% for each full year past 24 (Tier 1) or past 23 (Tier 2), and only if you retire with at least 30 years and meet the other RetirementPlus tests. At 30 years the add-on is 12% for Tier 1 and 14% for Tier 2. The total still stops at 80%.</p>
      <h3>What is the maximum Massachusetts teacher pension?</h3>
      <p>80% of the salary average: a 3-year average for Tier 1, a 5-year average for Tier 2. A qualifying veteran’s benefit of $15 per year of service, up to $300 a year, is added on top.</p>
      <h3>Where can I calculate my own MTRS pension from this chart?</h3>
      <p>Use the <a href="${MTRS_CHART_BLOG_HREF}">free teacher calculator</a>. It applies these same factors, the RetirementPlus thresholds, and the 80% cap. The official allowance is the one the MTRS calculates at retirement.</p>

      <h2 id="next-step">Use the chart, then check your own numbers</h2>
      <p>Find your tier, your last-birthday age, and your years. Read the factor. Then run the same facts in the <a href="${MTRS_CHART_BLOG_HREF}">free MTRS retirement chart calculator</a>. If you want Options A, B, and C, survivor math, and a PDF you can take to an MTRS appointment, the Complete Retirement Report is $39 after the free estimate. Confirm eligibility, service, and the official figure with the MTRS at 617-679-6877 or in MyTRS before you pick a date. Vesting is a separate 10-year test: <a href="/blog/mtrs-vesting">MTRS vesting, deferred retirement, and refunds</a>. The date itself is a separate question: <a href="/blog/when-should-a-massachusetts-teacher-retire">when a Massachusetts teacher should retire</a>.</p>
      <p><em>Sources: <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32/Section5" target="_blank" rel="noopener noreferrer">M.G.L. c. 32, § 5</a>; <a href="https://mtrs.state.ma.us/members/membership-tier-chart/" target="_blank" rel="noopener noreferrer">MTRS membership tier chart</a>; <a href="https://mtrs.state.ma.us/service/retirementplus/" target="_blank" rel="noopener noreferrer">MTRS RetirementPlus</a>; <a href="https://mtrs.state.ma.us/service/retiring-from-mtrs/" target="_blank" rel="noopener noreferrer">MTRS, “Retiring from the MTRS”</a>; <a href="https://mtrs.state.ma.us/wp-content/uploads/2025/08/YrMTRSBenefitsBooklet_04012026_WEB.pdf" target="_blank" rel="noopener noreferrer">MTRS benefits booklet, April 1, 2026 edition</a> (Appendix B percentage charts, Appendix C Option A age-factor table, RetirementPlus percentage table, Option A/B/C overview, and benefit worksheets); <a href="https://mtrs.state.ma.us/wp-content/uploads/2018/03/retirementpercentagechart-tier2.pdf" target="_blank" rel="noopener noreferrer">MTRS Tier 2 retirement-percentage chart</a>. If a figure here and a figure from the MTRS disagree, use theirs.</em></p>
    `,
  relatedPosts: [
    "mtrs-vesting",
    "mtrs-retirementplus-180-day-transfer",
    "is-option-c-worth-it-massachusetts",
  ],
}
