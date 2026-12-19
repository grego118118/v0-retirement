import { formatBareCurrencyInText, formatWholeDollars } from "@/lib/pension/format-dollars"

describe("formatWholeDollars", () => {
  it("adds thousands separators to Option C amounts", () => {
    expect(formatWholeDollars(47514)).toBe("$47,514")
    expect(formatWholeDollars(31676)).toBe("$31,676")
    expect(formatWholeDollars(47514.4)).toBe("$47,514")
  })
})

describe("formatBareCurrencyInText", () => {
  it("formats unseparated dollar amounts in Option C subtext", () => {
    const raw =
      "Option C: Joint & Survivor (66.67%) - Member: $47514/year, Survivor: $31676/year (ages 60/21)"
    expect(formatBareCurrencyInText(raw)).toBe(
      "Option C: Joint & Survivor (66.67%) - Member: $47,514/year, Survivor: $31,676/year (ages 60/21)",
    )
  })

  it("leaves already formatted currency unchanged", () => {
    expect(formatBareCurrencyInText("COLA applies to the first $13,000 ($390 cap)")).toBe(
      "COLA applies to the first $13,000 ($390 cap)",
    )
  })
})
