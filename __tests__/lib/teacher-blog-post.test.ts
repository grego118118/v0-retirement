import {
  blogSlugFromPathname,
  isTeacherBlogPost,
  teacherCalculatorBlogHref,
} from "@/lib/blog/teacher-post"

describe("isTeacherBlogPost", () => {
  it("matches the Teacher Retirement category", () => {
    expect(isTeacherBlogPost({ category: "Teacher Retirement", slug: "some-general-post" })).toBe(true)
  })

  it("matches slug keywords even when the category is General", () => {
    expect(isTeacherBlogPost({ category: "General", slug: "massachusetts-teacher-cola" })).toBe(true)
    expect(isTeacherBlogPost({ category: "General", slug: "buying-back-mtrs-service" })).toBe(true)
    expect(isTeacherBlogPost({ category: "General", id: "retirementplus-explained-massachusetts-teachers" })).toBe(true)
  })

  it("is case-insensitive for category and slug", () => {
    expect(isTeacherBlogPost({ category: "teacher retirement", slug: "unrelated" })).toBe(true)
    expect(isTeacherBlogPost({ category: "General", slug: "MTRS-Option-C" })).toBe(true)
    expect(isTeacherBlogPost({ category: "General", slug: "RetirementPlus-basics" })).toBe(true)
  })

  it("does not treat unrelated state-employee posts as teacher posts", () => {
    expect(isTeacherBlogPost({ category: "COLA", slug: "massachusetts-cola-2026-complete-guide" })).toBe(false)
    expect(isTeacherBlogPost({ category: "General", slug: "massachusetts-retirement-groups-1-4-complete-guide" })).toBe(false)
  })
})

describe("teacherCalculatorBlogHref", () => {
  it("builds the teacher calculator URL with blog UTMs", () => {
    expect(teacherCalculatorBlogHref("mtrs-80-percent-pension-cap")).toBe(
      "/teachers?utm_source=blog&utm_medium=internal_cta&utm_campaign=mtrs-80-percent-pension-cap",
    )
  })
})

describe("blogSlugFromPathname", () => {
  it("reads the slug from a blog post path", () => {
    expect(blogSlugFromPathname("/blog/buying-back-mtrs-service")).toBe("buying-back-mtrs-service")
    expect(blogSlugFromPathname("/blog")).toBeNull()
    expect(blogSlugFromPathname("/teachers")).toBeNull()
  })
})
