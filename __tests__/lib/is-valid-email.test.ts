import { isValidEmail } from "@/lib/email/is-valid-email"

describe("isValidEmail", () => {
  it("accepts ordinary addresses", () => {
    expect(isValidEmail("ada@example.com")).toBe(true)
    expect(isValidEmail(" Pat@Example.com ")).toBe(true)
  })

  it("rejects incomplete or hostile strings without hanging", () => {
    expect(isValidEmail("not-an-email")).toBe(false)
    expect(isValidEmail("ada@example")).toBe(false)
    expect(typeof isValidEmail(`${"!.".repeat(200)}@example.com`)).toBe("boolean")
    expect(isValidEmail(`ada@${"a.".repeat(200)}`)).toBe(false)
  })
})
