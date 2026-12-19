/**
 * Teacher-post detection for blog CTAs. Database posts often land with
 * category "General", so slug keywords are part of the match.
 */

const TEACHER_SLUG_PATTERN = /teacher|mtrs|retirementplus/i

export function isTeacherBlogPost(post: {
  category?: string | null
  slug?: string | null
  id?: string | null
}): boolean {
  const category = (post.category ?? "").trim()
  if (category.toLowerCase() === "teacher retirement") return true

  const slug = (post.slug || post.id || "").trim()
  return TEACHER_SLUG_PATTERN.test(slug)
}

export function teacherCalculatorBlogHref(slug: string): string {
  const params = new URLSearchParams({
    utm_source: "blog",
    utm_medium: "internal_cta",
    utm_campaign: slug,
  })
  return `/teachers?${params.toString()}`
}

export function blogSlugFromPathname(pathname: string | null | undefined): string | null {
  if (!pathname?.startsWith("/blog/")) return null
  const slug = pathname.slice("/blog/".length).split("/")[0]?.trim()
  return slug || null
}
