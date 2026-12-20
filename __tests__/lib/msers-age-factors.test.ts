/** @jest-environment node */
import { NextRequest } from 'next/server'
import { GET, POST } from '@/app/api/pension-calculation/route'
import {
  calculateAnnualPension,
  calculateMultiGroupPension,
  generateProjectionTable,
  getBenefitFactor,
} from '@/lib/pension-calculations'
import { calculateQuickPensionEstimate } from '@/lib/standardized-pension-calculator'

// MSERS Benefit Guide, pp. 21–24. These two columns are distinct from the legacy schedule.
// https://www.mass.gov/doc/msers-retirement-benefit-guide-0/download
// https://www.mass.gov/info-details/retirement-allowance-0
const short = [0.0145, 0.016, 0.0175, 0.019, 0.0205, 0.022, 0.0235, 0.025]
const long = [0.01625, 0.0175, 0.01875, 0.02, 0.02125, 0.0225, 0.02375, 0.025]
const newer = 'after_2012'
const older = 'before_2012'

for (const [group, firstAge] of [['GROUP_1', 60], ['GROUP_2', 55], ['GROUP_4', 50]] as const) {
  test(group + ' switches schedules at 30 years and keeps the earlier cohort intact', () => {
    for (let i = 0; i < 8; i++) {
      const age = firstAge + i
      expect(getBenefitFactor(age, group, newer, 29.99)).toBe(short[i])
      expect(getBenefitFactor(age, group, newer, 30)).toBe(long[i])
      expect(getBenefitFactor(age, group, newer, 31.5)).toBe(long[i])
    }
    expect(getBenefitFactor(firstAge - 1, group, newer, 30)).toBe(0)
    expect(getBenefitFactor(firstAge + 12, group, newer, 30)).toBe(0.025)
    expect(calculateAnnualPension(100000, firstAge, 30, 'A', group, newer)).toBeCloseTo(48750, 2)
    expect(calculateAnnualPension(100000, firstAge, 30, 'A', group, older)).toBeCloseTo(60000, 2)
    expect(calculateAnnualPension(100000, firstAge + 10, 35, 'A', group, newer)).toBe(80000)
  })
}

test('projections reselect the applicable schedule in the 30th year', () => {
  const { rows } = generateProjectionTable('GROUP_1', 60, 29, 100000, 'A', '', newer)
  expect(rows[0].annualPension).toBeCloseTo(42050, 2)
  expect(rows[1].annualPension).toBeCloseTo(52500, 2)
  expect(rows[1].factor).toBe(0.0175)
})

test('the April 2 cutoff is inclusive and the quick estimate keeps full precision', () => {
  const quick = calculateQuickPensionEstimate(59, 29, 100000, 'Group 1', 60, '2012-04-02')
  expect(quick.benefitMultiplier).toBe(0.01625)
  expect(quick.annualPension).toBe(48750)
  expect(calculateQuickPensionEstimate(59, 29, 100000, 'Group 1', 60, '2012-04-01').annualPension).toBe(60000)
})

test('combined service chooses the table before individual group factors are applied', () => {
  const result = calculateMultiGroupPension([
    { group: 'GROUP_1', yearsOfService: 15 }, { group: 'GROUP_2', yearsOfService: 15 },
  ], 60, 100000, 'A', newer)
  expect(result.annualPension).toBeCloseTo(58125, 2)
})

const url = 'https://example.test/api/pension-calculation'
test('public estimate uses the same factor in both the result and the explanation', async () => {
  const res = await GET(new NextRequest(url + '?group=GROUP_1&age=60&yearsOfService=30&averageSalary=100000&serviceEntry=after_2012'))
  const { data } = await res.json()
  expect(data.annualPension).toBe(48750)
  expect(data.monthlyPension).toBe(4062.5)
  expect(data.calculationSteps[0]).toContain('1.625%')
})

test('both MSERS worked examples retain six extra months of credit through POST', async () => {
  for (const [serviceEntry, age, annual, monthly] of [[older, 55, 11625, 968.75], [newer, 60, 11237.50, 936.46]] as const) {
    const body = JSON.stringify({ group: 'GROUP_1', serviceEntry, age, averageSalary: 50000, yearsOfService: 15.5 })
    const { data } = await (await POST(new NextRequest(url, { method: 'POST', body }))).json()
    expect(data.annualPension).toBe(annual)
    expect(data.monthlyPension).toBe(monthly)
  }
})

test('invalid service or an unknown cohort must not silently use a different table', async () => {
  for (const query of ['yearsOfService=30abc', 'serviceEntry=unknown', 'averageSalary=NaN']) {
    expect((await GET(new NextRequest(url + '?' + query))).status).toBe(400)
  }
})
