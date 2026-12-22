// Scope: the ordinary pre-April 2, 2012 Group 4 examples in PERAC's guide.
// https://www.mass.gov/info-details/retirement-allowance
// https://www.mass.gov/info-details/formulas-restrictions-and-variations
// M.G.L. c. 32, §§ 5(2), 10(1), 10(2)(a). Do not use for the special
// allowance floor in § 10(2)(a), mixed service, or post-2012 membership.
export interface Group4DeferredInput {
  birthDate: string
  separationDate: string
  benefitStartDate: string
  serviceYears: number
  serviceMonths: number
  averageCompensationCents: number
  confirmedScope: boolean
}

export const GROUP_4_DEFERRED_CASES_URL = "https://www.mass.gov/info-details/formulas-restrictions-and-variations"

function validDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith("0000-")) return false
  const date = new Date(`${value}T00:00:00Z`)
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value
}

function attainedAge(birth: string, date: string) {
  return Number(date.slice(0, 4)) - Number(birth.slice(0, 4)) - Number(date.slice(5) < birth.slice(5))
}

export function estimateGroup4Deferred(input: Group4DeferredInput) {
  const {birthDate, separationDate, benefitStartDate, serviceYears, serviceMonths, averageCompensationCents} = input
  const fail = (error: string) => ({ok: false as const, error})
  if (!input.confirmedScope) return fail("Confirm that all the listed conditions apply.")
  if (![birthDate, separationDate, benefitStartDate].every(validDate)) return fail("Enter three valid dates.")
  if (birthDate.endsWith("-02-29")) return fail("Ask your retirement board to confirm the age treatment for a February 29 birthday.")
  if (separationDate <= birthDate || benefitStartDate <= separationDate) {
    return fail("Benefits must start after the date you left service.")
  }
  const separationAge = attainedAge(birthDate, separationDate)
  const startAge = attainedAge(birthDate, benefitStartDate)
  if (separationAge >= 45 || startAge < 41 || startAge === 55) {
    return fail("This estimate covers departure before age 45 and benefit starts at ages 41–54 or 56 and older. Ask your retirement board about other dates, including a start at age 55.")
  }
  if (!Number.isInteger(serviceYears) || serviceYears < 20 || serviceYears >= 30 ||
      !Number.isInteger(serviceMonths) || serviceMonths < 0 || serviceMonths > 11) {
    return fail("Enter 20 to 29 full creditable years and 0 to 11 additional full months. Other service totals are outside this estimate.")
  }
  if (!Number.isSafeInteger(averageCompensationCents) || averageCompensationCents <= 0 || averageCompensationCents > 100_000_000) {
    return fail("Enter a valid positive annual average of regular compensation, up to $1,000,000.")
  }

  // Group 4 below age 45: 1.5% minus 0.1 percentage point per year.
  // Group 1 at 45–54: published age table (0.5% through 1.4%).
  // Group 4 at age 56 and up: the published Group 4 table is capped at 2.5%.
  const factorGroup = startAge >= 45 && startAge < 55 ? 1 : 4
  const factorThousandths = startAge < 45 ? startAge - 30 : startAge < 55 ? startAge - 40 : 25
  const months = serviceYears * 12 + serviceMonths
  // Integer units until rounding the monthly payment to cents. The annual
  // benefit cap is 80% of regular compensation under § 5(2)(c).
  const fraction = Math.min(factorThousandths * months, 9600)
  const monthlyCents = Math.round(averageCompensationCents * fraction / 144000)
  return {ok: true as const, separationAge, startAge, factorGroup, ratePercent: factorThousandths / 10, monthlyCents}
}
