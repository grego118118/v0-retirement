import {
  parseRetirementAgeForSameAge,
  sameAgeBeneficiaryValue,
  shouldAutofillBeneficiaryAge,
} from "@/lib/pension/option-c-same-age"

describe("Option C same-age helper", () => {
  it("accepts a whole retirement age in range", () => {
    expect(parseRetirementAgeForSameAge("62")).toBe("62")
    expect(sameAgeBeneficiaryValue(65)).toBe("65")
  })

  it("rejects empty, fractional, and out-of-range ages", () => {
    expect(parseRetirementAgeForSameAge("")).toBe("")
    expect(parseRetirementAgeForSameAge("62.5")).toBe("")
    expect(parseRetirementAgeForSameAge("17")).toBe("")
    expect(parseRetirementAgeForSameAge("91")).toBe("")
  })

  it("auto-fills only when the beneficiary age is blank and the member age is usable", () => {
    expect(shouldAutofillBeneficiaryAge("", "60")).toBe(true)
    expect(shouldAutofillBeneficiaryAge("58", "60")).toBe(false)
    expect(shouldAutofillBeneficiaryAge("", "")).toBe(false)
  })
})
