import {
  NURTURE_SEQUENCE,
  mergeEstimatePreferences,
  nurtureUrl,
  parseEstimatePreferences,
  personalizeNurtureHtml,
} from "@/lib/email/nurture-sequence"

const FORBIDDEN = /\b(cheap|Oravec)\b/i

describe("calculator nurture sequence", () => {
  it("keeps the five-day schedule and unique send tags", () => {
    expect(NURTURE_SEQUENCE.map((email) => email.dayOffset)).toEqual([1, 3, 6, 9, 13])
    expect(NURTURE_SEQUENCE.map((email) => email.tag)).toEqual([
      "nurture-1",
      "nurture-2",
      "nurture-3",
      "nurture-4",
      "nurture-5",
    ])
  })

  it("pitches the $39 report, keeps unsubscribe links, and uses drip UTMs", () => {
    NURTURE_SEQUENCE.forEach((email, index) => {
      const day = email.dayOffset
      const html = personalizeNurtureHtml(email.html, {
        email: "pat@example.com",
        preferences: ["est_annual:48000", "est_monthly:4000", "est_group:GROUP_1", "est_age:62", "est_yos:30"],
      })

      expect(html).toContain("$39")
      expect(html).toContain("Complete Retirement Report")
      expect(html).toContain("/api/newsletter/unsubscribe?email=pat%40example.com")
      expect(html).toContain("utm_source=email")
      expect(html).toContain("utm_medium=nurture")
      expect(html).toContain(`utm_campaign=calc_drip_day${day}`)
      expect(html).not.toMatch(/\{\{[^}]+\}\}/)
      expect(html).not.toMatch(FORBIDDEN)
      expect(email.subject).not.toMatch(FORBIDDEN)
      expect(email.html).not.toMatch(FORBIDDEN)

      if (index === 0) {
        expect(html).toContain("Your saved estimate")
        expect(html).toContain("$48,000")
        expect(html).toContain("$4,000")
      }
    })
  })

  it("uses Premium pricing on days 9 and 13 without changing the $39 offer", () => {
    const day9 = personalizeNurtureHtml(NURTURE_SEQUENCE[3].html, { email: "pat@example.com" })
    const day13 = personalizeNurtureHtml(NURTURE_SEQUENCE[4].html, { email: "pat@example.com" })

    expect(day9).toContain("$6.99/month")
    expect(day9).toContain("$39")
    expect(day13).toContain("$6.99/month")
    expect(day13).toContain("$69.99/year")
    expect(day13).toContain("$39")
  })

  it("falls back cleanly when no estimate was saved", () => {
    NURTURE_SEQUENCE.forEach((email) => {
      const html = personalizeNurtureHtml(email.html, {
        email: "pat@example.com",
        preferences: ["cola-alerts", "checklist", "nurture"],
      })
      expect(html.includes("/calculator") || html.includes("/teachers")).toBe(true)
      expect(html).toContain("$39")
      expect(html).toContain("Complete Retirement Report")
      expect(html).toContain("Massachusetts retirement checklist")
      expect(html).not.toMatch(/\{\{[^}]+\}\}/)
      expect(html).not.toMatch(/\bundefined\b/)
      expect(html).not.toMatch(/\bNaN\b/)
      expect(html).not.toContain("$NaN")
    })

    const day1 = personalizeNurtureHtml(NURTURE_SEQUENCE[0].html, {
      email: "pat@example.com",
      preferences: ["cola-alerts", "checklist", "nurture"],
    })
    expect(day1).toContain("Turn the checklist into numbers for your board meeting")
    expect(day1).not.toContain("Here is the estimate you asked us to keep")
  })

  it("stores and replaces compact estimate tags without dropping nurture flags", () => {
    const merged = mergeEstimatePreferences(
      ["nurture", "calculator-results", "est_annual:100"],
      { annualPension: 39532.6, monthlyPension: 3294.4, group: "MTRS (Teacher)", retirementAge: 60, yearsOfService: 30 },
    )

    expect(merged).toEqual(expect.arrayContaining(["nurture", "calculator-results", "est_annual:39533", "est_monthly:3294"]))
    expect(merged.filter((pref) => pref.startsWith("est_annual:"))).toHaveLength(1)
    expect(parseEstimatePreferences(merged)).toMatchObject({
      annualPension: 39533,
      monthlyPension: 3294,
      group: "MTRS (Teacher)",
      retirementAge: 60,
      yearsOfService: 30,
    })
  })

  it("builds absolute nurture URLs", () => {
    expect(nurtureUrl("/calculator", "calc_drip_day3")).toBe(
      "https://www.masspension.com/calculator?utm_source=email&utm_medium=nurture&utm_campaign=calc_drip_day3",
    )
  })
})
