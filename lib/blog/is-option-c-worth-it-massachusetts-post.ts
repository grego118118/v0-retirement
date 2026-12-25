/**
 * AEO/BOFU guide for "is Option C worth it" using published MTRS Option C
 * factors from lib/mtrs-option-c.ts. Does not change calculator math.
 */
export const OPTION_C_GUIDE_CALCULATOR_HREF =
  "/calculator?utm_source=blog&utm_medium=organic&utm_campaign=option_c_worth_it"

export const OPTION_C_GUIDE_TEACHERS_HREF =
  "/teachers?utm_source=blog&utm_medium=organic&utm_campaign=option_c_worth_it"

export const isOptionCWorthItMassachusettsPost = {
  id: "is-option-c-worth-it-massachusetts",
  title: "Is Option C Worth It? Massachusetts Survivor Benefit Break-Even Guide",
  description:
    "Is Option C worth it in Massachusetts? Compare Options A, B, and C, the two-thirds survivor benefit, the pop-up if the survivor dies first, and break-even math by age gap.",
  date: "December 25, 2026",
  readTime: "12 min read",
  author: "Greg O",
  authorTitle: "Retirement Specialist",
  category: "Pension Basics",
  tags: [
    "is Option C worth it",
    "Option C Massachusetts",
    "survivor benefit",
    "Option A B C",
    "M.G.L. c. 32",
    "break-even",
  ],
  image: "/images/blog/default-blog-image.svg",
  faqs: [
    {
      question: "Is Option C worth it for a Massachusetts pension?",
      answer:
        "Option C is worth pricing when one eligible survivor would need a lifetime check after your death. You take a smaller allowance for life. After you die, that survivor receives two-thirds of the Option C amount. If the survivor dies first, the allowance pops up to Option A, plus COLAs already granted. Compare the yearly give-up with the survivor check for your own ages.",
    },
    {
      question: "What is the difference between Option A, Option B, and Option C?",
      answer:
        "Option A pays the full allowance and stops at death. Option B pays a little less and can leave a remaining annuity balance as a lump sum. Option C pays less, names one eligible survivor, and continues two-thirds of the Option C allowance for that survivor’s life.",
    },
    {
      question: "What happens to Option C if my survivor dies first?",
      answer:
        "The MTRS booklet says the allowance pops up to the Option A amount, plus COLAs. Confirm the pop-up with your own retirement board. The original Option C election is otherwise generally irrevocable once retirement is effective.",
    },
    {
      question: "How does the age gap change Option C?",
      answer:
        "The published Option C factor depends on both nearer-birthday ages. A younger survivor produces a larger reduction. On the MTRS table used by this site, a teacher retiring at 62 with a same-age survivor uses 0.9034. With a survivor age 52, the factor is 0.8661.",
    },
    {
      question: "Where can I compare Option C dollars for my own ages?",
      answer:
        "Use the Groups 1–4 calculator or the MTRS teacher calculator. The optional $39 Complete Retirement Report puts Options A, B, and C, survivor math, and a PDF in one place. The official option figures still come from the retirement board.",
    },
  ],
  content: `
      <p><strong>Quick answer:</strong> Option C is the Massachusetts joint-survivor choice under <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32/Section12" target="_blank" rel="noopener noreferrer">M.G.L. c. 32, § 12</a>. You take a reduced allowance. After you die, the named eligible survivor receives <strong>two-thirds</strong> of that Option C allowance for life. If the survivor dies first, the MTRS booklet says the check pops up to Option A, plus COLAs. Whether it is “worth it” is a break-even question: the yearly amount you give up while both of you are living, versus the survivor check that Option A would not pay.</p>
      <p>Start with the comparison table, then run your own ages in the <a href="${OPTION_C_GUIDE_CALCULATOR_HREF}">Groups 1–4 calculator</a> or the <a href="${OPTION_C_GUIDE_TEACHERS_HREF}">MTRS teacher calculator</a>. The examples below use this site’s published MTRS Option C table. They are labeled as examples.</p>

      <h2 id="abc-table">Option A vs Option B vs Option C</h2>
      <table>
        <thead>
          <tr><th></th><th>Option A</th><th>Option B</th><th>Option C</th></tr>
        </thead>
        <tbody>
          <tr><td>Your lifetime check</td><td>Full allowance</td><td>Slightly reduced. This site’s calculator uses 1%. Boards often describe about 1% to 3%.</td><td>Reduced by the published factor for both nearer-birthday ages</td></tr>
          <tr><td>After your death</td><td>Payments stop</td><td>Remaining annuity balance, if any, can go to the named beneficiary as a lump sum</td><td>Survivor receives two-thirds of the Option C allowance for life</td></tr>
          <tr><td>Who can be named</td><td>No continuing survivor pension</td><td>Beneficiary can usually be changed; more than one person can be named</td><td>One eligible survivor: parent, child, sibling, spouse, or unmarried former spouse</td></tr>
          <tr><td>If that person dies first</td><td>No change; there is no survivor pension</td><td>You can usually name someone else</td><td>Pop-up to Option A, plus COLAs, under the MTRS description</td></tr>
          <tr><td>Can you change it later?</td><td colspan="3">Generally irrevocable once the retirement is effective. Price it before you file.</td></tr>
        </tbody>
      </table>
      <p>The longer comparison of who each option fits is in <a href="/blog/understanding-massachusetts-pension-options">Massachusetts pension Options A, B, and C</a>.</p>

      <h2 id="break-even">Break-even math by age gap</h2>
      <p>Break-even here is not a promise about lifespan. It is arithmetic. Take the yearly gap between Option A and Option C. Multiply by the years you expect both people to be living. Divide that total give-up by the annual survivor check. The result is how many years of survivor payments it takes to recover the give-up, before taxes and COLA.</p>
      <p>Example, labeled as an example: Tier 1 teacher, age 62, 25 years, $80,000 three-year average. Option A is <strong>$44,000</strong>. Option B on this calculator is <strong>$43,560</strong>.</p>
      <table>
        <thead>
          <tr><th>Survivor nearer-birthday age</th><th>MTRS Option C factor</th><th>Your Option C</th><th>Survivor two-thirds</th><th>Yearly give-up vs A</th><th>Give-up after 10 years</th><th>Survivor years to recover that 10-year give-up</th></tr>
        </thead>
        <tbody>
          <tr><td>62 (same age)</td><td>0.9034</td><td>$39,749.60</td><td>$26,499.73</td><td>$4,250.40</td><td>$42,504</td><td>1.60 years</td></tr>
          <tr><td>57 (5 years younger)</td><td>0.8844</td><td>$38,913.60</td><td>$25,942.40</td><td>$5,086.40</td><td>$50,864</td><td>1.96 years</td></tr>
          <tr><td>52 (10 years younger)</td><td>0.8661</td><td>$38,108.40</td><td>$25,405.60</td><td>$5,891.60</td><td>$58,916</td><td>2.32 years</td></tr>
        </tbody>
      </table>
      <p>A wider age gap raises the yearly cost of Option C and lowers the survivor check, so the recovery after death takes longer. If you die soon after retirement, Option C can replace income that Option A would have ended. If both of you live a long time, Option A pays more while you are both alive, and the pop-up matters only if the survivor dies first.</p>
      <p>A second labeled example, already at the 80% cap: Tier 1, age 60, 32 years, $85,000, RetirementPlus. Option A is $68,000. With a same-age survivor, the MTRS factor is 0.9133, Option C is $62,104.40, and the survivor check is $41,402.93. The yearly give-up is $5,895.60.</p>
      <p>State and municipal Group 1 estimates on this site use the MSRB Option C lookup, which is a different table from the MTRS booklet table. Teachers should use the <a href="${OPTION_C_GUIDE_TEACHERS_HREF}">teacher calculator</a>. Other members should use the <a href="${OPTION_C_GUIDE_CALCULATOR_HREF}">state calculator</a>. Neither printout is the official board calculation.</p>

      <h2 id="when-c">When Option C is the question people actually ask</h2>
      <ul>
        <li>A spouse or other eligible survivor would have little income if your pension stopped.</li>
        <li>You can live on the reduced Option C check.</li>
        <li>You understand the election is generally permanent after retirement starts.</li>
        <li>You have compared the pop-up. If the survivor is older or in poorer health, the years of reduced checks may not buy a long survivor period.</li>
      </ul>
      <p>Option A is the comparison if no one needs a lifetime survivor pension. Option B is the comparison if a lump-sum remainder is enough protection. Health insurance, Social Security after the Fairness Act, and savings sit outside this table.</p>

      <h2 id="faq">Is Option C worth it? FAQ</h2>
      <h3>Is Option C worth it for a Massachusetts pension?</h3>
      <p>Price it when one eligible survivor would need a lifetime check. Compare the yearly give-up with two-thirds of the Option C allowance, and read the pop-up rule.</p>
      <h3>What is the difference between Options A, B, and C?</h3>
      <p>A is the full allowance and stops at death. B is a small reduction with a possible leftover annuity lump sum. C is a larger reduction and a two-thirds lifetime survivor pension.</p>
      <h3>What if my survivor dies first?</h3>
      <p>The MTRS booklet says the allowance pops up to Option A, plus COLAs. Confirm with your board.</p>
      <h3>Where can I compare my own Option C dollars?</h3>
      <p>Use the <a href="${OPTION_C_GUIDE_CALCULATOR_HREF}">state calculator</a> or the <a href="${OPTION_C_GUIDE_TEACHERS_HREF}">teacher calculator</a>. The $39 Complete Retirement Report is the PDF after the free estimate.</p>

      <h2 id="next-step">Price A, B, and C on your own ages</h2>
      <p>Run the same salary, years, and ages in the <a href="${OPTION_C_GUIDE_CALCULATOR_HREF}">Massachusetts calculator</a> or the <a href="${OPTION_C_GUIDE_TEACHERS_HREF}">MTRS calculator</a>. If you want the comparison in a PDF for a board appointment, the Complete Retirement Report is $39 after the free estimate. Confirm the official Option C factor with the MTRS or your retirement board before you file.</p>
      <p><em>Sources: <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIV/Chapter32/Section12" target="_blank" rel="noopener noreferrer">M.G.L. c. 32, § 12</a>; <a href="https://www.mass.gov/doc/memorandum-37-2004-attachment/download" target="_blank" rel="noopener noreferrer">PERAC Option C factor table</a>; <a href="https://mtrs.state.ma.us/wp-content/uploads/2025/08/YrMTRSBenefitsBooklet_04012026_WEB.pdf" target="_blank" rel="noopener noreferrer">MTRS benefits booklet, April 1, 2026</a> (Option A/B/C overview and pop-up). If a figure here and a figure from your retirement board disagree, use theirs.</em></p>
    `,
  relatedPosts: [
    "understanding-massachusetts-pension-options",
    "mtrs-retirement-chart",
    "massachusetts-group-4-retirement-chart",
  ],
}
