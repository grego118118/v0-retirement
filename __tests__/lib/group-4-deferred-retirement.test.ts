// PERAC pre-2012 guide Cases 7–9: $47,000 average regular compensation,
// 20 years, non-veteran. Month/day details are fictional; the ages match.
import { estimateGroup4Deferred } from "@/lib/group-4-deferred-retirement"

const base = {
  birthDate: "1960-10-01", separationDate: "2004-09-30",
  benefitStartDate: "2005-10-01", serviceYears: 20, serviceMonths: 0,
  averageCompensationCents: 4700000, confirmedScope: true,
}

test.each([
  ["2004-09-30", "2004-10-01", 43, 44, 4, 1.4, 109667],
  ["2005-09-30", "2005-10-01", 44, 45, 1, 0.5, 39167],
  ["2005-09-30", "2017-10-01", 44, 57, 4, 2.5, 195833],
])("matches a PERAC case for departure %s and start %s", (separationDate, benefitStartDate, separationAge, startAge, factorGroup, ratePercent, monthlyCents) => {
  expect(estimateGroup4Deferred({...base,separationDate,benefitStartDate})).toEqual({
    ok:true, separationAge,startAge,factorGroup,ratePercent,monthlyCents,
  })
})

test.each([
  ["2015-09-30", 54, 1, 1.4],
  ["2016-10-01", 56, 4, 2.5],
])("uses attained birthdays and correct table at %s", (benefitStartDate, startAge, factorGroup, ratePercent) => {
  expect(estimateGroup4Deferred({...base, benefitStartDate})).toMatchObject({ok:true,startAge,factorGroup,ratePercent})
})

test.each([
  { confirmedScope: false },
  { separationDate: "2005-10-01", benefitStartDate: "2005-10-02" },
  { benefitStartDate: "2015-10-01" },
  { benefitStartDate: "2016-09-30" },
  { benefitStartDate: "2004-09-30" },
  { separationDate: "2004-02-30" },
  { birthDate: "1960-02-29" },
  { separationDate: "1999-01-01", benefitStartDate: "2000-10-01" },
  { serviceYears: 19, serviceMonths: 11 },
  { serviceYears: 30 },
  { serviceMonths: 12 },
  { serviceMonths: 1.5 },
  { averageCompensationCents: 0 },
])("does not return a pension outside verified scope: %j", (change) => {
  expect(estimateGroup4Deferred({...base,...change})).toMatchObject({ok:false})
})
test("credits full service months without rounding up", () => {
  expect(estimateGroup4Deferred({...base,serviceYears:20,serviceMonths:6})).toMatchObject({ok:true,monthlyCents:40146})
})
