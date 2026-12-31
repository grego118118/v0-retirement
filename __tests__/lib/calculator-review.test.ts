import { validateCalculatorReview } from "@/lib/calculator-review"

const valid = { id: "12345678-abcd-4abc-8def-1234567890ab", rating: 3, comment: "Clear and useful.", publicationConsent: false, usedCalculator: true, website: "" }

describe("Calculator review validation", () => {
  it.each([1, 2, 3, 4, 5])("welcomes rating %p without publication consent", rating => {
    expect(validateCalculatorReview({ ...valid, rating })).toBe("")
  })
  it("accepts a rating alone and optional consent", () => {
    expect(validateCalculatorReview({ ...valid, comment: "", publicationConsent: true })).toBe("")
  })
  it.each([0, 6, 1.5, "4", null])("rejects invalid rating %p", rating => {
    expect(validateCalculatorReview({ ...valid, rating })).not.toBe("")
  })
  it.each(["my salary was $80000", "call 555 555 5555", "foo@example.com", "https://example.com", "www.example.org", "two\u0000", "a".repeat(501), "１２３"])("rejects private or oversized comment: %p", comment => {
    expect(validateCalculatorReview({ ...valid, comment })).not.toBe("")
  })
  it("rejects unexpected fields, forged source, missing consent or honeypot", () => {
    expect(validateCalculatorReview({ ...valid, source: "verified purchase" })).not.toBe("")
    expect(validateCalculatorReview({ ...valid, publicationConsent: "true" })).not.toBe("")
    expect(validateCalculatorReview({ ...valid, usedCalculator: false })).not.toBe("")
    expect(validateCalculatorReview({ ...valid, website: "spam" })).not.toBe("")
    expect(validateCalculatorReview({ ...valid, id: "invalid" })).not.toBe("")
  })
})
