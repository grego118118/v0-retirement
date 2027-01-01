import {
  isInternalHref,
  stripInternalUtms,
  stripInternalUtmsFromHtml,
} from "@/lib/seo/internal-href"

describe("internal href helper", () => {
  it("treats same-origin paths and masspension.com URLs as internal", () => {
    expect(isInternalHref("/calculator")).toBe(true)
    expect(isInternalHref("/teachers?utm_source=blog")).toBe(true)
    expect(isInternalHref("https://www.masspension.com/pricing")).toBe(true)
    expect(isInternalHref("https://masspension.com/calculator")).toBe(true)
  })

  it("leaves external, hash, and mail links alone", () => {
    expect(isInternalHref("https://gowebautomations.com/blog/masspension?utm_source=masspension")).toBe(false)
    expect(isInternalHref("#email-my-estimate")).toBe(false)
    expect(isInternalHref("mailto:support@masspension.com")).toBe(false)
  })

  it("strips UTM params from internal calculator, teachers, and pricing links", () => {
    expect(
      stripInternalUtms("/calculator?utm_source=organic&utm_medium=internal_cta&utm_campaign=benefit_factors"),
    ).toBe("/calculator")
    expect(
      stripInternalUtms("/teachers?utm_source=blog&utm_medium=sticky_cta&utm_campaign=mtrs_chart"),
    ).toBe("/teachers")
    expect(stripInternalUtms("/pricing?utm_source=blog&utm_medium=internal")).toBe("/pricing")
    expect(
      stripInternalUtms("/calculator/group-4/deferred?utm_source=blog&utm_medium=organic&utm_campaign=group4_chart"),
    ).toBe("/calculator/group-4/deferred")
  })

  it("keeps non-UTM query params and hashes on internal links", () => {
    expect(stripInternalUtms("/calculator?group=1&utm_source=blog#estimate")).toBe("/calculator?group=1#estimate")
  })

  it("does not strip UTMs from external or email-campaign destinations that are off-site", () => {
    const external =
      "https://gowebautomations.com/blog/masspension?utm_source=masspension&utm_medium=footer&utm_campaign=client-credit"
    expect(stripInternalUtms(external)).toBe(external)
  })

  it("strips internal UTMs inside blog HTML and leaves external hrefs intact", () => {
    const html = [
      '<a href="/calculator?utm_source=blog&utm_medium=organic&utm_campaign=pay-dates">calculator</a>',
      '<a href="https://mtrs.state.ma.us/service/retirementplus/">MTRS</a>',
      '<a href="https://gowebautomations.com/?utm_source=masspension">credit</a>',
    ].join("")

    expect(stripInternalUtmsFromHtml(html)).toBe(
      [
        '<a href="/calculator">calculator</a>',
        '<a href="https://mtrs.state.ma.us/service/retirementplus/">MTRS</a>',
        '<a href="https://gowebautomations.com/?utm_source=masspension">credit</a>',
      ].join(""),
    )
  })
})
