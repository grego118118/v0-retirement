/**
 * SEO/AEO guide for generic and cross-system "vested" / "fully vested" intent.
 * Teacher-specific MTRS vesting lives at /blog/mtrs-vesting.
 * Facts follow MSRB, MTRS, PERAC, and M.G.L. c. 32 §§ 5 and 11.
 * The 1.5% Group 1 age-55 factor matches lib/pension-calculations.ts.
 */
export const VESTED_PENSION_CALCULATOR_HREF =
  "/calculator?utm_source=blog&utm_medium=internal&utm_campaign=vested-pension"

export const VESTED_PENSION_TEACHERS_HREF =
  "/teachers?utm_source=blog&utm_medium=internal&utm_campaign=vested-pension"

export const whatDoesVestedInPensionMeanPost = {
  id: "what-does-vested-in-pension-mean",
  title: "What Does Vested in a Pension Mean? (MA 10-Year Rule)",
  description:
    "Vested means a future pension right after you leave. Fully vested is that completed right. Massachusetts public pensions generally vest after 10 years.",
  date: "December 29, 2026",
  readTime: "12 min read",
  author: "Greg O",
  authorTitle: "Retirement Specialist",
  category: "Pension Basics",
  tags: [
    "what does vested in pension mean",
    "fully vested meaning",
    "vested pension",
    "deferred vested pension",
    "Massachusetts pension vesting",
    "10-year vesting",
    "PERAC",
  ],
  image: "/images/blog/what-does-vested-in-pension-mean.svg",
  faqs: [
    {
      question: "What does fully vested mean?",
      answer:
        "Fully vested means the vesting test is complete. You have the right to a future pension even if you leave the job, as long as you keep the contributions on deposit. In a Massachusetts public retirement system for Groups 1 and 2, that cliff is generally 10 years of creditable service. There is no partial vesting at five or eight years. Fully vested is not the same as eligible to start the monthly check.",
    },
    {
      question: "How many years to be vested in a Massachusetts pension?",
      answer:
        "For Group 1 and Group 2 members who joined after January 1, 1978, PERAC’s vesting page requires at least 10 years of service and accumulated payroll deductions still on deposit. M.G.L. c. 32, § 5 uses the same 10-year line: a Group 1 or Group 2 member who started on or after January 1, 1978 and has not completed 10 or more years is entitled to a return of accumulated deductions with interest, in lieu of a superannuation allowance. Group 4 has no minimum vesting requirement on PERAC’s page.",
    },
    {
      question: "Can you cash out a vested pension in Massachusetts?",
      answer:
        "You can request a refund of accumulated deductions plus the interest the rules allow. That refund is not a cash-out of the lifetime pension. The MSRB says a refund has 20% federal tax withheld, and taking it means losing all MSERS membership rights. A vested member who wants the future allowance leaves the funds on deposit and applies later, when the age rule is met.",
    },
    {
      question: "What is a deferred vested pension?",
      answer:
        "A deferred vested pension is the allowance a vested member can collect later, after leaving the job, if the contributions stay in the system. The MSRB says a vested member may leave contributions in the system and receive a state pension beginning at age 55 if hired before April 2, 2012, or at age 60 if hired on or after that date. MTRS Tier 1 can leave funds on account until 55; Tier 2 until 60.",
    },
    {
      question: "What happens to my pension if I leave before 10 years?",
      answer:
        "If you leave before 10 years of creditable service, you are not vested. M.G.L. c. 32, § 5 says a Group 1 or Group 2 member who started on or after January 1, 1978 and has not completed 10 or more years is entitled to a return of accumulated deductions with interest, in lieu of a superannuation allowance. You may take that refund or leave the funds on deposit if you may return. Leaving the money there does not create a pension by itself.",
    },
    {
      question: "Is a pension paid for life?",
      answer:
        "Yes, once a Massachusetts retirement allowance starts. PERAC says the allowance must be paid to the member in lifetime monthly payments. Option A pays the full allowance for as long as the member lives, and payments stop at death. Option C pays a reduced allowance for life, then a survivor allowance to the named beneficiary. A refund before retirement is a lump sum of contributions, not a lifetime pension.",
    },
  ],
  content: `
      <p><strong>Quick answer:</strong> Vested means you have earned a future pension even if you leave the job. Fully vested means that right is complete, with no partial share. Massachusetts public pensions generally vest after 10 years of creditable service, if your contributions stay on deposit.</p>
      <p>Look up your years, then run the same age, service, and salary in the <a href="${VESTED_PENSION_CALCULATOR_HREF}">free Massachusetts pension calculator</a>. MassPension (masspension.com) is an independent Massachusetts public-employee retirement planning tool. It is not a retirement board, and it is not affiliated with PERAC, the MSRB, the MTRS, or the Commonwealth. The board that holds your account calculates the official benefit.</p>

      <h2 id="what-does-vested-mean">What does “vested” mean in a pension?</h2>
      <p>In plain English, vested means the pension right survives leaving the job. PERAC’s official definition, on Mass.gov, says “vesting” is the term commonly used to signify the establishment of the right to a retirement allowance. Vested benefits are those benefits that do not depend upon the member remaining in service in order to be entitled to them. The official wording is on the <a href="https://www.mass.gov/info-details/vesting" target="_blank" rel="noopener noreferrer">Mass.gov/PERAC vesting page</a>.</p>
      <p>Read that against a paycheck. While you are working, contributions come out of your pay and sit in an annuity savings account. Vesting is the point at which leaving the job no longer erases the pension those years can support, as long as the money stays on deposit. You still have to meet the age and filing rules before a check can start. The right itself is what vesting names.</p>

      <h2 id="fully-vested">What does fully vested mean?</h2>
      <p>People search “fully vested meaning” because private plans often vest in pieces. A Massachusetts public pension does not work that way for Groups 1 and 2. Once you meet the 10-year test, you are vested. There is no schedule that gives you 20% at two years and 40% at four years. Fully vested, in this system, means the cliff has been reached.</p>
      <p>PERAC states the Group 1 and Group 2 test this way. A member who becomes a member of a public employee retirement system after January 1, 1978, who has at least 10 years of service, and whose accumulated payroll deductions are on deposit, may request a retirement allowance upon attaining age 60 in Group 1 or age 55 in Group 2. The deductions have to stay on deposit. A refund takes the account, and the vested right, with it.</p>

      <h3 id="group-4">Group 4 has no minimum vesting requirement</h3>
      <p>PERAC’s vesting page names one exception. There are no minimum vesting requirements for individuals in Group 4. The same page says a Group 4 member must be at least 55 to retire under Section 5 of Chapter 32, and must perform Group 4 duties for at least 12 months before retirement. Group 4 covers specified public-safety jobs. It is not the teacher group. If your title might be Group 4, confirm the classification with your retirement board before you treat the 10-year cliff as yours.</p>

      <h2 id="ten-year-cliff">How many years to be vested in a Massachusetts pension?</h2>
      <figure>
        <img src="/images/blog/ma-pension-vesting-milestones.svg" alt="Massachusetts pension vesting milestones: not vested under 10 years, vested at the 10-year cliff, eligible to retire, and RetirementPlus at 30 years, compared with partial vesting" width="800" height="1680" />
        <figcaption>Massachusetts Groups 1 and 2 vest at a 10-year cliff. Vesting, eligibility to retire, and RetirementPlus are separate tests.</figcaption>
      </figure>
      <p>For Groups 1 and 2, Massachusetts uses a cliff. Nine years and eleven months is not “almost vested” in the sense of a partial pension. <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32/Section5" target="_blank" rel="noopener noreferrer">M.G.L. c. 32, § 5(1)(m)</a> says a Group 1 or Group 2 member whose employment first commenced on or after January 1, 1978, and who has not completed ten or more years of creditable service, shall on termination be entitled to a return of accumulated deductions with interest. That return is in lieu of any superannuation retirement allowance.</p>
      <p>Creditable service is the count that matters. Regular membership service is the usual source. Some earlier work counts only if you purchase it. The <a href="/blog/creditable-service-guide-for-ma-state-employees">creditable service guide</a> covers purchases for state employees. Teachers have a separate MTRS purchase path, linked from the teacher guides.</p>
      <p>Part-time work can change the count. For MTRS membership service on or after July 9, 2010, the MTRS prorates part-time credit under 807 CMR 3.04. A half-time year is 0.50 year of service. Ten calendar years of half-time teaching are not automatically ten years of creditable service. Ask the board that holds your account how your own part-time years were credited before you treat yourself as vested.</p>

      <h2 id="before-vs-after">Leaving before 10 years vs. after 10 years</h2>
      <p>The table below uses the MSRB leaving-state-service page and the MTRS leaving-service page. Both systems use the same 10-year vesting line. The start age after vesting depends on membership date.</p>
      <table>
        <thead>
          <tr><th></th><th>Leave before 10 years</th><th>Leave after 10 years</th></tr>
        </thead>
        <tbody>
          <tr><td>Pension eligibility</td><td>Not vested. Groups 1 and 2 have no deferred superannuation allowance on that short record. Eligibility is limited to a refund of accumulated deductions plus statutory interest, unless you later return and finish the 10 years.</td><td>Vested, if the deductions stay on deposit. You may leave the funds in the system and apply later for a retirement allowance.</td></tr>
          <tr><td>Refund option</td><td>Available after termination. A refund or rollover returns contributions plus allowed interest and ends membership rights in that service.</td><td>Still available. Taking it ends the pension those years would support. A vested member who wants the future allowance leaves the funds on deposit.</td></tr>
          <tr><td>Interest on refund</td><td>For members who entered after January 1, 1984: a voluntary exit with fewer than 10 years earns 3% interest on total deductions. An involuntary exit earns regular interest. Members before January 1, 1984 receive regular interest. No interest accrues more than two years after separation if you later take a refund.</td><td>10 or more years, or an involuntary exit, earns regular interest. The two-year refund-interest cap still applies if you leave the funds on deposit and later withdraw them.</td></tr>
          <tr><td>When benefits can start: MSERS / state</td><td>No deferred pension on that short record.</td><td>MSRB: pension beginning at age 55 if hired before April 2, 2012 (Tier 1), or at age 60 if hired on or after April 2, 2012 (Tier 2).</td></tr>
          <tr><td>When benefits can start: MTRS</td><td>No deferred pension on that short record.</td><td>MTRS: Tier 1 (member before April 2, 2012) may leave funds on account until age 55, then apply. Tier 2 (member on or after April 2, 2012) may leave funds on account until age 60, then apply.</td></tr>
        </tbody>
      </table>
      <p>Sources: <a href="https://www.mass.gov/info-details/leaving-state-service-msrb" target="_blank" rel="noopener noreferrer">MSRB, “Leaving State Service”</a>; <a href="https://mtrs.state.ma.us/service/leaving-mtrs-service-prior-retirement/" target="_blank" rel="noopener noreferrer">MTRS, “Leaving MTRS service prior to retirement”</a>; <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32/Section11" target="_blank" rel="noopener noreferrer">M.G.L. c. 32, § 11</a>.</p>

      <h2 id="leave-before-10">What happens to my pension if I leave before 10 years?</h2>
      <p>You have a choice about the account. You can take a refund, including a rollover to a qualified plan. You can also leave the accumulated deductions on deposit.</p>
      <ul>
        <li><strong>Refund or rollover.</strong> PERAC describes a refund as a lump-sum return of accumulated total deductions plus accrued interest. The MSRB says a refund has 20% deducted for federal taxes, and that taking a refund means you lose all rights associated with MSERS membership. If you later return to Massachusetts public service, repayment of the refund plus interest is optional, and a new membership date can bring a new set of rules.</li>
        <li><strong>Leave the funds on deposit.</strong> The MSRB says that if you are not yet vested but believe you will return to state service, you can leave your contributions in the system. Benefits of leaving the money there include protecting your contribution rate from future increases and no loss of state service. Leaving the money there does not create a pension by itself if you never reach 10 years.</li>
      </ul>
      <p>Interest on a later refund is limited. PERAC says that if you keep the account after you resign, the interest payable on a later refund is limited to the interest that accrues during the first two years after resignation. The MSRB states the same two-year stop. A voluntary termination with fewer than 10 years, for a member who entered after January 1, 1984, pays 3% interest on total deductions. Ten or more years, or an involuntary exit, pays regular interest.</p>

      <h2 id="worked-example">Worked dollar examples, labeled as illustrations</h2>
      <p>These figures are illustrations. They are not your account balance, and they are not an official board calculation.</p>
      <h3 id="refund-example">Illustrative refund: $60,000 on deposit, voluntary exit, 8 years</h3>
      <p>Assume a member who entered after January 1, 1984 leaves voluntarily with 8 years of creditable service and $60,000 in accumulated deductions. The MSRB schedule credits 3% interest on total deductions. Three percent of $60,000 is $1,800. The illustrative refund before tax is $61,800. The MSRB says 20% is deducted for federal taxes on a refund. Twenty percent of $61,800 is $12,360, so the illustrative cash after that withholding is $49,440. A rollover to a qualified account is the path the MSRB describes when a member wants to avoid taking the cash refund. Confirm withholding, penalties, and the actual interest with the board and a tax advisor.</p>
      <p>If the same member had 10 or more years, or left involuntarily, the MSRB credits regular interest instead of 3%. Regular interest is the rate PERAC sets annually with the Commissioner of Banks and credits to the annuity savings account. This page does not invent a regular-interest dollar amount, because that rate is not a fixed 3%.</p>
      <h3 id="deferred-example">Illustrative deferred pension: Group 1, Tier 1, 10 years, age 55</h3>
      <p>The Option A formula this site uses is average salary × years of creditable service × the age factor. For a Group 1 member who joined before April 2, 2012, PERAC’s pre-April 2, 2012 benefit-rate chart lists 1.5% at age 55. The same 1.5% factor is the Group 1, age-55 value in this site’s calculation tables. An illustrative vested member with 10 years and a $70,000 average salary, applying at 55, produces:</p>
      <p><strong>1.5% × 10 × $70,000 = $10,500 a year</strong>, or $875 a month, before Option B or Option C reductions. That is a planning illustration. The board uses your actual average, completed months of service, group, and membership date. A Group 1 member who joined on or after April 2, 2012 generally cannot start at 55; the MSRB start age for that hire date is 60, and the age-factor table is different. Put your own numbers in the <a href="${VESTED_PENSION_CALCULATOR_HREF}">Massachusetts pension calculator</a>.</p>

      <h2 id="leave-after-10">What is a deferred vested pension?</h2>
      <p>After 10 years, with the deductions still on deposit, you are vested. You can still take a refund. Doing that gives up the retirement allowance those years would support. The other path is a deferred vested pension: leave the funds on deposit and apply later, when you meet the age rule for your membership date.</p>
      <p>The MSRB leaving-state-service page says that if you leave after you are vested, you may leave your retirement contributions in the system and receive a state pension beginning at age 55 if you were hired before April 2, 2012, and beginning at age 60 if you were hired on or after April 2, 2012. PERAC’s vesting page still ties a later Group 1 request to age 60 and a Group 2 request to age 55. Confirm the start age for your group and hire date with the board that holds the account.</p>
      <p>M.G.L. c. 32, § 10 is the statute behind a deferred allowance after a resignation. A member with 10 or more years who leaves the accumulated deductions in the annuity savings fund has a right, at the age the statute sets, to apply for the allowance. The service used is the service credited on the date employment ended. Later birthdays can change the age factor. They do not add years of service you did not earn. The <a href="/resources/benefit-factors">benefit factor tables</a> show how age changes the percentage once you are eligible.</p>

      <h2 id="mtrs">Massachusetts teachers: same 10-year cliff, MTRS start ages</h2>
      <p>This page owns the generic and cross-system meaning of vested, fully vested, and deferred vested. Teacher-specific MTRS vesting, RetirementPlus, part-time credit, and buybacks are on the <a href="/blog/mtrs-vesting">MTRS vesting guide</a>.</p>
      <p>The MTRS leaving-service page uses the same 10-year rule. If you leave with at least 10 years of creditable service, a Tier 1 member (membership before April 2, 2012) under 55 may leave funds on account until 55 and then apply. A Tier 2 member (membership on or after April 2, 2012) under 60 may leave funds on account until 60 and then apply. The same 3% versus regular-interest rule applies. Members before January 1, 1984 get regular interest. If you return to a Massachusetts contributory system with funds left on account, you keep your old contribution rate.</p>
      <p>If you teach, run the years and age in the <a href="${VESTED_PENSION_TEACHERS_HREF}">Massachusetts teacher retirement calculator</a>. The <a href="/blog/mtrs-retirement-chart">MTRS retirement chart</a> is the teacher age-factor table.</p>

      <h2 id="cash-out">Can you cash out a vested pension in Massachusetts?</h2>
      <p>You can cash out the annuity savings account. You cannot cash out the lifetime pension as a lump-sum substitute for the monthly allowance. A refund pays accumulated deductions plus the interest the rules allow. The MSRB withholds 20% for federal taxes on a refund, and taking the refund means losing all MSERS membership rights. PERAC says retirees already receiving an allowance cannot request a refund, because those deductions are being used to provide part of the allowance. If you are vested and want the pension, leave the funds on deposit.</p>

      <h2 id="paid-for-life">Is a pension paid for life?</h2>
      <p>Yes, once the allowance starts. PERAC’s options page says the retirement allowance must be paid to the member in lifetime monthly payments. Option A pays the full allowance for as long as the member lives, and payments stop at death. Option B pays a reduced lifetime allowance and may pay a remaining annuity balance to a beneficiary. Option C pays a reduced lifetime allowance, then a survivor allowance. A deferred vested pension is still a lifetime allowance after it starts. It is not a lump-sum cash-out.</p>

      <h2 id="vested-vs-not">Vested vs. not vested</h2>
      <p>The practical difference is the right to a future pension, and what a refund does to that right.</p>
      <table>
        <thead>
          <tr><th></th><th>Not vested</th><th>Vested</th></tr>
        </thead>
        <tbody>
          <tr><td>Service at leaving</td><td>Fewer than 10 years of creditable service, for Groups 1 and 2</td><td>At least 10 years of creditable service, and the deductions still on deposit. Group 4 has no minimum vesting requirement.</td></tr>
          <tr><td>Right to a future pension</td><td>No superannuation allowance on that short record. Chapter 32 limits the member to a refund plus statutory interest.</td><td>Yes, if the funds stay on deposit. You apply later, when you meet the age rule for your group, hire date, or teacher tier.</td></tr>
          <tr><td>Refund or rollover</td><td>Available after termination. It returns contributions plus the interest the rules allow, and it ends membership rights in that service.</td><td>Still available, and still ends the pension right. A vested member who wants the future allowance leaves the funds on deposit instead.</td></tr>
        </tbody>
      </table>

      <h2 id="milestones">Vested, eligible to retire, and RetirementPlus</h2>
      <p>These four labels get mixed together. They are different tests.</p>
      <table>
        <thead>
          <tr><th>Milestone</th><th>What it means</th><th>What it does not mean</th></tr>
        </thead>
        <tbody>
          <tr><td>Not vested</td><td>Under 10 years of creditable service in Group 1 or Group 2. The account can be refunded. A pension allowance is not payable on that record.</td><td>It does not mean the contributions disappear. You can take them, or leave them on deposit if you may return.</td></tr>
          <tr><td>Vested at 10 years</td><td>The right to a future retirement allowance is established, if the deductions stay on deposit.</td><td>It does not start the monthly check. Age and an application still matter.</td></tr>
          <tr><td>Eligible to retire</td><td>You meet the superannuation test for your group and membership date. MSRB: age 55 if hired before April 2, 2012, or age 60 if hired on or after that date, after vesting. Teachers use MTRS tier rules, including 20 years at any age for Tier 1.</td><td>Eligibility is not the same as the largest percentage. Age factors and the salary average still set the dollars. See the <a href="/blog/mtrs-retirement-chart">MTRS retirement chart</a> for teacher factors.</td></tr>
          <tr><td>RetirementPlus at 30 years</td><td>For participating Massachusetts teachers: at least 30 years of creditable service, including at least 20 years of membership service with the MTRS or the Boston Retirement System as a teacher.</td><td>RetirementPlus does not replace the 10-year vesting rule. A teacher can be vested, and even eligible to retire, without the 30-year add-on.</td></tr>
        </tbody>
      </table>
      <p>State and municipal employees do not have RetirementPlus. That 30-year milestone is an MTRS enhanced-benefit test. If you are in a state or municipal system, use the <a href="${VESTED_PENSION_CALCULATOR_HREF}">Group 1–4 calculator</a>. Both calculators are planning estimates.</p>

      <h2 id="private-plans">Private 401(k) and pension schedules are a different system</h2>
      <p>A private employer’s 401(k) or pension can vest on a graded schedule or a cliff the plan document sets, often over a shorter period than 10 years, and often only for the employer’s contributions. Your own 401(k) deferrals are generally yours immediately. Massachusetts public pensions follow Chapter 32 and the retirement board’s rules. The 10-year public-pension cliff is not a 401(k) vesting schedule, and a private plan’s “fully vested” label does not describe an MTRS or state-employee record. If you have both, read each plan on its own terms. Whether a pension is “better” than a 401(k) depends on the plan, the years, and whether you stay long enough to vest. This page does not rank the two products.</p>

      <h2 id="faq-fully-vested">What does fully vested mean?</h2>
      <p>Fully vested means the vesting test is complete. You can leave the job and still have a future pension, if the contributions stay on deposit. In Massachusetts Groups 1 and 2, that cliff is generally 10 years of creditable service. There is no partial vesting. Fully vested is not the same as eligible to start the check.</p>

      <h2 id="faq-years">How many years to be vested in a Massachusetts pension?</h2>
      <p>Generally 10 years of creditable service for Group 1 and Group 2 members who joined after January 1, 1978, with the deductions still on deposit. PERAC’s vesting page and M.G.L. c. 32, § 5 use that 10-year line. Group 4 has no minimum vesting requirement, and still has its own age and 12-month duty rules for retirement.</p>

      <h2 id="faq-cash-out">Can you cash out a vested pension in Massachusetts?</h2>
      <p>You can take a refund of accumulated deductions plus allowed interest. That is a cash-out of the account, not of the lifetime pension. The MSRB withholds 20% federal tax on a refund, and the refund ends membership rights. A vested member who wants the allowance leaves the funds on deposit.</p>

      <h2 id="faq-deferred">What is a deferred vested pension?</h2>
      <p>It is the later allowance a vested member can collect after leaving, if the funds stay in the system. MSRB: age 55 if hired before April 2, 2012, or age 60 if hired on or after that date. MTRS: age 55 in Tier 1, or age 60 in Tier 2.</p>

      <h2 id="faq-before-10">What happens to my pension if I leave before 10 years?</h2>
      <p>You are not vested. Chapter 32 gives a refund of accumulated deductions with interest, in lieu of a superannuation allowance. You may leave the funds on deposit if you may return. A voluntary exit with fewer than 10 years, for a member who entered after January 1, 1984, earns 3% interest on a refund.</p>

      <h2 id="faq-for-life">Is a pension paid for life?</h2>
      <p>Yes. PERAC says the retirement allowance must be paid in lifetime monthly payments. Option A pays the member for life. Option C can continue a survivor allowance after the member’s death. A refund before retirement is not a lifetime pension.</p>

      <h2 id="next-step">Check the years, then estimate the allowance</h2>
      <p>Confirm your creditable service with the board that holds your account. Then run the same age, years, and salary in the <a href="${VESTED_PENSION_CALCULATOR_HREF}">free Massachusetts pension calculator</a>. If you are a teacher, start with the <a href="/blog/mtrs-vesting">MTRS vesting guide</a>, then the <a href="${VESTED_PENSION_TEACHERS_HREF}">teacher calculator</a>. If you want a PDF for a board appointment after you run an estimate, the <a href="${VESTED_PENSION_CALCULATOR_HREF}">$39 Complete Retirement Report</a> is available from the calculator results. Confirm vesting, service, and eligibility with PERAC’s published rules and with your own retirement board before you resign or take a refund.</p>
      <p><em>Sources: <a href="https://www.mass.gov/info-details/vesting" target="_blank" rel="noopener noreferrer">Mass.gov/PERAC, “Vesting”</a>; <a href="https://www.mass.gov/info-details/leaving-state-service-msrb" target="_blank" rel="noopener noreferrer">MSRB, “Leaving State Service”</a>; <a href="https://mtrs.state.ma.us/service/leaving-mtrs-service-prior-retirement/" target="_blank" rel="noopener noreferrer">MTRS, “Leaving MTRS service prior to retirement”</a>; <a href="https://www.mass.gov/info-details/refunds" target="_blank" rel="noopener noreferrer">Mass.gov/PERAC, “Refunds”</a>; <a href="https://www.mass.gov/info-details/options-for-retirees" target="_blank" rel="noopener noreferrer">Mass.gov/PERAC, “Options for Retirees”</a>; <a href="https://www.mass.gov/info-details/retirement-allowance" target="_blank" rel="noopener noreferrer">Mass.gov/PERAC, retirement allowance chart for members prior to April 2, 2012</a>; <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32/Section5" target="_blank" rel="noopener noreferrer">M.G.L. c. 32, § 5</a>; <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32/Section11" target="_blank" rel="noopener noreferrer">M.G.L. c. 32, § 11</a>; <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32/Section10" target="_blank" rel="noopener noreferrer">M.G.L. c. 32, § 10</a>. If a figure here and a figure from your retirement board disagree, use the board’s figure.</em></p>
    `,
  relatedPosts: [
    "mtrs-vesting",
    "mtrs-retirement-chart",
    "creditable-service-guide-for-ma-state-employees",
  ],
}
