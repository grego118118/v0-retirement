import {
  confirmPreferences,
  enrollConfirmedChecklistInNurture,
  isEligibleForChecklistNurture,
  isFullySubscribed,
  isPendingSignup,
  isValidEmail,
  normalizeEmail,
  PREF_CHECKLIST,
  PREF_COLA,
  PREF_NURTURE,
  readConfirmToken,
  sanitizeSource,
  tokensMatch,
  withPendingConfirm,
} from "@/lib/email/list-signup"
import { buildChecklistEmail, buildConfirmEmail } from "@/lib/email/templates/checklist-emails"

describe("list signup preferences", () => {
  it("normalizes and validates email addresses", () => {
    expect(normalizeEmail("  Ada@Example.com ")).toBe("ada@example.com")
    expect(isValidEmail("ada@example.com")).toBe(true)
    expect(isValidEmail("not-an-email")).toBe(false)
    expect(isValidEmail("a@b")).toBe(false)
    expect(isValidEmail(`${"a".repeat(250)}@example.com`)).toBe(false)
  })

  it("keeps unknown sources off the stored value", () => {
    expect(sanitizeSource("blog_post")).toBe("blog_post")
    expect(sanitizeSource("cola_guide")).toBe("cola_guide")
    expect(sanitizeSource("teachers")).toBe("teachers")
    expect(sanitizeSource("https://evil.example")).toBe("checklist")
    expect(sanitizeSource(undefined)).toBe("checklist")
  })

  it("treats only active cola + checklist members as fully subscribed", () => {
    expect(
      isFullySubscribed({
        isActive: true,
        preferences: [PREF_COLA, PREF_CHECKLIST, "nurture"],
      })
    ).toBe(true)
    expect(
      isFullySubscribed({
        isActive: false,
        preferences: [PREF_COLA, PREF_CHECKLIST],
      })
    ).toBe(false)
    expect(isFullySubscribed({ isActive: true, preferences: ["nurture"] })).toBe(false)
    expect(isFullySubscribed(null)).toBe(false)
  })

  it("recognizes an unconfirmed signup we created and nobody else", () => {
    expect(
      isPendingSignup({
        isActive: false,
        unsubscribedAt: null,
        preferences: ["confirm:abc"],
      })
    ).toBe(true)
    expect(
      isPendingSignup({
        isActive: true,
        preferences: ["confirm:abc"],
      })
    ).toBe(false)
    expect(
      isPendingSignup({
        isActive: false,
        unsubscribedAt: new Date(),
        preferences: ["confirm:abc"],
      })
    ).toBe(false)
    expect(
      isPendingSignup({
        isActive: false,
        preferences: ["nurture", "confirm:abc"],
      })
    ).toBe(false)
  })

  it("adds list tags on confirm and drops the one-time token", () => {
    const pending = withPendingConfirm(["nurture", "confirm:old"], "new-token")
    expect(pending).toEqual(["nurture", "confirm:new-token"])
    expect(readConfirmToken(pending)).toBe("new-token")

    const confirmed = confirmPreferences(pending)
    expect(confirmed).toEqual(["nurture", PREF_COLA, PREF_CHECKLIST])
    expect(readConfirmToken(confirmed)).toBeNull()
  })

  it("enrolls only confirmed checklist opt-ins and never restarts an existing drip", () => {
    const confirmed = confirmPreferences(["confirm:abc"])
    expect(
      enrollConfirmedChecklistInNurture(
        { isActive: false, unsubscribedAt: null, preferences: ["confirm:abc"] },
        confirmed,
        { confirmedNow: true }
      )
    ).toEqual({
      preferences: [PREF_COLA, PREF_CHECKLIST, PREF_NURTURE],
      enrolledNow: true,
    })

    expect(
      enrollConfirmedChecklistInNurture(
        { isActive: false, unsubscribedAt: null, preferences: ["confirm:abc"] },
        ["confirm:abc"]
      ).enrolledNow
    ).toBe(false)

    expect(
      enrollConfirmedChecklistInNurture(
        { isActive: false, unsubscribedAt: new Date(), preferences: [PREF_COLA, PREF_CHECKLIST] },
        [PREF_COLA, PREF_CHECKLIST],
        { confirmedNow: true }
      ).enrolledNow
    ).toBe(false)

    const calculatorLead = [PREF_NURTURE, "calculator-results", "nurture-1", PREF_COLA, PREF_CHECKLIST]
    expect(
      enrollConfirmedChecklistInNurture(
        { isActive: true, unsubscribedAt: null, preferences: calculatorLead },
        calculatorLead,
        { confirmedNow: true }
      )
    ).toEqual({ preferences: calculatorLead, enrolledNow: false })

    expect(
      isEligibleForChecklistNurture({
        isActive: true,
        unsubscribedAt: null,
        preferences: [PREF_COLA, PREF_CHECKLIST],
      })
    ).toBe(true)
    expect(
      isEligibleForChecklistNurture({
        isActive: false,
        preferences: ["confirm:abc"],
      })
    ).toBe(false)
  })

  it("compares tokens without accepting a different length", () => {
    expect(tokensMatch("abc", "abc")).toBe(true)
    expect(tokensMatch("abc", "abd")).toBe(false)
    expect(tokensMatch("abc", "abcd")).toBe(false)
    expect(tokensMatch(null, "abc")).toBe(false)
  })
})

describe("checklist emails", () => {
  const unsubscribeUrl = "https://www.masspension.com/api/newsletter/unsubscribe?email=a%26b%40example.com"
  const checklistUrl = "https://www.masspension.com/checklist"

  it("puts an unsubscribe link on the confirmation email", () => {
    const message = buildConfirmEmail({
      email: "a&b@example.com",
      confirmUrl: "https://www.masspension.com/api/email/list-signup/confirm?email=a%26b%40example.com&token=abc",
      unsubscribeUrl,
      checklistUrl,
    })
    expect(message.subject).toMatch(/confirm/i)
    expect(message.html).toContain("Unsubscribe")
    expect(message.html).toContain(unsubscribeUrl)
    expect(message.html).toContain("a&amp;b@example.com")
    expect(message.html).not.toContain("a&b@example.com")
    expect(message.text).toContain(unsubscribeUrl)
    expect(message.html).toContain("H.2812")
    expect(message.html).toContain("$390")
    expect(message.html).toContain("$13,000")
    expect(message.html).toContain("only if the Legislature grants it")
  })

  it("sends the checklist itself with an unsubscribe link after confirm", () => {
    const message = buildChecklistEmail({
      email: "ada@example.com",
      unsubscribeUrl,
      checklistUrl,
    })
    expect(message.html).toContain("Unsubscribe")
    expect(message.text).toContain("Unsubscribe:")
    expect(message.html).toContain("Option A")
    expect(message.html).toContain("Group Insurance Commission")
    expect(message.html).toContain("$390")
    expect(message.html).toContain("$13,000")
    expect(message.html).toContain("only if the Legislature grants it")
    expect(message.html).toContain("buyback")
    expect(message.text).toContain("MSRB")
  })
})
