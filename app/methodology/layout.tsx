import type { Metadata } from "next"
import { generateSEOMetadata } from "@/components/seo/metadata"
import { BreadcrumbStructuredData } from "@/components/seo/structured-data"

export const metadata: Metadata = generateSEOMetadata({
  title: "MSRB Pension Formulas and Calculation Methodology",
  description: "The official MSRB formulas, assumptions, and statutory sources behind Mass Pension estimates. This page documents the math; dollar estimates live on the calculator.",
  path: "/methodology",
  keywords: [
    "Massachusetts pension calculation formula",
    "MSRB calculation methodology",
    "pension benefit formula",
    "retirement calculation explained",
    "Massachusetts pension formula",
    "state employee benefit calculation",
  ],
})

export default function MethodologyLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <BreadcrumbStructuredData
        items={[
          { name: "Home", url: "https://www.masspension.com" },
          { name: "Calculation Methodology", url: "https://www.masspension.com/methodology" },
        ]}
      />
      {children}
    </>
  )
}

