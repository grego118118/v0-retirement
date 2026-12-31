/** Pages that show the high-contrast calculator CTA and sticky bar. */
export const ORGANIC_CONVERSION_PATHS = [
  "/resources/benefit-factors",
  "/resources/groups",
  "/blog/massachusetts-retirement-groups-1-4-complete-guide",
  "/blog/massachusetts-state-retirement-pay-dates-2026",
  "/blog/massachusetts-state-retirement-pay-dates-2027",
  "/blog/massachusetts-cola-2026-complete-guide",
  "/blog/understanding-massachusetts-pension-options",
  "/blog/retirement-planning-for-massachusetts-state-employees",
  "/blog/mtrs-retirementplus-180-day-transfer",
  "/blog/is-option-c-worth-it-massachusetts",
  "/blog/massachusetts-pension-service-credit-buyback",
] as const

export function isOrganicConversionPath(pathname: string | null | undefined): boolean {
  if (!pathname) return false
  return ORGANIC_CONVERSION_PATHS.some((path) => pathname === path || pathname.startsWith(`${path}/`))
}
