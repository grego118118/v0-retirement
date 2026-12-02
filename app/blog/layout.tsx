import type React from "react"
import "../globals.css"
import "./blog.css"
import type { Metadata } from "next"
import { generateSEOMetadata } from "@/components/seo/metadata"

const blogMetadata = generateSEOMetadata({
  title: "Blog | Massachusetts Pension Estimator",
  description: "Expert articles and resources to help Massachusetts state employees plan for retirement.",
  path: "/blog",
})

// A string title resolves with `template: null`. On /blog/[slug] an extra
// metadata segment sits between this layout and the page, so that null
// replaces the root "%s | Mass Pension" template and post titles lose the
// suffix. Restate the template here. Keep it in sync with app/layout.tsx.
export const metadata: Metadata = {
  ...blogMetadata,
  title: {
    default: "Blog | Massachusetts Pension Estimator",
    template: "%s | Mass Pension",
  },
}

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <section>{children}</section>
}
