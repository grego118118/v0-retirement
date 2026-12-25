import { mtrsRetirementChartPost } from "@/lib/blog/mtrs-retirement-chart-post"
import { mtrsVestingPost } from "@/lib/blog/mtrs-vesting-post"
import { whatDoesVestedInPensionMeanPost } from "@/lib/blog/what-does-vested-in-pension-mean-post"

/**
 * MTRS teacher guides. Exported into lib/blog-data.ts so each post is rendered
 * with the existing blog layout (BlogPosting schema and ReportCTA) and listed
 * in the sitemap. content/blog MDX is not wired to the renderer.
 */

export const teacherGuidePosts = [
  mtrsRetirementChartPost,
  mtrsVestingPost,
  whatDoesVestedInPensionMeanPost,
  {
    id: "retirementplus-explained-massachusetts-teachers",
    title: "RetirementPlus Explained: Who's In, the Extra 2%, and How It Changes the Benefit",
    description:
      "Who is in Massachusetts Teachers' RetirementPlus, when the extra 2% applies, and how Tier 1 and Tier 2 differ. Check your pay stub before you count on it.",
    date: "December 2, 2026",
    readTime: "7 min read",
    author: "Greg O",
    authorTitle: "Retirement Specialist",
    category: "Teacher Retirement",
    tags: [
      "RetirementPlus",
      "MTRS",
      "Massachusetts teachers",
      "teacher pension",
      "contribution rate",
    ],
    image: "/images/blog/default-blog-image.svg",
    content: `
      <p><strong>Quick answer:</strong> RetirementPlus can raise your MTRS pension if you participate and you retire with at least 30 years of creditable service, including at least 20 years of membership service as a teacher with the MTRS or the Boston Retirement System. The add-on is 2% of your salary average for each full year past a threshold. Past 24 years if you established membership before April 2, 2012. Past 23 years if you established it on or after that date. The whole percentage, add-on included, stops at 80%.</p>

      <h2 id="who-is-in-retirementplus">Who is actually in it</h2>
      <p>There are a few paths. Your pay stub is a better record than memory.</p>
      <p>If you first joined a Massachusetts public retirement system on or after July 1, 2001, and you came in through the MTRS, you are in. Participation was mandatory. There was no election form. Your rate is a flat 11%.</p>
      <p>If you were already an MTRS member before July 1, 2001, you had until June 30, 2001 to elect in. No form came back, you are not in. For most of those members the election is closed. MTRS says you cannot opt in later.</p>
      <p>Transfers are their own set of rules. If you came from another Massachusetts retirement system, the window depends on when that service started and when the MTRS received the money. Some people had 180 days to elect in. Some people who transferred on or after July 1, 2022 are in unless they opt out within 180 days. If the other service also started on or after July 1, 2022, participation is mandatory. A special election ran from January 1 to June 30, 2023 for one group of earlier transfers. That window is closed. Use the table on the <a href="https://mtrs.state.ma.us/service/retirementplus/" target="_blank" rel="noopener noreferrer">MTRS RetirementPlus page</a> rather than a coworker’s version of the story.</p>
      <p>One more path MTRS states plainly. If you left, took a refund, and later come back, you return as a new member. RetirementPlus and the 11% rate apply on the way back in.</p>
      <p>Boston Public Schools teachers belong to the Boston Retirement System, not the MTRS. Teaching service there can count toward the 20-year membership test described below. The check itself is that board’s. If that is you, ask them. These pages are about the MTRS.</p>

      <h2 id="the-pay-stub-test">The pay-stub test</h2>
      <p>RetirementPlus participants pay a flat 11%. The extra 2% that many Massachusetts public employees pay on earnings over $30,000 does not sit on top of that 11%.</p>
      <p>A pay stub that says “9+2,” or a code like RET2, is not RetirementPlus. Nine percent of the whole check, plus 2% of only the part over $30,000, is less than a flat 11%. In MTRS’s own example, the difference is $600 a year, as long as you earn at least $30,000. Divide the retirement withholding by the gross pay. If it is not a flat 11%, talk to payroll and then to the MTRS before you plan on the add-on.</p>

      <h2 id="what-you-need-at-retirement">What you need on the day you retire</h2>
      <p>MTRS requires all of these for the enhanced benefit:</p>
      <ul>
        <li>You are participating.</li>
        <li>You have 30 or more years of creditable service.</li>
        <li>At least 20 of those years are membership service with the MTRS, or with the Boston Retirement System as a teacher.</li>
        <li>You contributed at 11% for at least five years, or you made the accelerated payments the MTRS uses to meet that requirement. The amount of an accelerated payment comes from them, not from a formula on this site.</li>
      </ul>
      <p>Membership service is time you were a member and contributions came out of your pay. Most purchased service does not count toward the 20 years. Two kinds do: repaying a refund to the MTRS or the Boston Retirement System, and buying the mandatory six-month waiting period if you started temporary or part-time. Out-of-state teaching, military time, substitute service, maternity leave, and other Massachusetts public jobs can still count toward the 30-year total, and toward the years that generate the 2%. They do not count toward the 20. The <a href="/blog/buying-back-mtrs-service">buyback guide</a> goes through each type.</p>

      <h2 id="how-the-2-percent-works">How the extra 2% is counted</h2>
      <p>Only full years count. The MTRS does not round up. Someone with 32.9 years uses 32 for the add-on.</p>
      <p><strong>Tier 1</strong> — membership before April 2, 2012. Add 2% for each full year of creditable service beyond 24. At 30 years that is 12%. At 32 years, 16%. At 35 years, 22%.</p>
      <p><strong>Tier 2</strong> — membership on or after April 2, 2012. Add 2% for each full year beyond 23. At 30 years that is 14%. At 32 years, 18%. At 35 years, 24%.</p>
      <p>That percentage is added to the regular age-factor percentage. It does not replace it. Then the <a href="/blog/mtrs-80-percent-pension-cap">80% cap</a> applies to the total. The <a href="https://mtrs.state.ma.us/members/membership-tier-chart/" target="_blank" rel="noopener noreferrer">membership tier chart</a> is the short official comparison.</p>
      <p>Tier 2 has a contribution change that is easy to mix up with the benefit. Once a Tier 2 member has 30 years of creditable service, the contribution rate drops by 3 percentage points. A RetirementPlus participant goes from 11% to 8%. Someone not in RetirementPlus goes from 9% plus 2% on earnings over $30,000 to 6% plus that same 2%. That is what you pay while you are still working. It is not the benefit add-on.</p>

      <h2 id="if-you-fall-short">If you fall short</h2>
      <p>If you elected into RetirementPlus and you retire without 30 years, or without 20 years of membership service, the MTRS pays the regular formula and refunds your RetirementPlus contributions, plus regular interest. I am not quoting an interest rate for that refund. The MTRS calls it regular interest, and the invoice or the refund notice is the figure that counts.</p>
      <p>If you are in RetirementPlus because you had to be — you became a member on or after July 1, 2001 — and you do not qualify for the enhanced benefit, there is no refund. The 11% rate was mandatory.</p>

      <h2 id="retirementplus-example">An example, labeled as an example</h2>
      <p>This is not a real teacher. The factors are the Tier 1 factors the MTRS publishes. She is participating, she meets the 20-year membership test, and she retires at age 60, so the age factor is 2.0%. The salary average is $85,000.</p>
      <table>
        <thead>
          <tr><th>Service</th><th>Regular percentage</th><th>RetirementPlus</th><th>Total</th><th>Annual allowance</th></tr>
        </thead>
        <tbody>
          <tr><td>30 full years</td><td>2.0% × 30 = 60%</td><td>12%</td><td>72%</td><td>$61,200</td></tr>
          <tr><td>32 full years</td><td>2.0% × 32 = 64%</td><td>16%</td><td>80%</td><td>$68,000</td></tr>
        </tbody>
      </table>
      <p>Those dollar amounts are Option A, before any veteran’s benefit. The next full year does not raise the percentage past 80%. It can still raise the dollars if it raises the salary average. That is covered in the cap guide.</p>
      <p>Do not reuse this table if you are Tier 2. At age 60 with 30 years, the MTRS factor is 1.625%, not 2.0%, and the add-on is 14%, not 12%. The MTRS worksheet uses a $63,000 five-year average for that case and shows 62.75%, about $39,533, before a veteran’s benefit.</p>
      <p>The <a href="/teachers">teacher calculator</a> on this site is a planning estimate. It shows the base estimate unless you confirm that you qualify for RetirementPlus. For eligible members, it adds 2% for each full year past 24 for Tier 1 or past 23 for Tier 2. Confirm your eligibility and official estimate with MTRS before relying on the add-on. If some of your years were in the state system or a city or town system, the <a href="/calculator">Group 1–4 calculator</a> is the other tool. Neither one is the official estimate.</p>

      <h2 id="where-to-confirm">Where to confirm your own record</h2>
      <p>Log in to MyTRS, or call the MTRS at 617-679-6877. Then put your age, years, and average into the <a href="/teachers">teacher calculator</a> so you can see the shape of the benefit. The date you pick is a separate question, covered in <a href="/blog/when-should-a-massachusetts-teacher-retire">when a Massachusetts teacher should retire</a>.</p>
      <p><em>Sources: <a href="https://mtrs.state.ma.us/service/retirementplus/" target="_blank" rel="noopener noreferrer">MTRS, “RetirementPlus”</a>; <a href="https://mtrs.state.ma.us/members/membership-tier-chart/" target="_blank" rel="noopener noreferrer">MTRS membership tier chart</a>; <a href="https://mtrs.state.ma.us/wp-content/uploads/2025/08/YrMTRSBenefitsBooklet_04012026_WEB.pdf" target="_blank" rel="noopener noreferrer">MTRS benefits booklet, 2026 edition</a>, RetirementPlus percentage table and benefit worksheet. This is a planning guide. The MTRS calculates the official allowance. If a figure here and a figure from the MTRS disagree, use theirs.</em></p>
    `,
    relatedPosts: [
      "mtrs-retirement-chart",
      "mtrs-retirementplus-180-day-transfer",
      "when-should-a-massachusetts-teacher-retire",
    ],
  },
  {
    id: "mtrs-80-percent-pension-cap",
    title: "The MTRS 80% Cap: When More Years Stop Raising a Teacher's Pension",
    description:
      "Massachusetts teacher pensions stop at 80% of your salary average. How to tell you are there, and what can still change the dollar amount.",
    date: "December 2, 2026",
    readTime: "7 min read",
    author: "Greg O",
    authorTitle: "Retirement Specialist",
    category: "Teacher Retirement",
    tags: [
      "80% cap",
      "MTRS",
      "teacher pension",
      "maximum retirement allowance",
      "RetirementPlus",
    ],
    image: "/images/blog/default-blog-image.svg",
    content: `
      <p><strong>Quick answer:</strong> A teacher’s superannuation allowance cannot exceed 80% of the salary average the law uses for you. Chapter 32 says four-fifths. The MTRS says the same thing in plainer words: your total percentage of salary average may not exceed 80%. Age, years, and RetirementPlus can all push the formula higher. Anything over 80% is cut back to 80%.</p>
      <p>The cap is on the percentage. A higher salary average still produces a bigger check, because 80% of a larger average is more money.</p>

      <h2 id="which-average">Which average the 80% applies to</h2>
      <p>Tier 1, membership before April 2, 2012: the higher of your three highest consecutive years or your last three years.</p>
      <p>Tier 2, membership on or after April 2, 2012: the higher of your five highest consecutive years or your last five years.</p>
      <p>That is M.G.L. c. 32, § 5, and it is also how the <a href="https://mtrs.state.ma.us/members/membership-tier-chart/" target="_blank" rel="noopener noreferrer">MTRS tier chart</a> describes the two averages. Only regular compensation goes into the average. A one-time salary sweetener is out. Coaching or lunch duty might be in, and the MTRS reviews that when you retire.</p>
      <p>For each year used in the average, pensionable earnings generally cannot rise by more than 10% over the average of the prior two years. Exceptions exist. A late jump in pay does not automatically become part of the pension. The MTRS applies the rule and the exceptions.</p>

      <h2 id="how-the-percentage-is-built">How the percentage is built</h2>
      <p>Age factor times years of creditable service, counting full years and full months. Leftover days are dropped. If you qualify for <a href="/blog/retirementplus-explained-massachusetts-teachers">RetirementPlus</a>, add that block on full years only. The MTRS does not round 32.9 years up to 33 for the add-on.</p>
      <p>The age factor uses your age on your last birthday. They do not round your age up. Tier 1 reaches the top factor, 2.5%, at 65. Tier 2 reaches 2.5% at 67, and Tier 2 has two tables. With fewer than 30 years, the factor at 60 is 1.45%. With 30 or more years, the factor at 60 is 1.625%.</p>
      <p>Months are the easy place to miscount. In the MTRS booklet, a teacher on a 10-month contract who retires with 32 years, 6 months, and 10 days is credited with 32.6 years in the percentage. On a 10-month contract, a full month is a tenth of a year, and the leftover days are dropped. If you work a 12-month schedule, ask the MTRS how a month is counted before you copy that 0.1 figure. The RetirementPlus piece of that same example still uses 32 whole years.</p>

      <h2 id="when-years-stop-helping">When another year stops helping the percentage</h2>
      <p>Multiply it for the date you would actually retire. This example is not a real teacher. She is Tier 1, she is in RetirementPlus, she meets the 20-year membership test, and she is age 60, so the factor is 2.0%. The salary average is held at $85,000 so you can see the cap by itself.</p>
      <table>
        <thead>
          <tr><th>Full years</th><th>Formula</th><th>What you get</th><th>Annual amount</th></tr>
        </thead>
        <tbody>
          <tr><td>30</td><td>60% + 12%</td><td>72%</td><td>$61,200</td></tr>
          <tr><td>32</td><td>64% + 16%</td><td>80%</td><td>$68,000</td></tr>
          <tr><td>34</td><td>Over 80%, cut back</td><td>80%</td><td>$68,000</td></tr>
        </tbody>
      </table>
      <p>At this age, years 31 and 32 still raise the percentage. Year 33 does not, unless the salary average itself moves.</p>
      <p>The MTRS publishes the same idea with its own numbers. Tier 1, age 58, 35 years, factor 1.8%: the regular percentage is 63%, RetirementPlus is 22%, and 85% is cut to 80%. On the $65,000 average in that worksheet, the allowance is $52,000. A veteran who qualifies is then shown at $52,300, because the veteran’s benefit sits on top.</p>
      <p>Tier 2 hits the cap on a different schedule. The factors are lower, and the RetirementPlus add-on starts one year earlier. On the MTRS Tier 2 chart, a RetirementPlus member at age 60 is at 70% with 32 years and at the 80% cap at 35 years. At age 65 with 30 years, that same chart already shows the RetirementPlus column at 80%. Read the row for your age. Do not borrow the Tier 1 row.</p>

      <h2 id="what-still-changes-the-check">What can still change the check after you are at 80%</h2>
      <ul>
        <li><strong>A higher salary average.</strong> Another year at a higher contract rate can replace a lower year in the three-year or five-year window. The percentage stays 80%. The dollars can go up.</li>
        <li><strong>The 10% limit,</strong> described above. It can keep a spike out of the average you thought you had earned.</li>
        <li><strong>A veteran’s benefit.</strong> If you meet the Chapter 32 definition of a veteran, the MTRS adds $15 per year of creditable service, up to $300 a year, on top of the allowance. That includes on top of the 80% maximum. Partial years are rounded up for this add-on only. You will need the discharge paper, the DD214. This is not the same thing as buying military service.</li>
        <li><strong>Option B or Option C.</strong> The 80% figure is the Option A percentage. B and C pay less than A. They do not let you through the cap. The MTRS describes B as roughly 1% to 3% less than A, sometimes more once age and your account balance are in the math, and C as roughly 9% to 11% less, with a survivor benefit of two-thirds. The exact cut comes from their factor tables.</li>
      </ul>

      <h2 id="what-does-not-help">What does not raise the percentage once you are there</h2>
      <p>Another birthday does not, if the formula is already at 80%. The MTRS says this directly. Waiting for a birthday also does not raise the age factor if you are already 65 (Tier 1) or 67 (Tier 2).</p>
      <p>Buying service you do not need for the percentage does not help either. The MTRS says that if you are already eligible for the maximum allowance, a service purchase will not increase it. A purchase can still matter if you are short of the 20-year membership test or the 30-year test. That is the subject of the <a href="/blog/buying-back-mtrs-service">service-purchase guide</a>.</p>

      <h2 id="how-to-tell">How to tell if you are there</h2>
      <ol>
        <li>Find your membership date. Before April 2, 2012 is Tier 1. On or after that date is Tier 2.</li>
        <li>Confirm RetirementPlus. If you are not eligible for the add-on, leave it out.</li>
        <li>Take the age factor for your age at your last birthday, on the correct table.</li>
        <li>Multiply by years and full months.</li>
        <li>Add RetirementPlus on whole years only.</li>
        <li>If the sum is 80% or more, you are at the cap for that date.</li>
      </ol>
      <p>The percentage charts in the MTRS benefits booklet are a better check than a back-of-the-envelope guess, especially for Tier 2. Put the same facts into the <a href="/teachers">teacher calculator</a>. It shows the 80% cap and, if you confirm you qualify for RetirementPlus, uses the threshold for your tier: beyond 24 years for Tier 1 or beyond 23 years for Tier 2. Years in a different Massachusetts system belong in the <a href="/calculator">state pension calculator</a>, not in an MTRS salary average.</p>
      <p>High salaries have a separate ceiling, and which ceiling applies depends on when you became a member. For calendar year 2026, the <a href="https://mtrs.state.ma.us/employer-news-011426/" target="_blank" rel="noopener noreferrer">MTRS notice</a> sets the pensionable-earnings limit at <strong>$360,000</strong> if your effective membership date is after December 31, 1995, and before January 1, 2011. If your effective membership date is on or after January 1, 2011, the limit is <strong>$230,400</strong>. The $360,000 figure is the federal limit under Internal Revenue Code § 401(a)(17). The $230,400 figure is the state cap, 64% of that federal amount, under Section 23 of Chapter 131 of the Acts of 2010. Both numbers are indexed and can change. They do not affect a typical teacher salary. If you are near either one, use the current MTRS notice and <a href="https://www.mass.gov/memorandum/perac-memo-4-2026-limits-under-section-23-of-chapter-131-of-the-acts-of-2010" target="_blank" rel="noopener noreferrer">PERAC Memo 4</a>, not this paragraph.</p>
      <p><em>Sources: <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32/Section5" target="_blank" rel="noopener noreferrer">M.G.L. c. 32, § 5</a>; <a href="https://mtrs.state.ma.us/service/retiring-from-mtrs/" target="_blank" rel="noopener noreferrer">MTRS, “Retiring from the MTRS”</a>; <a href="https://mtrs.state.ma.us/members/membership-tier-chart/" target="_blank" rel="noopener noreferrer">MTRS membership tier chart</a>; <a href="https://mtrs.state.ma.us/wp-content/uploads/2025/08/YrMTRSBenefitsBooklet_04012026_WEB.pdf" target="_blank" rel="noopener noreferrer">MTRS benefits booklet, 2026 edition</a> (80% maximum, age-factor tables, 10-month service example, veteran’s benefit, Option A/B/C overview); <a href="https://mtrs.state.ma.us/employer-news-011426/" target="_blank" rel="noopener noreferrer">MTRS employer news, January 14, 2026</a> (2026 pensionable-earnings limits); <a href="https://www.mass.gov/memorandum/perac-memo-4-2026-limits-under-section-23-of-chapter-131-of-the-acts-of-2010" target="_blank" rel="noopener noreferrer">PERAC Memo 4 (2026)</a>. The MTRS allowance is the official one.</em></p>
    `,
    relatedPosts: [
      "mtrs-retirement-chart",
      "retirementplus-explained-massachusetts-teachers",
      "when-should-a-massachusetts-teacher-retire",
    ],
  },
  {
    id: "when-should-a-massachusetts-teacher-retire",
    title: "When Should a Massachusetts Teacher Retire?",
    description:
      "How age, years of service, and salary average decide an MTRS pension, with a worked example labeled as an example. June 30 versus a later birthday.",
    date: "December 2, 2026",
    readTime: "8 min read",
    author: "Greg O",
    authorTitle: "Retirement Specialist",
    category: "Teacher Retirement",
    tags: [
      "when to retire",
      "MTRS",
      "age factor",
      "Massachusetts teachers",
      "retirement date",
    ],
    image: "/images/blog/default-blog-image.svg",
    content: `
      <p><strong>Quick answer:</strong> There isn’t a single best age. The pension is three numbers: your age on your last birthday, your creditable service, and your salary average. <a href="/blog/retirementplus-explained-massachusetts-teachers">RetirementPlus</a> and the <a href="/blog/mtrs-80-percent-pension-cap">80% cap</a> sit on top of those. The date you pick also decides when the first check can start, and when a COLA can start.</p>

      <h2 id="can-you-retire-yet">First question: can you retire yet?</h2>
      <p>Tier 1, membership before April 2, 2012: a superannuation retirement is available with 20 years at any age, or at age 55 with 10 years. If your membership date is before January 1, 1978, the MTRS says you can retire at 55 with no minimum service, and you do not have to be an active member to apply.</p>
      <p>Tier 2, membership on or after April 2, 2012: age 60, with at least 10 years. The old “20 years at any age” rule is not yours.</p>
      <p>RetirementPlus has its own test if you want the enhanced percentage: 30 years, and 20 of them membership service. You can be eligible for a regular pension and still miss RetirementPlus.</p>

      <h2 id="age-factor">The age factor</h2>
      <p>The MTRS uses your age on your last birthday. Retire on June 30 with a birthday in November, and the factor is the younger one. They do not round your age up.</p>
      <p>Tier 1 has one table. The factor is 1.5% at 55. It rises by 0.1 percentage point each year, to 2.5% at 65 and after.</p>
      <p>Tier 2 cannot use a factor before 60, and it has two tables. With fewer than 30 years, the factor is 1.45% at 60 and reaches 2.5% at 67. With 30 or more years, it is 1.625% at 60 and reaches 2.5% at 67. The full tables are in the MTRS benefits booklet. I’m not going to reprint every age here.</p>

      <h2 id="years-and-salary">Years of service and the salary average</h2>
      <p>Full years and full months go into the base percentage. Leftover days do not. RetirementPlus uses full years only, and does not round up.</p>
      <p>Tier 1 uses the higher of your three highest consecutive years or your last three years. Tier 2 uses five years, on the same “highest consecutive or last years, whichever is greater” rule.</p>
      <p>Only regular compensation counts. The MTRS excludes one-time salary enhancements. A stipend might count, and they decide that at retirement. For each year in the average, pensionable earnings generally cannot rise by more than 10% over the average of the prior two years, unless an exception applies.</p>
      <p>Part-time service is prorated. The salary that goes into the average is the full-time equivalent, so the same year is not prorated twice. For service on or after July 9, 2010, the MTRS credits less-than-full-time work as that percentage of a year.</p>

      <h2 id="worked-example">A worked example, labeled as an example</h2>
      <p>This is not a real person. The salaries are round so the arithmetic is easy to check. She is Tier 1, she is in RetirementPlus, and she meets the 20-year membership test. She retires at age 60, so the factor is 2.0%. Her three highest consecutive salaries are $82,000, $85,000, and $88,000.</p>
      <p>Salary average: ($82,000 + $85,000 + $88,000) ÷ 3 = $85,000.</p>
      <table>
        <thead>
          <tr><th></th><th>30 years</th><th>32 years</th><th>33 years</th></tr>
        </thead>
        <tbody>
          <tr><td>Age factor × years</td><td>60%</td><td>64%</td><td>66%</td></tr>
          <tr><td>RetirementPlus</td><td>12%</td><td>16%</td><td>18%</td></tr>
          <tr><td>Percentage used</td><td>72%</td><td>80%</td><td>80% (capped)</td></tr>
          <tr><td>Option A, this average</td><td>$61,200</td><td>$68,000</td><td>$68,000</td></tr>
        </tbody>
      </table>
      <p>Year 33 does not raise the percentage. It raises the check only if it pulls the three-year average up. These figures are before a veteran’s benefit and before Option B or C.</p>
      <p>If she were Tier 2, this table would be the wrong formula. Tier 2 uses five salaries, a lower factor at 60, and a 14% add-on at 30 years rather than 12%. Use the MTRS Tier 2 chart for that career.</p>
      <p>You can run the same kind of comparison on the <a href="/teachers">teacher calculator</a>. Treat it as an estimate. If you confirm that you qualify for RetirementPlus, it adds 2% for each full year past 24 for Tier 1 or past 23 for Tier 2. Check the official MTRS chart before making a retirement decision. Service in the state or a municipal system is a different calculation: the <a href="/calculator">Group 1–4 calculator</a>.</p>

      <h2 id="which-day">June 30, your birthday, or some other day</h2>
      <p>Most MTRS members retire on June 30. If you retire at the end of the school year, MTRS regulation sets the date at June 30 even when the last day of school is earlier. You get the full year of service and salary credit.</p>
      <p>You can pick another day. Two facts from the MTRS are worth sitting with before you do.</p>
      <p>If you are under 65 (Tier 1) or under 67 (Tier 2), and you are not already at the 80% cap, a birthday can raise the age factor for the rest of your life. You give up the pension checks between June 30 and that birthday. The MTRS walks through a teacher who turns 61 on August 2. Waiting costs a bit more than a month of payments. It is worth it only if the higher allowance earns that month back, and then keeps paying the higher amount. If you are already at the cap, or already at the maximum age factor, the later birthday does not raise the percentage.</p>
      <p>Service is credited in full months. If your birthday falls on October 17 and you are retiring during the year, the MTRS says it is usually better to finish the month and use October 31, so the month counts.</p>

      <h2 id="cola-and-the-paperwork">COLA, and the paperwork that sets the date</h2>
      <p>You have to be retired for a full fiscal year, July 1 through June 30, before the first cost-of-living adjustment. The MTRS booklet uses this illustration: retire on June 30, 2026, and the first COLA you could receive is July 1, 2027. Retire on July 30, 2026, and the first one waits until July 1, 2028. COLAs are not guaranteed. The Legislature approves them one year at a time. When one is granted, it stays in the base. The booklet’s dollar illustration is a $390 COLA. That is 3% of the first $13,000 of the annual allowance, which is the structure used when a COLA of that shape is approved. The base and the rate can change. Our <a href="/blog/massachusetts-cola-2026-complete-guide">COLA guide</a> is about that dollar structure. The fiscal-year timing above is the teacher rule.</p>
      <p>File with the MTRS. Telling the district is not the same step. You can file up to four months ahead. If the application arrives within 60 days after you leave, the retirement can take effect on your termination date. Their example: to use June 30, they need the completed application by August 29. Arrive on August 30, and the earliest date in that example is September 14. You lose the benefits in between. File more than 60 days after you leave, and the date cannot go backward. The earliest is 15 days after the MTRS receives the application.</p>

      <h2 id="what-the-formula-does-not-decide">What this formula does not decide</h2>
      <p>Health insurance in retirement is not the pension formula. District plans and the Group Insurance Commission have their own age and service rules. I can’t tell you your district’s rule from here. Check it before you pick a date.</p>
      <p>Termination retirement is a different benefit, and only for Tier 1 members who are separated involuntarily, with at least 20 years, and who meet the rest of the statutory test. It is one-third of the three-year average, plus an annuity based on your account. It is not a strategy for a planned retirement. If a position is cut, read the MTRS termination page before you sign anything.</p>
      <p>Social Security does not come out of your MTRS teaching pay. Credits from other work, or from a spouse, are a separate benefit. The Social Security Fairness Act repealed the Windfall Elimination Provision and the Government Pension Offset. That change does not rewrite the MTRS formula. The write-up is here: <a href="/blog/social-security-fairness-act-what-massachusetts-state-employees-need-to-know">what the Fairness Act means for Massachusetts public employees</a>.</p>
      <p>If you are inside two years of a date, you can ask the MTRS for a service estimate. They say it can take a long time, and you do not need one in hand to apply. They calculate service when they process the application. Until then, the <a href="/teachers">teacher calculator</a> is the place to try dates against each other.</p>
      <p><em>Sources: <a href="https://mtrs.state.ma.us/service/retiring-from-mtrs/" target="_blank" rel="noopener noreferrer">MTRS, “Retiring from the MTRS”</a>; <a href="https://mtrs.state.ma.us/members/membership-tier-chart/" target="_blank" rel="noopener noreferrer">MTRS membership tier chart</a>; <a href="https://mtrs.state.ma.us/wp-content/uploads/2025/08/YrMTRSBenefitsBooklet_04012026_WEB.pdf" target="_blank" rel="noopener noreferrer">MTRS benefits booklet, 2026 edition</a> (age factors, salary average, choosing a retirement date, COLA timing, filing deadlines). Official benefits are calculated by the MTRS.</em></p>
    `,
    relatedPosts: [
      "mtrs-retirement-chart",
      "retirementplus-explained-massachusetts-teachers",
      "mtrs-80-percent-pension-cap",
    ],
  },
  {
    id: "buying-back-mtrs-service",
    title: "Buying Back Service as a Massachusetts Teacher",
    description:
      "Prior Massachusetts service, out-of-state teaching, military, leaves, and pre-1975 maternity leave: what MTRS lets you buy, and how cost and interest work.",
    date: "December 2, 2026",
    readTime: "9 min read",
    author: "Greg O",
    authorTitle: "Retirement Specialist",
    category: "Teacher Retirement",
    tags: [
      "creditable service",
      "service purchase",
      "MTRS",
      "out-of-state teaching",
      "military buyback",
    ],
    image: "/images/blog/default-blog-image.svg",
    content: `
      <p><strong>Quick answer:</strong> Some work counts toward an MTRS pension only if you pay for it. The cost is generally what you would have contributed back then, or what you withdrew, plus interest to the day you pay. The price goes up while you wait. Pay in full before your retirement date, or that date moves.</p>
      <p>You apply while you are a member in service. The MTRS FAQ names two exceptions: a refund from a Massachusetts contributory system, and Peace Corps service. On the same page, the application notes say you generally must be a member in service when you apply, and they single out Peace Corps. If you are inactive and you have an old refund, ask the MTRS before you assume the purchase is still open. “Member in service” includes active teaching, workers’ compensation for total incapacity, sick leave, and an authorized unpaid leave of less than a year.</p>

      <h2 id="membership-vs-creditable">Membership service and everything else</h2>
      <p>Membership service is time you were a member and paying in through payroll. Other purchasable time is creditable service, and it is not membership service.</p>
      <p>That split matters for <a href="/blog/retirementplus-explained-massachusetts-teachers">RetirementPlus</a>. Toward the 20 years of membership service the enhanced benefit requires, the MTRS counts only two purchases: a refund you repay to the MTRS or the Boston Retirement System, and the mandatory six-month waiting period if you started temporary or part-time. Other purchases can count toward your total, including the 30-year RetirementPlus total. They do not count toward the 20.</p>

      <h2 id="prior-massachusetts-service">Prior Massachusetts service</h2>
      <p>If you worked for a Massachusetts town, city, the state, a county, or a regional authority, and you were not in a contributory retirement system, you may be able to buy that time. The MTRS chart caps this at 20 years. Substitute, temporary, or part-time Massachusetts public school service is also capped at 20 years. Consultant work, and “03” employment with the Commonwealth, cannot be purchased. The MTRS says no.</p>
      <p>If you were a member and you took a refund, you buy the service back by repaying what you withdrew, plus interest. There is no maximum on a refund buyback. Repaying an MTRS or Boston teacher refund also restores membership service for the 20-year test. A refund from a different Massachusetts board is still creditable service. The MTRS’s written 20-year rule names the MTRS and the Boston Retirement System as a teacher. If your refund was from somewhere else, ask whether those years count as the 20 before you write the check.</p>

      <h2 id="out-of-state">Out-of-state teaching</h2>
      <p>Public school teaching in another state can be purchased, up to 10 years. That 10 years is a combined cap. It also covers teaching before 1973 in an out-of-state nonpublic school, and teaching in an overseas dependents’ school. The overseas piece itself is capped at 5 years.</p>
      <p>At retirement you need at least as many years of Massachusetts membership service as the out-of-state credit you want counted. The same Massachusetts years cannot be used twice if you are also matching nonpublic school service. Out-of-state time does not count toward the 20-year membership requirement. It can count toward the 30-year total.</p>
      <p>There is a second 10-year combined cap, for nonpublic school service. The chart is the authority if you have both.</p>

      <h2 id="military">Military service</h2>
      <p>Two different things get called “military,” and the bill is not the same.</p>
      <p>If you left Massachusetts public service for active duty and came back, that can be a military leave of absence. The maximum is generally four years. You have to have been an active member immediately before you entered, and you have to return to membership within two years of discharge or release. If you qualify, the school district or the municipality pays. You do not. If they never made the contributions, the MTRS bills them.</p>
      <p>Other active service in the U.S. armed forces, the Massachusetts National Guard, or the Active Reserves is a purchase, generally up to four years, on the Chapter 71 application. The MTRS charges no interest on the first invoice if you pay it, or start a payment plan, by the first due date. After that, buyback interest applies. For National Guard and reserve time, the MTRS describes that four-year maximum as being reached on a five-years-for-one-year basis. Active duty that already meets the Chapter 32 definition of veteran is not the same count. Use their page, not a one-line summary, before you assume a year of service equals a year of credit.</p>
      <p>There is a deadline, and the MTRS calls it absolute for most members. Apply while you are an active member, and no later than one year after the date you reach 10 years of creditable service. Those 10 years can include other purchased service once it is paid. National Guard members and reservists who do not yet meet the Chapter 32 definition of a veteran have a longer window, described on the creditable-service page. This is the purchase people lose by waiting. The MTRS examples on that page are specific about the cutoff dates. Read yours against the page, not against a summary.</p>
      <p>A veteran’s benefit of $15 a year of service, up to $300, is a separate add-on. It is not this purchase. It requires the statutory definition of veteran and a DD214. The <a href="/blog/mtrs-80-percent-pension-cap">cap guide</a> explains that it can sit on top of the 80% maximum.</p>

      <h2 id="leaves-and-maternity">Leaves, and maternity leave</h2>
      <p>An authorized leave is usually credited from the payroll record. It is not a purchase. Full pay gets full credit. Partial pay is prorated. A paid sabbatical is prorated to the percent you were paid. An unpaid leave gets the exact days if it lasts a month or less, and one month if it lasts longer. Two or more consecutive leaves count as one leave. You do not buy the rest of a recent unpaid year and turn it into a full year of service. That is the rule as the MTRS states it.</p>
      <p>The purchasable maternity leave the MTRS still describes is pre-1975 leave, up to four years total, under M.G.L. c. 32, § 4(1)(g½) and the board’s regulation, 807 CMR 10.00. The regulation applies regardless of gender. It defines the leave as one that begins no more than nine months before a birth or adoption. The cost is what 5% contributions would have been, plus buyback interest. Except in rare cases, the MTRS says this had to be purchased by December 31, 2001. If you think you are one of the rare cases, call them. A maternity leave from the 1990s or later is not four purchasable years. For those years, the ordinary leave rules above are what apply.</p>

      <h2 id="cost-and-interest">How the cost and the interest work</h2>
      <p>The MTRS states the general rule this way: you pay the contributions that would have been withheld, or the contributions you withdrew, plus interest to date. I’m not going to invent a dollar cost for your years. The invoice is the cost.</p>
      <p>Two rates are on the current creditable-service chart. Actuarial interest, listed as 7.0% as of January 1, 2022. Buyback interest, listed as 3.5%. Both can change. Interest compounds, and a new invoice is higher than the one you let expire.</p>
      <p>The 7.0% actuarial rate is the one the chart assigns to prior Massachusetts public service, refund buybacks, substitute or temporary or part-time school service, out-of-state public teaching, pre-1973 nonpublic teaching, and overseas dependents’ schools.</p>
      <p>The 3.5% buyback rate is the one assigned to vocational work experience (up to 3 years, for Chapter 74 educators), nonpublic teaching in a Massachusetts publicly funded school, Peace Corps service (up to 3 years), and pre-1975 maternity leave.</p>
      <p>Chapter 71 military service is the exception on the first bill: no interest if you meet the first due date, and buyback interest after that.</p>
      <p>There is a lower-rate window for one group. If you established membership on or after April 2, 2012, and you had previously taken a refund from a Massachusetts system, you have one year from the date you re-entered public service to apply and pay for that purchase at 3.5%. After that year, the chart says actuarial interest. The State Retirement Board publishes the same two rates for its own members. Your invoice still comes from the MTRS.</p>
      <p>Many members can pay over a five-year installment plan. Interest keeps running on the unpaid balance. You may also be able to pay with a direct transfer or rollover from a 403(b), a 457, or an IRA. Not every purchase qualifies. The creditable-service page points to the rollover instructions.</p>
      <p>You must pay in full before your retirement date. A late payment delays that date. Benefits are retroactive only to the retirement date, so the delay costs pension payments, not just interest. If you are no longer in service when the first invoice comes due, the MTRS requires you either to pay in full by the due date or to start the five-year plan on time and keep every payment. Miss that, and you generally have to wait until you are in service again, then request a new invoice at the rate then in effect.</p>

      <h2 id="is-it-worth-it">Is the purchase worth it?</h2>
      <p>Sometimes. The MTRS answer is the useful one. If you are not already at the 80% cap, the extra service can raise the allowance enough to earn the cost back. If you are already eligible for the maximum allowance, the purchase does not raise it.</p>
      <p>Do it in this order. Get the invoice. See how many years it actually adds, and whether those years count toward the 20, the 30, or only the total. Compare the pension with the service and without it.</p>
      <p><strong>An example, not an invoice.</strong> These are round numbers so the division is obvious. They are not a typical MTRS price and not a promise about your benefit. Suppose the invoice is $18,000 and the purchase raises an Option A allowance by $2,400 a year. $18,000 ÷ $2,400 is 7.5 years of retirement payments to get the purchase price back, before taxes, and before you consider what else that $18,000 could have done. If you are already at the cap, the raise is $0.</p>
      <p>The <a href="/teachers">teacher calculator</a> will show what the extra years do to the percentage. It does not know your purchase price. Years that belong to the state or a city system, rather than the MTRS, go in the <a href="/calculator">other pension calculator</a>. The date you retire still has to be chosen on purpose: <a href="/blog/when-should-a-massachusetts-teacher-retire">when a Massachusetts teacher should retire</a>.</p>
      <p><em>Sources: <a href="https://mtrs.state.ma.us/service/creditable-service/" target="_blank" rel="noopener noreferrer">MTRS, “Creditable service”</a>, including the purchasable-service chart and interest rates; <a href="https://mtrs.state.ma.us/service/retirementplus/" target="_blank" rel="noopener noreferrer">MTRS RetirementPlus page</a> (what counts toward the 20 years); <a href="https://mtrs.state.ma.us/about/807-cmr-10-00-maternity-service-purchases/" target="_blank" rel="noopener noreferrer">807 CMR 10.00, maternity service purchases</a>; <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32" target="_blank" rel="noopener noreferrer">M.G.L. c. 32</a>. Rates and deadlines change. The invoice from the MTRS is the price. This guide is not a benefit estimate.</em></p>
    `,
    relatedPosts: [
      "mtrs-retirement-chart",
      "massachusetts-pension-service-credit-buyback",
      "mtrs-vesting",
    ],
  },
]
