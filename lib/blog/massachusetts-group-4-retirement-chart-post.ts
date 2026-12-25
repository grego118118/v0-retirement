/**
 * SEO guide targeting "massachusetts group 4 retirement chart" and
 * "group 4 retirement massachusetts". Figures match lib/pension-calculations.ts
 * and lib/group-4-deferred-retirement.ts, plus PERAC's published Group 4 charts.
 */
export const GROUP_4_CHART_CALCULATOR_HREF =
  "/calculator?utm_source=blog&utm_medium=organic&utm_campaign=group4_chart"

export const GROUP_4_CHART_DEFERRED_HREF =
  "/calculator/group-4/deferred?utm_source=blog&utm_medium=organic&utm_campaign=group4_chart"

export const massachusettsGroup4RetirementChartPost = {
  id: "massachusetts-group-4-retirement-chart",
  title: "Massachusetts Group 4 Retirement Chart: Pre- and Post-2012 Age Factors",
  description:
    "Massachusetts Group 4 retirement chart for police, firefighters, and corrections: pre- and post-April 2, 2012 age factors, 80% cap, deferred rules, and worked examples.",
  date: "December 22, 2026",
  readTime: "11 min read",
  author: "Greg O",
  authorTitle: "Retirement Specialist",
  category: "Retirement Groups",
  tags: [
    "Group 4 retirement chart",
    "Massachusetts Group 4 retirement",
    "age factor",
    "police pension",
    "firefighter pension",
    "M.G.L. c. 32",
    "deferred retirement",
  ],
  image: "/images/blog/default-blog-image.svg",
  faqs: [
    {
      question: "What is the Massachusetts Group 4 retirement chart?",
      answer:
        "The Massachusetts Group 4 retirement chart is the age-factor table that sets the percentage of average regular compensation you earn for each year of creditable service. Multiply the factor for your age on your last birthday by your years of service. Membership before April 2, 2012 uses a 3-year average and one table that reaches 2.5% at age 55. Membership on or after April 2, 2012 uses a 5-year average and two tables that reach 2.5% at age 57: one for fewer than 30 years, and one for 30 or more years.",
    },
    {
      question: "Who is in Group 4 retirement in Massachusetts?",
      answer:
        "Group 4 is a title-driven public-safety classification under M.G.L. c. 32, § 3(2)(g). It includes municipal police officers, firefighters, certain correction officers and correctional roles, parole officers and parole supervisors, and other statutory Group 4 titles. Massachusetts State Police are Group 3, with separate 20-year rules under the State Board of Retirement. Your retirement board assigns the classification.",
    },
    {
      question: "What is the Group 4 age factor at age 50?",
      answer:
        "Before April 2, 2012, the Group 4 factor at age 50 is 2.0%. On or after April 2, 2012, the factor at age 50 is 1.45% with fewer than 30 years of creditable service, or 1.625% with 30 or more years. Those post-2012 figures match PERAC’s published charts and the factors in this site’s calculator.",
    },
    {
      question: "What is the maximum Massachusetts Group 4 pension?",
      answer:
        "The Option A superannuation allowance cannot exceed 80% of average annual regular compensation under M.G.L. c. 32, § 5(2)(c). That cap is reached at 32 years times 2.5%. A qualifying veteran’s benefit of $15 per year of creditable service, up to $300 a year, is added on top of that maximum.",
    },
    {
      question: "What happens if a pre-2012 Group 4 member leaves before age 45?",
      answer:
        "If a Group 4 member with at least 20 years of creditable service leaves before age 45, the factor depends on when the allowance starts. A start before 45 uses the Group 4 table, including 1.4% at age 44. A start at ages 45 through 54 uses the Group 1 table, including 0.5% at age 45. A start after age 55 returns to the Group 4 table, with 2.5% at age 56 and older.",
    },
    {
      question: "Where can I calculate my own Group 4 pension from this chart?",
      answer:
        "Use the free calculator at masspension.com/calculator. It applies the same pre-2012 and post-2012 Group 4 age factors and the 80% cap. If you left Group 4 service before age 45, use the deferred estimator at masspension.com/calculator/group-4/deferred. The official allowance is still the one your retirement board calculates. An optional $39 Complete Retirement Report PDF is available after you run the calculator.",
    },
  ],
  content: `
      <p><strong>Quick answer:</strong> The Massachusetts Group 4 retirement chart is the age-factor table behind a police, firefighter, or corrections pension. Your Option A allowance is <strong>average regular compensation × years of creditable service × the age factor</strong> for your age on your last birthday. Membership before April 2, 2012 uses a 3-year average and one factor table that reaches 2.5% at 55. Membership on or after April 2, 2012 uses a 5-year average and two factor tables that reach 2.5% at 57. The percentage stops at 80%.</p>
      <p>Look up your row below, then run the same age, years, and average in the <a href="${GROUP_4_CHART_CALCULATOR_HREF}">free Massachusetts pension calculator</a>. These tables match the factors in PERAC’s published Group 4 charts and the calculation constants this site uses. Your retirement board still calculates the official allowance.</p>

      <h2 id="who-is-group-4">Who is in Group 4, and who is not</h2>
      <p>Group 4 is a title-driven statutory classification under <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32/Section3" target="_blank" rel="noopener noreferrer">M.G.L. c. 32, § 3(2)(g)</a>. PERAC describes Group 4 as public safety officers, officials, and employees, such as police officers, firefighters, and certain correction officers. The statute names the titles. Your retirement board assigns the group from the position you hold.</p>
      <ul>
        <li><strong>Typical Group 4 titles:</strong> municipal police officers and firefighters; certain Department of Correction officers and correctional roles; county sheriff, superintendent, and correction officers; parole officers and parole supervisors; MBTA police; and other titles listed in § 3(2)(g).</li>
        <li><strong>Group 3 is separate:</strong> Massachusetts State Police are Group 3. They follow separate 20-year rules under the State Board of Retirement. City, town, campus, and MBTA police are not Group 3.</li>
        <li><strong>12-month active duty rule:</strong> to use the Group 4 retirement allowance calculation, you must have actively performed Group 4 duties for at least 12 months immediately prior to termination or retirement. PERAC states that rule for Group 2 and Group 4. The statute applies the 12-consecutive-month test to members who entered service before April 2, 2012.</li>
      </ul>
      <p>The broader classification picture is in the <a href="/blog/massachusetts-retirement-groups-1-4-complete-guide">Massachusetts retirement groups 1–4 guide</a>.</p>

      <h2 id="which-chart">Which Group 4 retirement chart applies to you</h2>
      <p>Your membership date in a Massachusetts public retirement system picks the chart. Before April 2, 2012 is the earlier table. On or after that date is the later table. PERAC publishes both charts in its retirement guides.</p>
      <ul>
        <li><strong>Before April 2, 2012 eligibility:</strong> 20 or more years of creditable service at any age, or age 55 or older. Members who joined on or after January 1, 1978 generally need 10 or more years of creditable service for the age-55 path. PERAC’s superannuation form also lists Group 4 at age 55 with any amount of creditable service, subject to certain minimums. Confirm your own path with the board.</li>
        <li><strong>On or after April 2, 2012 eligibility:</strong> age 50 with at least 10 years of creditable service. The “20 years at any age” superannuation path is not yours. PERAC’s form also lists Group 4 at age 55 with any amount of service, subject to certain minimums.</li>
        <li><strong>Salary average:</strong> before April 2, 2012, use the higher of your three highest consecutive years or your last three years of regular compensation. On or after that date, use five years on the same “highest consecutive or last years, whichever is greater” rule.</li>
      </ul>
      <p>The board uses your age on your last birthday. Full years and full months of creditable service count in the percentage.</p>

      <h2 id="pre-2012-chart">Pre-April 2, 2012 Group 4 age-factor chart</h2>
      <p>The earlier Group 4 table has one Option A age-factor column. With 20 or more years, superannuation can start before 55. Ages 45 through 49 earn 1.5% through 1.9%. Age 55 and older is the 2.5% maximum.</p>
      <table>
        <thead>
          <tr><th>Age on last birthday</th><th>Age factor</th><th>Percent per year of service</th></tr>
        </thead>
        <tbody>
          <tr><td>41 (20+ years; separation and start both before 45)</td><td>0.011</td><td>1.1%</td></tr>
          <tr><td>42 (same under-45 rule)</td><td>0.012</td><td>1.2%</td></tr>
          <tr><td>43 (same under-45 rule)</td><td>0.013</td><td>1.3%</td></tr>
          <tr><td>44 (same under-45 rule)</td><td>0.014</td><td>1.4%</td></tr>
          <tr><td>45</td><td>0.015</td><td>1.5%</td></tr>
          <tr><td>46</td><td>0.016</td><td>1.6%</td></tr>
          <tr><td>47</td><td>0.017</td><td>1.7%</td></tr>
          <tr><td>48</td><td>0.018</td><td>1.8%</td></tr>
          <tr><td>49</td><td>0.019</td><td>1.9%</td></tr>
          <tr><td>50</td><td>0.020</td><td>2.0%</td></tr>
          <tr><td>51</td><td>0.021</td><td>2.1%</td></tr>
          <tr><td>52</td><td>0.022</td><td>2.2%</td></tr>
          <tr><td>53</td><td>0.023</td><td>2.3%</td></tr>
          <tr><td>54</td><td>0.024</td><td>2.4%</td></tr>
          <tr><td>55 and older</td><td>0.025</td><td>2.5%</td></tr>
        </tbody>
      </table>
      <p>From 45 to 55 the factor rises by 0.1 percentage point each year. After 55 it stays at 2.5%. Under age 45, PERAC starts from the age-45 Group 4 percent of 1.5% and subtracts 0.1% for each year the last birthday is under 45. That under-45 Group 4 rate applies only when both separation and the benefit start occur before age 45. If you leave before 45 and start later, read the deferred section below before you use a row from this table.</p>

      <h2 id="post-2012-chart">On-or-after April 2, 2012 Group 4 age-factor chart</h2>
      <p>The later Group 4 table cannot use a factor before 50. There are two columns. With fewer than 30 years, the factor is 1.45% at 50 and rises 0.15 percentage point a year. With 30 or more years, it is 1.625% at 50 and rises 0.125 percentage point a year. Both columns reach 2.5% at 57. The later table does not switch back to the pre-2012 2.0% row at age 50.</p>
      <table>
        <thead>
          <tr><th>Age on last birthday</th><th>Fewer than 30 years</th><th>30 or more years</th></tr>
        </thead>
        <tbody>
          <tr><td>50</td><td>1.45%</td><td>1.625%</td></tr>
          <tr><td>51</td><td>1.60%</td><td>1.750%</td></tr>
          <tr><td>52</td><td>1.75%</td><td>1.875%</td></tr>
          <tr><td>53</td><td>1.90%</td><td>2.000%</td></tr>
          <tr><td>54</td><td>2.05%</td><td>2.125%</td></tr>
          <tr><td>55</td><td>2.20%</td><td>2.250%</td></tr>
          <tr><td>56</td><td>2.35%</td><td>2.375%</td></tr>
          <tr><td>57 and older</td><td>2.50%</td><td>2.500%</td></tr>
        </tbody>
      </table>
      <p>Age 50 with 10 years and fewer than 30 years of service is 14.50%. Age 50 with 30 years is 48.75%, because 1.625% × 30 = 48.75%.</p>

      <h2 id="how-to-read">How to read a row and turn it into dollars</h2>
      <ol>
        <li>Confirm the membership date and that Group 4 is the classification at retirement, including the 12-month duty rule.</li>
        <li>Take the age factor for your last birthday, on the correct table. For membership on or after April 2, 2012, pick the under-30 or 30-plus column from your years of service.</li>
        <li>Multiply by years and full months of creditable service.</li>
        <li>If the product is over 80%, use 80%.</li>
        <li>Multiply by the regular-compensation average. That is the Option A annual allowance, before a veteran’s benefit.</li>
      </ol>

      <h2 id="eighty-percent-cap">80% maximum cap and regular compensation</h2>
      <p>Under <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32/Section5" target="_blank" rel="noopener noreferrer">M.G.L. c. 32, § 5(2)(c)</a>, the Option A superannuation pension is capped at 80% of average annual regular compensation. At the 2.5% maximum factor, 32 years × 2.5% = 80%. Extra years after that do not raise the percentage. They can still raise the dollars if they raise the salary average. A qualifying veteran’s benefit of $15 per year of service, up to $300 a year, sits on top of the 80% maximum.</p>
      <p>Only regular compensation goes into the average. PERAC’s guides exclude overtime, detail-style holiday premiums in the listed cases, lump-sum buyouts for unused sick or vacation leave, bonuses other than cost-of-living bonuses, and clothing allowances, among other payments. For a person who becomes a member after January 1, 2011, regular compensation in a calendar year cannot exceed 64% of the federal IRC § 401(a)(17) limit. PERAC adjusts that figure annually. For 2026, PERAC Memo #4/2026 sets the 401(a)(17) limit at $360,000 and the 64% regular-compensation cap at $230,400.</p>

      <h2 id="deferred-trap">Group 4 deferred retirement trap: leaving before age 45</h2>
      <p>PERAC publishes a special rule for a Group 4 member with at least 20 years of creditable service who terminates service before the 45th birthday. The sources are <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32/Section5" target="_blank" rel="noopener noreferrer">M.G.L. c. 32, §§ 5(2)</a>, <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32/Section10" target="_blank" rel="noopener noreferrer">10(1), and 10(2)(a)</a>, and PERAC’s pre-2012 retirement allowance guide.</p>
      <ul>
        <li><strong>Separate before 45 and collect before 45:</strong> the allowance uses the Group 4 factor. At age 44 that factor is 1.4%.</li>
        <li><strong>Separate before 45 and collect at ages 45–54:</strong> the allowance drops to the Group 1 table. That is 0.5% at age 45, 1.0% at age 50, and 1.4% at age 54.</li>
        <li><strong>Separate before 45 and defer until after age 55 (56 and older):</strong> the allowance returns to the Group 4 table, with the 2.5% maximum.</li>
      </ul>
      <p>PERAC’s Case 8 is the middle path: a Group 4 member who terminated at 44 and started the allowance at 45 used the Group 1 rate of 0.5%. Case 9 deferred until 57 and used the Group 4 rate of 2.5%. A start at age 55 needs a board estimate. This site’s deferred estimator covers starts at ages 41–54 or 56 and older.</p>
      <p>If those dates are yours, run the <a href="${GROUP_4_CHART_DEFERRED_HREF}">Group 4 deferred retirement estimator</a>. It is limited to ordinary pre-April 2, 2012 cases with 20 to 29 years of Group 4 service. Mixed service, the special § 10(2)(a) floor, and post-2012 membership are outside that tool.</p>

      <h2 id="worked-examples">Worked dollar examples, labeled as examples</h2>
      <p>These are not real members. The salaries are round so the arithmetic is easy to check. All figures are Option A, before a veteran’s benefit.</p>

      <h3 id="example-pre-2012">Before April 2, 2012: $105,000 three-year average, 28 years</h3>
      <table>
        <thead>
          <tr><th>Age</th><th>Factor × years</th><th>Annual Option A</th><th>Monthly</th></tr>
        </thead>
        <tbody>
          <tr><td>50</td><td>2.0% × 28 = 56.0%</td><td>$58,800</td><td>$4,900</td></tr>
          <tr><td>55</td><td>2.5% × 28 = 70.0%</td><td>$73,500</td><td>$6,125</td></tr>
        </tbody>
      </table>
      <p>Waiting from 50 to 55 on these facts raises the allowance by <strong>$14,700 a year</strong>. At 32 years and age 55 or older, 2.5% × 32 = 80.0%, the cap. $105,000 × 80% = <strong>$84,000 a year</strong>, or $7,000 a month.</p>

      <h3 id="example-post-2012">On or after April 2, 2012: $105,000 five-year average</h3>
      <table>
        <thead>
          <tr><th>Age and years</th><th>Factor × years</th><th>Annual Option A</th><th>Monthly</th></tr>
        </thead>
        <tbody>
          <tr><td>Age 55, 28 years</td><td>2.20% × 28 = 61.60%</td><td>$64,680</td><td>$5,390</td></tr>
          <tr><td>Age 55, 30 years</td><td>2.25% × 30 = 67.50%</td><td>$70,875</td><td>$5,906.25</td></tr>
          <tr><td>Age 57, 32 years</td><td>2.50% × 32 = 80.0% cap</td><td>$84,000</td><td>$7,000</td></tr>
        </tbody>
      </table>
      <p>The 30-year column is the one that applies at 30 years. Age 57 with 32 years hits the 80% cap on this average.</p>

      <h3 id="example-deferred">Before April 2, 2012 deferred trap: $95,000 three-year average, 20 years, leaving at age 44</h3>
      <table>
        <thead>
          <tr><th>Benefit start</th><th>Table and factor</th><th>Annual Option A</th></tr>
        </thead>
        <tbody>
          <tr><td>Age 44</td><td>Group 4, 1.4% × 20 = 28%</td><td>$26,600</td></tr>
          <tr><td>Age 45</td><td>Group 1, 0.5% × 20 = 10%</td><td>$9,500</td></tr>
          <tr><td>Age 56 or older</td><td>Group 4, 2.5% × 20 = 50%</td><td>$47,500</td></tr>
        </tbody>
      </table>
      <p>On these facts, starting at 45 instead of 44 cuts the annual allowance from $26,600 to $9,500. Deferring until 56 or older restores the Group 4 table and produces $47,500 a year. Confirm the start date with the board before you resign.</p>
      <p>Put your own age, years, and average into the <a href="${GROUP_4_CHART_CALCULATOR_HREF}">Massachusetts pension calculator</a>. Treat the result as a planning estimate.</p>

      <h2 id="options-abc">Option A, Option B, and Option C after the chart</h2>
      <p>The chart produces the Option A percentage. Chapter 32 then lets you choose one of three options. The comparison of survivor rules is in <a href="/blog/understanding-massachusetts-pension-options">Understanding Massachusetts pension options</a>.</p>
      <ul>
        <li><strong>Option A</strong> pays the full allowance from the chart. Payments stop at your death. There is no continuing survivor pension.</li>
        <li><strong>Option B</strong> pays a reduced allowance. If you die before the annuity account is depleted, the remaining balance goes to your beneficiary as a lump sum.</li>
        <li><strong>Option C</strong> pays a reduced allowance. After you die, the named beneficiary receives a continuing survivor pension.</li>
      </ul>
      <p>If you want Options A, B, and C side by side for your own numbers, including break-even ages and Social Security and COLA projections, run the calculator and, if you want a PDF for a board appointment, the optional <a href="${GROUP_4_CHART_CALCULATOR_HREF}">$39 Complete Retirement Report</a>. The survivor break-even question is in <a href="/blog/is-option-c-worth-it-massachusetts">Is Option C worth it?</a></p>

      <h2 id="faq">Massachusetts Group 4 retirement chart FAQ</h2>
      <h3>What is the Massachusetts Group 4 retirement chart?</h3>
      <p>It is the age-factor table that sets the percentage of average regular compensation you earn for each year of creditable service. Multiply the factor for your age on your last birthday by your years of service. Membership before April 2, 2012 uses one table that reaches 2.5% at age 55. Membership on or after April 2, 2012 uses two tables that reach 2.5% at age 57.</p>
      <h3>Who is in Group 4 retirement in Massachusetts?</h3>
      <p>Municipal police, firefighters, certain correction officers, parole officers and parole supervisors, and other titles in M.G.L. c. 32, § 3(2)(g). Massachusetts State Police are Group 3.</p>
      <h3>What is the Group 4 age factor at age 50?</h3>
      <p>Before April 2, 2012: 2.0%. On or after April 2, 2012 with fewer than 30 years: 1.45%. With 30 or more years: 1.625%.</p>
      <h3>What is the maximum Massachusetts Group 4 pension?</h3>
      <p>80% of average annual regular compensation. A qualifying veteran’s benefit of $15 per year of service, up to $300 a year, is added on top.</p>
      <h3>What happens if a pre-2012 Group 4 member leaves before age 45?</h3>
      <p>A start before 45 uses the Group 4 table. A start at ages 45–54 uses the Group 1 table. A start after age 55 returns to the Group 4 table.</p>
      <h3>Where can I calculate my own Group 4 pension from this chart?</h3>
      <p>Use the <a href="${GROUP_4_CHART_CALCULATOR_HREF}">free calculator</a>. If you left Group 4 service before age 45, use the <a href="${GROUP_4_CHART_DEFERRED_HREF}">Group 4 deferred estimator</a>. The official allowance is the one your retirement board calculates.</p>

      <h2 id="next-step">Use the chart, then check your own numbers</h2>
      <p>Find your membership date, your last-birthday age, and your years. Read the factor. Then run the same facts in the <a href="${GROUP_4_CHART_CALCULATOR_HREF}">free Group 4 retirement chart calculator</a>. If you left before 45, use the <a href="${GROUP_4_CHART_DEFERRED_HREF}">deferred estimator</a>. If you want Options A, B, and C, break-even ages, Social Security and COLA projections, and a PDF you can take to a board appointment, the Complete Retirement Report is $39 after the free estimate. Confirm eligibility, service, classification, and the official figure with your retirement board before you pick a date.</p>
      <p><em>Sources: <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32/Section3" target="_blank" rel="noopener noreferrer">M.G.L. c. 32, § 3(2)(g)</a>; <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32/Section5" target="_blank" rel="noopener noreferrer">M.G.L. c. 32, § 5</a>; <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32/Section10" target="_blank" rel="noopener noreferrer">M.G.L. c. 32, § 10</a>; <a href="https://www.mass.gov/info-details/retirement-allowance" target="_blank" rel="noopener noreferrer">PERAC retirement allowance guide, members prior to April 2, 2012</a>; <a href="https://www.mass.gov/info-details/retirement-allowance-0" target="_blank" rel="noopener noreferrer">PERAC retirement allowance guide, members on or after April 2, 2012</a>; <a href="https://www.mass.gov/info-details/formulas-restrictions-and-variations" target="_blank" rel="noopener noreferrer">PERAC formulas, restrictions, and variations, Cases 7–9</a>; <a href="https://www.mass.gov/memorandum/perac-memo-4-2026-limits-under-section-23-of-chapter-131-of-the-acts-of-2010" target="_blank" rel="noopener noreferrer">PERAC Memo #4/2026</a>. If a figure here and a figure from your retirement board disagree, use theirs.</em></p>
    `,
  relatedPosts: [
    "massachusetts-retirement-groups-1-4-complete-guide",
    "is-option-c-worth-it-massachusetts",
    "massachusetts-pension-service-credit-buyback",
  ],
}
