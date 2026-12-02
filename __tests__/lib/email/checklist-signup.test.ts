import {
  applyChecklistPreferences,
  buildWelcomeEmail,
  normalizeRetirementYear,
  normalizeSignupGroup,
  parseChecklistSignup,
  shouldSendWelcomeEmail,
} from "@/lib/email/checklist-signup"
import { CHECKLIST_SECTIONS } from "@/lib/retirement-checklist"

describe("checklist signup parsing", () => {
  it("accepts the checklist form and normalizes group and year", () => {
    const parsed = parseChecklistSignup({
      email: "  Teacher@School.edu ",
      checklist: true,
      source: "teachers",
      group: "GROUP_2",
      retirementYear: "2032",
    })
    expect(parsed).toEqual({
      ok: true,
      value: {
        email: "Teacher@School.edu",
        checklist: true,
        source: "teachers",
        group: "2",
        retirementYear: 2032,
      },
    })
  })

  it("keeps a homepage signup as the existing newsletter path", () => {
    const parsed = parseChecklistSignup({ email: "reader@example.com" })
    expect(parsed.ok && parsed.value.checklist).toBe(false)
    expect(parsed.ok && parsed.value.source).toBeNull()
  })

  it("rejects a checklist signup with an unknown source or group", () => {
    expect(parseChecklistSignup({ email: "a@b.com", checklist: true, source: "popup" }).ok).toBe(false)
    expect(
      parseChecklistSignup({ email: "a@b.com", checklist: true, source: "blog", group: "9" }).ok
    ).toBe(false)
    expect(parseChecklistSignup({ email: "not-an-email", checklist: true, source: "blog" }).ok).toBe(false)
  })

  it("maps teacher and MTRS labels onto the teacher group", () => {
    expect(normalizeSignupGroup("MTRS (Teacher)")).toBe("teacher")
    expect(normalizeSignupGroup("Group 4")).toBe("4")
    expect(normalizeSignupGroup("GROUP_1")).toBe("1")
    expect(normalizeSignupGroup("nope")).toBeNull()
    expect(normalizeRetirementYear(1990)).toBeNull()
    expect(normalizeRetirementYear(2030)).toBe(2030)
  })
})

describe("subscriber preference tags", () => {
  it("stores source, group, and year on the existing preferences array", () => {
    const parsed = parseChecklistSignup({
      email: "a@b.com",
      checklist: true,
      source: "blog",
      group: "teacher",
      retirementYear: 2031,
    })
    if (!parsed.ok) throw new Error("expected a valid signup")

    const first = applyChecklistPreferences(["nurture"], parsed.value)
    expect(first).toEqual(
      expect.arrayContaining(["nurture", "checklist", "cola-alerts", "group:teacher", "retire-year:2031", "src:blog"])
    )

    const updated = parseChecklistSignup({
      email: "a@b.com",
      checklist: true,
      source: "calculator-results",
      group: "1",
      retirementYear: 2034,
    })
    if (!updated.ok) throw new Error("expected a valid signup")
    const second = applyChecklistPreferences(first, updated.value)
    expect(second.filter((tag) => tag.startsWith("group:"))).toEqual(["group:1"])
    expect(second.filter((tag) => tag.startsWith("retire-year:"))).toEqual(["retire-year:2034"])
    expect(second).toEqual(expect.arrayContaining(["src:blog", "src:calculator-results", "cola-alerts"]))
  })
})

describe("welcome email", () => {
  const baseEnv = { ...process.env }

  afterEach(() => {
    process.env = { ...baseEnv }
  })

  it("does not send in preview or development unless explicitly configured", () => {
    expect(shouldSendWelcomeEmail({ NODE_ENV: "development", RESEND_API_KEY: "key" })).toBe(false)
    expect(shouldSendWelcomeEmail({ NODE_ENV: "test", RESEND_API_KEY: "key" })).toBe(false)
    expect(
      shouldSendWelcomeEmail({ NODE_ENV: "production", VERCEL_ENV: "preview", RESEND_API_KEY: "key" })
    ).toBe(false)
    expect(
      shouldSendWelcomeEmail({
        NODE_ENV: "production",
        VERCEL_ENV: "preview",
        RESEND_API_KEY: "key",
        EMAIL_SEND_IN_NON_PRODUCTION: "true",
      })
    ).toBe(true)
    expect(
      shouldSendWelcomeEmail({ NODE_ENV: "production", VERCEL_ENV: "production", RESEND_API_KEY: "key" })
    ).toBe(true)
    expect(shouldSendWelcomeEmail({ NODE_ENV: "production", VERCEL_ENV: "production" })).toBe(false)
  })

  it("links the checklist and a one-click unsubscribe", () => {
    const message = buildWelcomeEmail("member@example.com", true)
    expect(message.subject).toMatch(/checklist/i)
    expect(message.html).toContain("https://www.masspension.com/retirement-checklist?view=checklist")
    expect(message.html).toContain(
      "https://www.masspension.com/api/newsletter/unsubscribe?email=member%40example.com"
    )
    expect(message.html).not.toContain("<script")
  })
})

describe("checklist facts", () => {
  const text = CHECKLIST_SECTIONS.map((section) =>
    [section.summary, ...section.paragraphs, ...(section.bullets ?? []), ...section.links.map((link) => link.href)].join(
      " "
    )
  ).join("\n")

  it("includes the official filing windows, option, buyback, GIC, and WEP notes", () => {
    expect(text).toContain("120 days")
    expect(text).toContain("30 to 60 days")
    expect(text).toContain("three to four months")
    expect(text).toContain("two-thirds")
    expect(text).toContain("paid in full before")
    expect(text).toContain("15th of the month")
    expect(text).toContain("January 5, 2025")
    expect(text).toContain("does not add Social Security credits")
    expect(text).toContain("https://mtrs.state.ma.us/retire/")
    expect(text).toContain("https://www.mass.gov/orgs/massachusetts-state-retirement-board")
  })
})
