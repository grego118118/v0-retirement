/** Helpers for the Option C "Same age as me" shortcut on the state calculator. */

export function parseRetirementAgeForSameAge(age: string | number | null | undefined): string {
  if (typeof age === "number") {
    if (!Number.isInteger(age) || age < 18 || age > 90) return ""
    return String(age)
  }
  const raw = String(age ?? "").trim()
  if (!/^\d+$/.test(raw)) return ""
  const parsed = Number.parseInt(raw, 10)
  if (parsed < 18 || parsed > 90) return ""
  return String(parsed)
}

export function sameAgeBeneficiaryValue(
  memberAge: string | number | null | undefined,
): string {
  return parseRetirementAgeForSameAge(memberAge)
}

export function shouldAutofillBeneficiaryAge(
  currentBeneficiaryAge: string,
  memberAge: string | number | null | undefined,
): boolean {
  return currentBeneficiaryAge.trim() === "" && sameAgeBeneficiaryValue(memberAge) !== ""
}
