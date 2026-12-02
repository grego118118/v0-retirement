/** Visible review label for evergreen guides. Original publish dates stay in the data. */
export const GUIDE_REVIEW_LABEL = "Updated December 2026"
export const GUIDE_REVIEW_ISO = "2026-12-01"

/**
 * Guides first published before mid-2026 show a review date.
 * This records a December 2026 review. It does not claim the article was rewritten.
 */
export function guideShowsReviewDate(dateStr: string | undefined | null): boolean {
  if (!dateStr) return false
  const parsed = new Date(dateStr)
  if (Number.isNaN(parsed.getTime())) return false
  return parsed < new Date("2026-07-01T00:00:00")
}
