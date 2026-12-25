/** Helpers for the Option C "Same age as me" shortcut on the state calculator. */

export function parseRetirementYear(year: string | number | null | undefined): string {
  if (typeof year === "number") {
    if (!Number.isInteger(year) || year < 18 || year > 90) return ""
    return String(year)
  }
  const raw = String(year ?? "").trim()
  if (!/^\d+$/.test(raw)) return ""
  const parsed = Number.parseInt(raw, 10)
  if (parsed < 18 || parsed > 90) return ""
  return String(parsed)
}

export function copyRetirementYear(
  memberYear: string | number | null | undefined,
): string {
  return parseRetirementYear(memberYear)
}

export function shouldCopyRetirementYear(
  currentYear: string,
  memberYear: string | number | null | undefined,
): boolean {
  return currentYear.trim() === "" && copyRetirementYear(memberYear) !== ""
}
