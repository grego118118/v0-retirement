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
  it.each(["Group 2 was easy", "I compared 3 scenarios", "The 2026 table is helpful", "The Group 4 factor was 2.5%", "It took 5 minutes", "Group ２ was helpful"])("welcomes ordinary numbers: %p", comment => {
    expect(validateCalculatorReview({ ...valid, comment })).toBe("")
  })
  it.each(["my salary was $80000", "my salary is 900", "my pension estimate is 500", "pension came to 5,000", "500 per month", "800 USD", "80k", "five thousand dollars", "my salary was eighty thousand", "5000", "12,345", "call 555 555 5555", "call (555) 555-5555", "phone +1-555-555-5555", "123-45-6789", "account number 123", "my age 62", "foo@example.com", "https://example.com", "www.example.org", "two\u0000", "a".repeat(501), "１２３４５"])("rejects private or oversized comment: %p", comment => {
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
