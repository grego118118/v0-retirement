import { calculateMTRSPension } from "@/lib/mtrs-calculations"
import { buildMTRSReportOptions } from "@/lib/pension/mtrs-report-options"
import { buildReportOptions } from "@/lib/pension/report-options"

test("teacher report Option C matches the free MTRS 65/50 estimate", () => {
  const result = calculateMTRSPension({
    age: 65,
    yearsOfService: 20,
    averageSalary: 80000,
    serviceEntry: "before_2012",
    retirementPlus: false,
    option: "C",
    optionCMemberAge: "65",
    beneficiaryAge: "50",
  })
  const options = buildMTRSReportOptions({
    baseAnnualPension: result.baseAnnualPension,
    retirementAge: 65,
    optionCMemberAge: 65,
    beneficiaryAge: 50,
  })

  expect(result.annualPension).toBeCloseTo(32964, 2)
  expect(options?.C.annual).toBeCloseTo(result.annualPension, 2)
  expect(options?.C.survivorAnnual).toBeCloseTo(result.survivorAnnualPension, 2)
  expect(options?.A.annual).toBeCloseTo(result.baseAnnualPension, 2)

  const stale = buildReportOptions({
    baseAnnualPension: result.baseAnnualPension,
    retirementAge: 65,
    retirementGroup: "GROUP_1 (MTRS Teacher)",
    beneficiaryAge: 50,
  })
  expect(stale.C.annual).not.toBeCloseTo(result.annualPension, 0)
})

test("teacher report options stay unavailable without both closer-birthday ages", () => {
  expect(buildMTRSReportOptions({
    baseAnnualPension: 40000,
    retirementAge: 65,
    optionCMemberAge: 65,
    beneficiaryAge: "",
  })).toBeNull()
})
