/**
 * Internal MassPension links must not carry UTM parameters.
 * GA4 treats utm_* as a new campaign session, which restarts attribution
 * and records calculator landings as 0% engagement.
 *
 * External and email-campaign URLs keep their UTMs.
 */

const SITE_HOSTS = new Set(["masspension.com", "www.masspension.com"])

const UTM_PARAM_PATTERN = /^utm_/i

export function isInternalHref(href: string): boolean {
  const trimmed = href.trim()
  if (!trimmed) return false
  if (trimmed.startsWith("#") || trimmed.startsWith("mailto:") || trimmed.startsWith("tel:")) {
    return false
  }
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return true

  try {
    const url = new URL(trimmed, "https://www.masspension.com")
    return SITE_HOSTS.has(url.hostname.toLowerCase())
  } catch {
    return false
  }
}

function stripUtmSearchParams(searchParams: URLSearchParams): boolean {
  let changed = false
  for (const key of [...searchParams.keys()]) {
    if (UTM_PARAM_PATTERN.test(key)) {
      searchParams.delete(key)
      changed = true
    }
  }
  return changed
}

/** Strip utm_* from same-origin hrefs. Leave external and campaign URLs unchanged. */
export function stripInternalUtms(href: string): string {
  if (!isInternalHref(href)) return href

  const trimmed = href.trim()
  const isRelative = trimmed.startsWith("/") && !trimmed.startsWith("//")

  try {
    const url = new URL(trimmed, "https://www.masspension.com")
    const changed = stripUtmSearchParams(url.searchParams)
    if (!changed) return href

    const search = url.searchParams.toString()
    const path = `${url.pathname}${search ? `?${search}` : ""}${url.hash}`
    if (isRelative) return path
    return `${url.origin}${path}`
  } catch {
    return href
  }
}

/** Rewrite internal href="..." values in HTML, including blog post bodies. */
export function stripInternalUtmsFromHtml(html: string): string {
  return html.replace(/\bhref=(["'])(.*?)\1/gi, (_match, quote: string, href: string) => {
    return `href=${quote}${stripInternalUtms(href)}${quote}`
  })
}
