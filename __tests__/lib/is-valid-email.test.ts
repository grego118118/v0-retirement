import { isValidEmail } from "@/lib/email/is-valid-email"

describe("isValidEmail", () => {
  it("accepts ordinary addresses", () => {
    expect(isValidEmail("ada@example.com")).toBe(true)
    expect(isValidEmail(" Pat@Example.com ")).toBe(true)
  })

  it("keeps the previous capture accept and reject behavior", () => {
    expect(isValidEmail("a@b.c")).toBe(true)
    expect(isValidEmail("a@b.c.d")).toBe(true)
    expect(isValidEmail("a@b..c")).toBe(true)
    expect(isValidEmail("a@.b.c")).toBe(true)
    expect(isValidEmail("a@b.c.")).toBe(true)
    expect(isValidEmail("!@!.!.!.")).toBe(true)

    expect(isValidEmail("not-an-email")).toBe(false)
    expect(isValidEmail("ada@example")).toBe(false)
    expect(isValidEmail("a@b.")).toBe(false)
    expect(isValidEmail("a@.b")).toBe(false)
    expect(isValidEmail("a@@b.c")).toBe(false)
    expect(isValidEmail("a@b c.d")).toBe(false)
    expect(isValidEmail(`${"a".repeat(250)}@example.com`)).toBe(false)
  })

  it("rejects incomplete or hostile strings without hanging", () => {
    expect(isValidEmail("not-an-email")).toBe(false)
    expect(isValidEmail("ada@example")).toBe(false)
    expect(typeof isValidEmail(`${"!.".repeat(200)}@example.com`)).toBe("boolean")
    expect(isValidEmail(`ada@${"a.".repeat(200)}`)).toBe(false)
  })
})
