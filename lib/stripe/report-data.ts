import type { PensionCalculationData } from "@/lib/pdf/html-templates/pension-report-template"

const finite = (value: unknown): value is number => typeof value === "number" && Number.isFinite(value)
const boundedText = (value: unknown): value is string => typeof value === "string" && value.length > 0 && value.length <= 240
const option = (value: unknown) => {
  const v = value as Record<string, unknown> | null
  return !!v && finite(v.annual) && finite(v.monthly) && boundedText(v.description)
}

export function isReportData(value: unknown): value is PensionCalculationData {
  if (!value || typeof value !== "object") return false
  const data = value as PensionCalculationData
  const fields = [data.currentAge, data.plannedRetirementAge, data.projectedYearsAtRetirement, data.basePension, data.benefitFactor, data.totalBenefitPercentage]
  return fields.every(finite)
    && finite(data.averageSalary) && data.averageSalary > 0
    && finite(data.yearsOfService) && data.yearsOfService > 0
    && boundedText(data.retirementGroup) && boundedText(data.serviceEntry)
    && option(data.options?.A) && option(data.options?.B) && option(data.options?.C)
    && finite(data.options.B.reduction) && finite(data.options.C.reduction)
    && finite(data.options.C.survivorAnnual) && finite(data.options.C.survivorMonthly)
    && (data.optionCMemberAge === undefined || finite(data.optionCMemberAge))
}
