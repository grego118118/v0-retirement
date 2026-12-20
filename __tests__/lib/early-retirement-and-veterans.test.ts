/** @jest-environment node */
import { NextRequest } from 'next/server'
import { GET, POST } from '@/app/api/pension-calculation/route'
import { calculateMTRSPension } from '@/lib/mtrs-calculations'
import { calculateRetirementBenefitsProjection } from '@/lib/retirement-benefits-projection'
import {
  calculateAnnualPension, calculateMultiGroupPension, calculatePensionBenefit, calculateVeteranBenefit,
  checkEligibility, generateProjectionTable, getBenefitFactor,
} from '@/lib/pension-calculations'

const earlier = 'before_2012'
const newer = 'after_2012'
const url = 'https://example.test/api/pension-calculation'
// MGL c. 32 §10(1), MTRS Tier 1 percentage chart and MSERS guide pp. 21, 25.
const tables = [
  ['GROUP_1', 41, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]],
  ['GROUP_4', 45, [15, 16, 17, 18, 19]],
] as const
for (const [group, first, rates] of tables) {
  test(group + ' uses whole birthdays and checks service and cohort before early factors', () => {
    for (let i = 0; i < rates.length; i++) {
      const age = first + i
      expect(getBenefitFactor(age, group, earlier, 19.99)).toBe(0)
      expect(getBenefitFactor(age, group, newer, 30)).toBe(0)
      expect(getBenefitFactor(age, group, earlier, 20)).toBe(rates[i] / 1000)
      expect(getBenefitFactor(age + 0.99, group, earlier, 20)).toBe(rates[i] / 1000)
      expect(calculateAnnualPension(100000, age, 20.5, 'A', group, earlier)).toBeCloseTo(2050 * rates[i], 2)
    }
    expect(getBenefitFactor(first - 1, group, earlier, 20)).toBe(0)
    expect(checkEligibility(first - 1, 20, group, earlier).eligible).toBe(false)
    expect(getBenefitFactor(first + rates.length, group, earlier, 20)).toBe((rates[rates.length - 1] + 1) / 1000)
  })
}

test('Tier 1 chart at age 50 includes the base amount for regular and RetirementPlus', () => {
  const input = { age: 50, yearsOfService: 25, averageSalary: 100000, serviceEntry: earlier, option: 'A', retirementPlus: false }
  expect(calculateMTRSPension(input).annualPension).toBeCloseTo(25000, 2)
  expect(calculateMTRSPension({ ...input, yearsOfService: 30, retirementPlus: true }).annualPension).toBeCloseTo(42000, 2)
  expect(calculateMTRSPension({ ...input, serviceEntry: newer }).eligible).toBe(false)
  expect(calculateMTRSPension({ ...input, yearsOfService: 19.9 }).eligible).toBe(false)
})

test('Group 4 uses age 49 and retains fractional regular service in every estimate', () => {
  const annual = 48450
  expect(calculatePensionBenefit({group:'GROUP_4', age:49, yearsOfService:25.5, salaries:[100000], retirementOption:'A', serviceEntry:earlier}).annualPension).toBe(annual)
  const { rows } = generateProjectionTable('GROUP_4', 49, 25.5, 100000, 'A', '', earlier)
  expect(rows[0].annualPension).toBeCloseTo(annual, 2)
  expect(rows[1].annualPension).toBeCloseTo(53000, 2)
  const plan = calculateRetirementBenefitsProjection({
    currentAge: 47, plannedRetirementAge: 49, currentYearsOfService: 23.5, averageSalary: 100000,
    retirementGroup: 'GROUP_4', serviceEntry: earlier, pensionOption: 'A', socialSecurityClaimingAge: 67,
    socialSecurityFullBenefit: 0, projectionEndAge: 51, includeCOLA: false,
  })
  expect(plan[0].age).toBe(49)
  expect(plan[0].yearsOfService).toBe(25.5)
  expect(plan[0].totalPensionAnnual).toBeCloseTo(annual, 2)
})

test('a mixed career uses total service for the threshold and one supplement', () => {
  const r = calculateMultiGroupPension([{ group:'GROUP_1', yearsOfService: 5 }, { group:'GROUP_4', yearsOfService: 15 }],49,100000,'A',earlier,'',true)
  expect(r.annualPension).toBeCloseTo(33300, 2)
  expect(r.eligible).toBe(true)
})

test('only veteran credit rounds up, and the separate payment survives the pension cap', () => {
  for (let months = 120; months <= 252; months++) {
    const expected = 15 * Math.min(20, Math.floor((months + 11) / 12))
    expect(calculateVeteranBenefit(true, 60, months / 12)).toBe(expected)
    expect(calculateVeteranBenefit(false, 60, months / 12)).toBe(0)
  }
  expect(calculateVeteranBenefit(true, 60, 15.000000000000002)).toBe(225)
  expect(calculateVeteranBenefit(true, 60, 15.2)).toBe(240)
  expect(calculateVeteranBenefit(true, 60, -1)).toBe(0)
  expect(calculateVeteranBenefit(true, 60, NaN)).toBe(0)
  expect(calculateAnnualPension(50000, 60, 15.5, 'A', 'GROUP_1', newer, '', true)).toBeCloseTo(11477.50, 2)
  expect(calculateAnnualPension(100000, 65, 35, 'A', 'GROUP_1', earlier, '', true)).toBe(80300)
})

test('public API checks the early-service boundary and returns the same amount for GET and POST', async () => {
  for (const [group, age, years, salary, veteran, annual] of [
    ['GROUP_1',50,25,100000,false,25000], ['GROUP_4',49,25,100000,false,47500],
    ['GROUP_4',45,20,100000,false,30000], ['GROUP_1',55,15.5,50000,true,11865],
  ] as const) {
    const body = { group, age, yearsOfService: years, averageSalary: salary, serviceEntry: earlier, isVeteran: veteran }
    const params = new URLSearchParams(Object.entries(body).map(([k,v]) => [k, String(v)]))
    const get = await GET(new NextRequest(url + '?' + params))
    const post = await POST(new NextRequest(url, {method:'POST', body:JSON.stringify(body)}))
    for (const res of [get, post]) {
      const result = await res.json()
      expect(result.data.annualPension).toBe(annual)
      expect(result.data.monthlyPension).toBe(Math.round(annual * 100 / 12) / 100)
      if (veteran) expect(result.data.veteranBenefit).toBe(240)
    }
  }
  const noBonus = await POST(new NextRequest(url, { method: 'POST', body: JSON.stringify({
    age: 55, yearsOfService: 15.5, group: 'GROUP_1', serviceEntry: earlier, averageSalary: 50000, isVeteran: 'false',
  }) }))
  expect((await noBonus.json()).data.annualPension).toBe(11625)
  for (const q of ['group=GROUP_4&age=49&yearsOfService=19.99', 'group=GROUP_1&age=50&yearsOfService=25&serviceEntry=after_2012']) {
    expect((await GET(new NextRequest(url + '?' + q))).status).toBe(400)
  }
})
