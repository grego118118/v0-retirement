/**
 * SEO/AEO guide targeting "massachusetts retirement age",
 * "what is the retirement age in massachusetts", "retirement age in massachusetts",
 * and "massachusetts early retirement". Age factors match lib/pension-calculations.ts.
 * Eligibility, vesting, mandatory retirement, and Group 3 rules follow M.G.L. c. 32
 * and PERAC / MTRS / MSRB published guides.
 */
export const MA_RETIREMENT_AGE_CALCULATOR_HREF =
  "/calculator?utm_source=blog&utm_medium=organic&utm_campaign=ma_retirement_age"

export const MA_RETIREMENT_AGE_TEACHERS_HREF =
  "/teachers?utm_source=blog&utm_medium=organic&utm_campaign=ma_retirement_age"

export const massachusettsRetirementAgePost = {
  id: "massachusetts-retirement-age",
  title: "What Is the Retirement Age in Massachusetts? Groups 1–4 and Early Retirement",
  description:
    "What is the retirement age in Massachusetts? Group 1–4 and MTRS minimum ages, pre- and post-April 2, 2012 rules, early retirement, age factors, and worked Option A examples.",
  date: "December 24, 2026",
  readTime: "14 min read",
  author: "Greg O",
  authorTitle: "Retirement Specialist",
  category: "Planning",
  tags: [
    "massachusetts retirement age",
    "what is the retirement age in massachusetts",
    "retirement age in massachusetts",
    "massachusetts early retirement",
    "Group 1 retirement age",
    "M.G.L. c. 32",
    "early retirement",
  ],
  image: "/images/blog/default-blog-image.svg",
  faqs: [
    {
      question: "What is the retirement age in Massachusetts?",
      answer:
        "There is no single Massachusetts retirement age. For most Group 1 public employees and MTRS teachers who joined before April 2, 2012, superannuation can start at age 55 with 10 or more years of creditable service, or at any age with 20 or more years. Membership on or after April 2, 2012 generally requires age 60 with 10 or more years for Group 1 and MTRS. Group 2 is generally age 55. Group 4 is age 55, or any age with 20 years before April 2, 2012, or age 50 with 10 years on or after that date. Group 3 State Police follow a separate 20-year rule.",
    },
    {
      question: "What is the Massachusetts early retirement age?",
      answer:
        "Massachusetts early retirement is the first age at which your group and membership date allow a superannuation allowance, which is often younger than the age that pays the 2.5% maximum factor. Before April 2, 2012, Groups 1, 2, and 4 can generally retire at any age with 20 or more years of creditable service. On or after that date, the 20-year any-age path is gone: Group 1 starts at 60, Group 2 at 55, and Group 4 at 50 with 10 or more years, or at 55 in service.",
    },
    {
      question: "Can I retire at 55 in Massachusetts?",
      answer:
        "Yes, if your group and membership date allow it. Group 1 and MTRS members who joined before April 2, 2012 can retire at 55 with 10 or more years, at a 1.5% age factor. Group 2 can generally retire at 55 in either membership period. Group 4 members who joined before April 2, 2012 already earn the 2.5% maximum at 55. Group 1 and MTRS members who joined on or after April 2, 2012 generally cannot start superannuation at 55; their minimum age is 60.",
    },
    {
      question: "What is the maximum-factor retirement age in Massachusetts?",
      answer:
        "The 2.5% maximum age factor arrives at different ages by group and membership date. Before April 2, 2012: Group 1 and MTRS at 65, Group 2 at 60, Group 4 at 55. On or after April 2, 2012: Group 1 and MTRS at 67, Group 2 at 62, Group 4 at 57. The Option A percentage still stops at 80% of average regular compensation.",
    },
    {
      question: "Is there a mandatory retirement age for Massachusetts public employees?",
      answer:
        "Group 1 has no general mandatory retirement age. Uniformed Group 4 police officers, firefighters, and correction officers generally must retire on the last day of the month in which they turn 65, under the maximum-age definition in M.G.L. c. 32 and Chapter 415 of the Acts of 1987. Most other Group 2 and Group 4 members may continue after 65. Confirm your title with the retirement board.",
    },
    {
      question: "What happens if I leave Massachusetts public service before retirement age?",
      answer:
        "If you are vested, generally after 10 years of creditable service, you can leave your accumulated deductions on deposit and collect a deferred allowance when you reach the minimum age for your group and membership date. A refund ends membership. Group 4 has no minimum vesting requirement on PERAC’s vesting page, but a Group 4 superannuation allowance still has an age test. Confirm vesting, service, and the start date with the board before you resign.",
    },
    {
      question: "Where can I estimate my own Massachusetts pension by retirement age?",
      answer:
        "Use the free calculator at masspension.com/calculator for Groups 1, 2, and 4, or the teacher calculator at masspension.com/teachers for MTRS. Both apply the same pre-2012 and post-2012 age factors and the 80% cap. The official allowance is the one your retirement board or the MTRS calculates. An optional $39 Complete Retirement Report PDF is available after you run the free estimate.",
    },
  ],
  content: `
      <p><strong>Quick answer:</strong> What is the retirement age in Massachusetts? It depends on your retirement group and the date you became a member of a Massachusetts public retirement system. Before April 2, 2012, most Group 1 employees and MTRS teachers can retire at <strong>age 55 with 10+ years</strong> of creditable service, or at <strong>any age with 20+ years</strong>. On or after April 2, 2012, Group 1 and MTRS generally need <strong>age 60 with 10+ years</strong>, and the 20-year any-age path is gone. Group 2 is generally <strong>age 55</strong>. Group 4 is <strong>age 55</strong>, or any age with 20+ years before April 2, 2012, or <strong>age 50 with 10+ years</strong> on or after that date. Group 3 State Police can elect retirement after <strong>20 years</strong> of State Police service. The age that lets you start the pension is often younger than the age that pays the 2.5% maximum factor.</p>
      <p>Look up your group and membership date below, then run the same age, years, and average in the <a href="${MA_RETIREMENT_AGE_CALCULATOR_HREF}">free Massachusetts pension calculator</a>. Teachers should use the <a href="${MA_RETIREMENT_AGE_TEACHERS_HREF}">MTRS teacher calculator</a>. These ages and factors match M.G.L. c. 32, PERAC’s published guides, and the calculation constants this site uses. Your retirement board still calculates the official allowance.</p>

      <h2 id="minimum-and-maximum-ages">Minimum and maximum-factor retirement ages by group and tier</h2>
      <p>Massachusetts classifies public employees in Groups 1 through 4 under <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32/Section3" target="_blank" rel="noopener noreferrer">M.G.L. c. 32, § 3</a>. Your retirement board assigns the group from the position you hold. Membership before April 2, 2012 uses a 3-year salary average. Membership on or after that date uses a 5-year average. The board uses your age on your last birthday.</p>
      <table>
        <thead>
          <tr>
            <th>Group</th>
            <th>Before April 2, 2012</th>
            <th>On or after April 2, 2012</th>
            <th>2.5% maximum factor</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Group 1 — general public employees</td>
            <td>Age 55 with 10+ years, or any age with 20+ years. 3-year salary average.</td>
            <td>Age 60 with 10+ years. The 20-year any-age rule is eliminated. 5-year salary average.</td>
            <td>Age 65 before April 2, 2012; age 67 on or after that date.</td>
          </tr>
          <tr>
            <td>MTRS — Massachusetts public school teachers</td>
            <td>Tier 1: age 55 with 10+ years, or any age with 20+ years. 3-year average.</td>
            <td>Tier 2: age 60 with 10+ years. 5-year average.</td>
            <td>Age 65 in Tier 1; age 67 in Tier 2.</td>
          </tr>
          <tr>
            <td>Group 2 — probation and court officers, certain direct-care mental health and correctional roles</td>
            <td>Age 55 with 10+ years, or any age with 20+ years. 12-month Group 2 duty rule.</td>
            <td>Age 55 with 10+ years. 12-month Group 2 duty rule.</td>
            <td>Age 60 before April 2, 2012; age 62 on or after that date.</td>
          </tr>
          <tr>
            <td>Group 3 — Massachusetts State Police</td>
            <td>20 years of State Police service. Separate formula under M.G.L. c. 32, § 26(3).</td>
            <td>20 years of State Police service. Separate post-2012 State Police schedule.</td>
            <td>Not the Group 1/2/4 age-factor tables. Ask the State Board of Retirement.</td>
          </tr>
          <tr>
            <td>Group 4 — municipal police, firefighters, certain corrections and parole</td>
            <td>Age 55, or any age with 20+ years. 12-month Group 4 duty rule.</td>
            <td>Age 50 with 10+ years, or age 55 in service. 12-month Group 4 duty rule.</td>
            <td>Age 55 before April 2, 2012; age 57 on or after that date.</td>
          </tr>
        </tbody>
      </table>
      <p>PERAC’s superannuation form also lists Group 4 at age 55 with any amount of creditable service, subject to certain minimums. Confirm your own path with the board. To use the Group 2 or Group 4 allowance calculation, PERAC requires that you actively performed those duties for at least 12 months immediately before termination or retirement. The statute applies that 12-consecutive-month test to members who entered service before April 2, 2012.</p>
      <p>The Option A superannuation allowance cannot exceed <strong>80%</strong> of average annual regular compensation under <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32/Section5" target="_blank" rel="noopener noreferrer">M.G.L. c. 32, § 5(2)(c)</a>. At the 2.5% maximum factor, 32 years × 2.5% = 80%. A qualifying veteran’s benefit of $15 per year of creditable service, up to $300 a year, is added on top of that maximum under § 5(2)(b).</p>
      <p>Teachers are Group 1 members of the MTRS, with the same age-factor tables and an extra RetirementPlus track. If you participate, retire with at least 30 years of creditable service, and have at least 20 years of teaching, RetirementPlus adds 2% for each full year over 24 in Tier 1, or over 23 in Tier 2. The combined percentage still stops at 80%. The year-by-year teacher tables are in the <a href="/blog/mtrs-retirement-chart">MTRS retirement chart</a>.</p>
      <p>The broader classification picture is in the <a href="/blog/massachusetts-retirement-groups-1-4-complete-guide">Massachusetts retirement groups 1–4 guide</a>. Group 4 police, firefighters, and corrections members can look up every row in the <a href="/blog/massachusetts-group-4-retirement-chart">Massachusetts Group 4 retirement chart</a>.</p>

      <h2 id="age-factors">Pre-2012 vs. post-2012 age factors</h2>
      <p>Your Option A percentage is the age factor for your last birthday, multiplied by years and full months of creditable service. Membership on or after April 2, 2012 uses two tables: one for fewer than 30 years, and one for 30 or more years. Both post-2012 columns reach 2.5% at the same maximum-factor age. These figures match PERAC’s published charts and the calculation constants this site uses.</p>

      <h3 id="group-1-factors">Group 1 and MTRS age factors</h3>
      <table>
        <thead>
          <tr>
            <th>Age on last birthday</th>
            <th>Before April 2, 2012</th>
            <th>On or after April 2, 2012, fewer than 30 years</th>
            <th>On or after April 2, 2012, 30 or more years</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>55</td><td>1.5%</td><td>Not eligible</td><td>Not eligible</td></tr>
          <tr><td>56</td><td>1.6%</td><td>Not eligible</td><td>Not eligible</td></tr>
          <tr><td>57</td><td>1.7%</td><td>Not eligible</td><td>Not eligible</td></tr>
          <tr><td>58</td><td>1.8%</td><td>Not eligible</td><td>Not eligible</td></tr>
          <tr><td>59</td><td>1.9%</td><td>Not eligible</td><td>Not eligible</td></tr>
          <tr><td>60</td><td>2.0%</td><td>1.45%</td><td>1.625%</td></tr>
          <tr><td>61</td><td>2.1%</td><td>1.60%</td><td>1.750%</td></tr>
          <tr><td>62</td><td>2.2%</td><td>1.75%</td><td>1.875%</td></tr>
          <tr><td>63</td><td>2.3%</td><td>1.90%</td><td>2.000%</td></tr>
          <tr><td>64</td><td>2.4%</td><td>2.05%</td><td>2.125%</td></tr>
          <tr><td>65</td><td>2.5%</td><td>2.20%</td><td>2.250%</td></tr>
          <tr><td>66</td><td>2.5%</td><td>2.35%</td><td>2.375%</td></tr>
          <tr><td>67 and older</td><td>2.5%</td><td>2.50%</td><td>2.500%</td></tr>
        </tbody>
      </table>
      <p>Before April 2, 2012, a Group 1 member with 20 or more years can start before 55. The factor is 1.5% at 55, minus 0.1 percentage point for each year the last birthday is under 55. This site’s calculator asks for a board estimate below age 41 on that path.</p>

      <h3 id="group-2-factors">Group 2 age factors</h3>
      <table>
        <thead>
          <tr>
            <th>Age on last birthday</th>
            <th>Before April 2, 2012</th>
            <th>On or after April 2, 2012, fewer than 30 years</th>
            <th>On or after April 2, 2012, 30 or more years</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>55</td><td>2.0%</td><td>1.45%</td><td>1.625%</td></tr>
          <tr><td>56</td><td>2.1%</td><td>1.60%</td><td>1.750%</td></tr>
          <tr><td>57</td><td>2.2%</td><td>1.75%</td><td>1.875%</td></tr>
          <tr><td>58</td><td>2.3%</td><td>1.90%</td><td>2.000%</td></tr>
          <tr><td>59</td><td>2.4%</td><td>2.05%</td><td>2.125%</td></tr>
          <tr><td>60</td><td>2.5%</td><td>2.20%</td><td>2.250%</td></tr>
          <tr><td>61</td><td>2.5%</td><td>2.35%</td><td>2.375%</td></tr>
          <tr><td>62 and older</td><td>2.5%</td><td>2.50%</td><td>2.500%</td></tr>
        </tbody>
      </table>

      <h3 id="group-4-factors">Group 4 age factors</h3>
      <table>
        <thead>
          <tr>
            <th>Age on last birthday</th>
            <th>Before April 2, 2012</th>
            <th>On or after April 2, 2012, fewer than 30 years</th>
            <th>On or after April 2, 2012, 30 or more years</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>50</td><td>2.0%</td><td>1.45%</td><td>1.625%</td></tr>
          <tr><td>51</td><td>2.1%</td><td>1.60%</td><td>1.750%</td></tr>
          <tr><td>52</td><td>2.2%</td><td>1.75%</td><td>1.875%</td></tr>
          <tr><td>53</td><td>2.3%</td><td>1.90%</td><td>2.000%</td></tr>
          <tr><td>54</td><td>2.4%</td><td>2.05%</td><td>2.125%</td></tr>
          <tr><td>55</td><td>2.5%</td><td>2.20%</td><td>2.250%</td></tr>
          <tr><td>56</td><td>2.5%</td><td>2.35%</td><td>2.375%</td></tr>
          <tr><td>57 and older</td><td>2.5%</td><td>2.50%</td><td>2.500%</td></tr>
        </tbody>
      </table>
      <p>Before April 2, 2012, Group 4 ages 45 through 49 earn 1.5% through 1.9% when the 20-year path applies. A Group 4 member who leaves before age 45 has a separate deferred rule, covered in the Group 4 chart.</p>

      <h2 id="worked-examples">Worked dollar examples, labeled as examples</h2>
      <p>These are not real members. The salaries are round so the arithmetic is easy to check. All figures are Option A, before a veteran’s benefit. Monthly amounts are the annual allowance divided by 12.</p>

      <h3 id="example-group-1-pre-2012">Group 1 before April 2, 2012: $85,000 three-year average, 30 years</h3>
      <table>
        <thead>
          <tr><th>Age</th><th>Factor × years</th><th>Annual Option A</th><th>Monthly</th></tr>
        </thead>
        <tbody>
          <tr><td>60</td><td>2.0% × 30 = 60%</td><td>$51,000</td><td>$4,250</td></tr>
          <tr><td>65</td><td>2.5% × 30 = 75%</td><td>$63,750</td><td>$5,312.50</td></tr>
        </tbody>
      </table>
      <p>Waiting from 60 to 65 on these facts raises the allowance by <strong>$12,750 a year</strong>.</p>

      <h3 id="example-group-1-post-2012">Group 1 on or after April 2, 2012: $85,000 five-year average, 25 years</h3>
      <table>
        <thead>
          <tr><th>Age</th><th>Factor × years</th><th>Annual Option A</th><th>Monthly</th></tr>
        </thead>
        <tbody>
          <tr><td>60</td><td>1.45% × 25 = 36.25%</td><td>$30,812.50</td><td>$2,567.71</td></tr>
          <tr><td>65</td><td>2.20% × 25 = 55.0%</td><td>$46,750</td><td>$3,895.83</td></tr>
          <tr><td>67</td><td>2.50% × 25 = 62.5%</td><td>$53,125</td><td>$4,427.08</td></tr>
        </tbody>
      </table>
      <p>The 30-year table is a separate column. At age 62, the factor is 1.75% with fewer than 30 years, or 1.875% with 30 or more years. On the same $85,000 average, 25 years at 1.75% is $37,187.50 a year; 30 years at 1.875% is $47,812.50 a year.</p>

      <h3 id="example-group-4-post-2012">Group 4 on or after April 2, 2012: $110,000 five-year average, 28 years</h3>
      <table>
        <thead>
          <tr><th>Age</th><th>Factor × years</th><th>Annual Option A</th><th>Monthly</th></tr>
        </thead>
        <tbody>
          <tr><td>50</td><td>1.45% × 28 = 40.6%</td><td>$44,660</td><td>$3,721.67</td></tr>
          <tr><td>55</td><td>2.20% × 28 = 61.6%</td><td>$67,760</td><td>$5,646.67</td></tr>
          <tr><td>57</td><td>2.50% × 28 = 70.0%</td><td>$77,000</td><td>$6,416.67</td></tr>
        </tbody>
      </table>
      <p>On these facts, waiting from 50 to 57 raises the allowance from $44,660 to $77,000 a year. Put your own age, years, and average into the <a href="${MA_RETIREMENT_AGE_CALCULATOR_HREF}">Massachusetts pension calculator</a>. Treat the result as a planning estimate.</p>

      <h2 id="early-deferred-mandatory">Early retirement, deferred retirement, pro-rating, and mandatory retirement</h2>
      <p>Massachusetts early retirement is the first date your group and membership date allow a superannuation allowance. It is a legal start date, and the age factor on that date is usually below 2.5%. A Group 1 member who joined before April 2, 2012 can start at 55, or earlier with 20 years, and still earn a larger percentage by waiting toward 65. A Group 1 member who joined on or after April 2, 2012 cannot use that 55-or-20-year path.</p>
      <ul>
        <li><strong>10-year vesting:</strong> PERAC treats vesting as the right to a future retirement allowance. For Group 1 and Group 2 members who joined after January 1, 1978, that generally means at least 10 years of creditable service with the accumulated deductions left on deposit. If you leave before the minimum retirement age, you can keep the account in the system and collect later, when you reach the age your group and membership date require. A refund of accumulated deductions ends membership. The general definition is in <a href="/blog/what-does-vested-in-pension-mean">what vested in a pension means</a>.</li>
        <li><strong>Deferred start age:</strong> a vested Group 1 member who joined on or after April 2, 2012 generally starts the deferred allowance at 60. A vested Group 1 member who joined before that date generally starts at 55, unless an earlier 20-year path applies. Group 2 deferred starts are generally at 55. Confirm the start date with the board; Group 4 deferred cases have extra rules if service ends before 45.</li>
        <li><strong>Multi-group pro-rating:</strong> Chapter 176 of the Acts of 2011 added pro-rating to M.G.L. c. 32, § 5(2)(a) for members with service in more than one group. Each group’s years use that group’s age factor at the retirement age, then the pieces are added. Pro-rating is mandatory for members who joined on or after April 2, 2012. Members who were already active on that date may elect it. PERAC Memo #29/2012 is the board calculation guide.</li>
        <li><strong>Mandatory retirement:</strong> PERAC states that Group 1 has no mandatory retirement age. Uniformed Group 4 police officers, firefighters, and correction officers generally face age 65 mandatory retirement under the maximum-age definition in M.G.L. c. 32 and Chapter 415 of the Acts of 1987. Most other Group 2 and Group 4 titles may continue after 65. Group 3 State Police have a separate maximum age. Ask the board at least four months before a 65th birthday if your title is close to that line.</li>
      </ul>
      <p>Group 3 is Massachusetts State Police only. Under <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32/Section26" target="_blank" rel="noopener noreferrer">M.G.L. c. 32, § 26(3)</a>, a Group 3 member with at least 20 years of State Police service may elect to retire. The allowance uses a State Police formula, including a 12-month compensation average, rather than the Group 1/2/4 age-factor tables. State Police members should use the official schedules from the Massachusetts State Retirement Board.</p>
      <p>Teachers choosing a date, rather than only the legal minimum, can use <a href="/blog/when-should-a-massachusetts-teacher-retire">when a Massachusetts teacher should retire</a>.</p>

      <h2 id="options-abc">Option A, Option B, and Option C after you pick an age</h2>
      <p>The age factor produces the Option A percentage. Chapter 32 then lets you choose one of three options.</p>
      <ul>
        <li><strong>Option A</strong> pays the full allowance from the tables above. Payments stop at your death. There is no continuing survivor pension.</li>
        <li><strong>Option B</strong> pays a reduced allowance. If you die before the annuity account is depleted, the remaining balance goes to your beneficiary as a lump sum.</li>
        <li><strong>Option C</strong> pays a reduced allowance. After you die, the named beneficiary receives a continuing survivor pension.</li>
      </ul>
      <p>If you want Options A, B, and C side by side for your own numbers, including break-even ages and Social Security and COLA projections, run the calculator and, if you want a board-ready PDF, the optional <a href="${MA_RETIREMENT_AGE_CALCULATOR_HREF}">$39 Complete Retirement Report</a>.</p>

      <h2 id="faq">Massachusetts retirement age FAQ</h2>
      <h3>What is the retirement age in Massachusetts?</h3>
      <p>There is no single Massachusetts retirement age. Before April 2, 2012, Group 1 and MTRS generally start at 55 with 10+ years, or at any age with 20+ years. On or after that date, Group 1 and MTRS generally need 60 with 10+ years. Group 2 is generally 55. Group 4 is 55, or any age with 20+ years before April 2, 2012, or 50 with 10+ years on or after that date. Group 3 State Police follow a 20-year rule.</p>
      <h3>What is the Massachusetts early retirement age?</h3>
      <p>It is the first age your group and membership date allow superannuation. Before April 2, 2012, that can be any age with 20+ years. On or after that date, Group 1 starts at 60, Group 2 at 55, and Group 4 at 50 with 10+ years, or at 55 in service.</p>
      <h3>Can I retire at 55 in Massachusetts?</h3>
      <p>Yes, if your group and membership date allow it. Pre-2012 Group 1 and MTRS members can start at 55 with 10+ years, at a 1.5% factor. Group 2 can generally start at 55 in either period. Post-2012 Group 1 and MTRS members generally cannot start superannuation until 60.</p>
      <h3>What is the maximum-factor retirement age in Massachusetts?</h3>
      <p>Before April 2, 2012: Group 1 and MTRS at 65, Group 2 at 60, Group 4 at 55. On or after April 2, 2012: Group 1 and MTRS at 67, Group 2 at 62, Group 4 at 57. The percentage still stops at 80%.</p>
      <h3>Is there a mandatory retirement age for Massachusetts public employees?</h3>
      <p>Group 1 has none. Uniformed Group 4 police, firefighters, and correction officers generally must retire at the end of the month they turn 65. Most other Group 2 and Group 4 members may continue after 65.</p>
      <h3>What happens if I leave Massachusetts public service before retirement age?</h3>
      <p>If you are vested, leave the contributions on deposit and collect when you reach the minimum age for your group and membership date. A refund ends membership. Confirm vesting and the start date with the board before you resign.</p>
      <h3>Where can I estimate my own Massachusetts pension by retirement age?</h3>
      <p>Use the <a href="${MA_RETIREMENT_AGE_CALCULATOR_HREF}">free calculator</a>, or the <a href="${MA_RETIREMENT_AGE_TEACHERS_HREF}">teacher calculator</a> if you are in the MTRS. The official allowance is the one your retirement board calculates.</p>

      <h2 id="next-step">Find your age, then check your own numbers</h2>
      <p>Confirm your group, your membership date, your last-birthday age, and your years. Read the factor. Then run the same facts in the <a href="${MA_RETIREMENT_AGE_CALCULATOR_HREF}">free Massachusetts retirement age calculator</a>, or the <a href="${MA_RETIREMENT_AGE_TEACHERS_HREF}">MTRS calculator</a> if you teach. If you want Options A, B, and C, break-even ages, Social Security and COLA projections, and a board-ready PDF, the Complete Retirement Report is $39 after the free estimate. Confirm eligibility, service, classification, and the official figure with your retirement board before you pick a date.</p>
      <p><em>Sources: <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32/Section3" target="_blank" rel="noopener noreferrer">M.G.L. c. 32, § 3</a>; <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32/Section5" target="_blank" rel="noopener noreferrer">M.G.L. c. 32, § 5</a>; <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32/Section10" target="_blank" rel="noopener noreferrer">M.G.L. c. 32, § 10</a>; <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32/Section26" target="_blank" rel="noopener noreferrer">M.G.L. c. 32, § 26</a>; <a href="https://www.mass.gov/info-details/eligibility-for-retirement-0" target="_blank" rel="noopener noreferrer">PERAC eligibility, members prior to April 2, 2012</a>; <a href="https://www.mass.gov/info-details/eligibility-for-retirement" target="_blank" rel="noopener noreferrer">PERAC eligibility, members on or after April 2, 2012</a>; <a href="https://www.mass.gov/info-details/retirement-allowance" target="_blank" rel="noopener noreferrer">PERAC retirement allowance guide, members prior to April 2, 2012</a>; <a href="https://www.mass.gov/info-details/retirement-allowance-0" target="_blank" rel="noopener noreferrer">PERAC retirement allowance guide, members on or after April 2, 2012</a>; <a href="https://www.mass.gov/info-details/vesting" target="_blank" rel="noopener noreferrer">PERAC vesting</a>; <a href="https://www.mass.gov/info-details/mandatory-retirement" target="_blank" rel="noopener noreferrer">PERAC mandatory retirement</a>; <a href="https://malegislature.gov/Laws/SessionLaws/Acts/2011/Chapter176" target="_blank" rel="noopener noreferrer">Chapter 176 of the Acts of 2011</a>; <a href="https://mtrs.state.ma.us/members/membership-tier-chart/" target="_blank" rel="noopener noreferrer">MTRS membership tier chart</a>; <a href="https://mtrs.state.ma.us/service/retirementplus/" target="_blank" rel="noopener noreferrer">MTRS RetirementPlus</a>; Massachusetts State Retirement Board, for Group 3 State Police schedules. If a figure here and a figure from your retirement board disagree, use theirs.</em></p>
    `,
  relatedPosts: [
    "massachusetts-retirement-groups-1-4-complete-guide",
    "massachusetts-group-4-retirement-chart",
    "mtrs-retirement-chart",
    "when-should-a-massachusetts-teacher-retire",
    "what-does-vested-in-pension-mean",
  ],
}
