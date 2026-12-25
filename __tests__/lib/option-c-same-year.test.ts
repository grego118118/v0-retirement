import {
  copyRetirementYear,
  parseRetirementYear,
  shouldCopyRetirementYear,
} from "@/lib/pension/option-c-same-year"

describe("Option C same-year helper", () => {
  it("accepts a whole retirement year in range", () => {
    expect(parseRetirementYear("62")).toBe("62")
    expect(copyRetirementYear(65)).toBe("65")
  })

  it("rejects empty, fractional, and out-of-range years", () => {
    expect(parseRetirementYear("")).toBe("")
    expect(parseRetirementYear("62.5")).toBe("")
    expect(parseRetirementYear("17")).toBe("")
    expect(parseRetirementYear("91")).toBe("")
  })

  it("copies the retirement year only when the Option C year field is blank", () => {
    expect(shouldCopyRetirementYear("", "60")).toBe(true)
    expect(shouldCopyRetirementYear("58", "60")).toBe(false)
    expect(shouldCopyRetirementYear("", "")).toBe(false)
  })
})
