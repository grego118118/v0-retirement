import { writeFile } from "node:fs/promises"
import { generatePensionCalculationPDF } from "@/lib/pdf/puppeteer-pdf-generator"
import { buildMTRSReportOptions } from "@/lib/pension/mtrs-report-options"
import { calculateMTRSPension } from "@/lib/mtrs-calculations"

async function main() {
  const age = 60
  const yearsOfService = 30
  const averageSalary = 63000
  const serviceEntry = "after_2012"
  const result = calculateMTRSPension({ age, yearsOfService, averageSalary, serviceEntry, retirementPlus: false, option: "A" })
  const options = buildMTRSReportOptions({
    baseAnnualPension: result.baseAnnualPension,
    retirementAge: age,
    optionCMemberAge: 60,
    beneficiaryAge: 58,
  })
  if (!options) throw new Error("Sample MTRS Option C ages must resolve on the published table")
  const pdf = await generatePensionCalculationPDF({
    name: "Fictional example (not a customer)",
    currentAge: age,
    plannedRetirementAge: age,
    retirementGroup: "GROUP_1 (MTRS Teacher)",
    serviceEntry,
    averageSalary,
    yearsOfService,
    projectedYearsAtRetirement: yearsOfService,
    basePension: result.baseAnnualPension,
    benefitFactor: result.baseFactor,
    totalBenefitPercentage: Number((result.totalPercentage * 100).toFixed(2)),
    cappedAt80Percent: result.cappedAt80,
    optionCMemberAge: 60,
    options,
    calculationDate: "2026-12-01T12:00:00.000Z",
  }, {
    reportType: "comprehensive",
    includeLifetimeInsight: true,
    includeCOLAProjections: false,
    watermark: "SAMPLE",
  })
  await writeFile("public/samples/masspension-retirement-report.pdf", pdf)
}

main().catch((error) => { console.error(error); process.exitCode = 1 })
