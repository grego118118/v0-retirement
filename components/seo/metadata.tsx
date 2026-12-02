import type { Metadata } from "next"

interface SEOMetadataProps {
  title: string
  description: string
  path: string
  keywords?: string[]
  ogImage?: string
}

export function generateSEOMetadata({
  title,
  description,
  path,
  keywords = [],
  ogImage = "/images/og-image.jpg",
}: SEOMetadataProps): Metadata {
  // Use the new masspension.com domain
  const baseUrl = "https://www.masspension.com"

  // Ensure absolute canonical URL
  const url = path?.startsWith('http') ? path : `${baseUrl}${path}`

  // Ensure absolute Open Graph image URL
  const ogImageUrl = ogImage?.startsWith('http') ? ogImage : `${baseUrl}${ogImage}`

  // Default keywords for all pages
  const defaultKeywords = [
    "Massachusetts pension",
    "MA state retirement",
    "pension calculator",
    "retirement planning",
    "state employee benefits",
    "Massachusetts retirement",
    "pension estimator",
    "state pension",
    "retirement calculator",
  ]

  const allKeywords = [...defaultKeywords, ...keywords].join(", ")

  // Pass a bare title. The root layout template appends " | Mass Pension" to
  // the document title. This helper does not add its own suffix. Open Graph
  // and Twitter titles stay as provided (siteName is set separately) so the
  // brand is not appended twice.
  return {
    title,
    description,
    keywords: allKeywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Mass Pension",
      locale: "en_US",
      type: "website",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  }
}
