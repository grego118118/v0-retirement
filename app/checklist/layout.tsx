import type { Metadata } from "next"
import { generateSEOMetadata } from "@/components/seo/metadata"
import { HowToStructuredData, BreadcrumbStructuredData } from "@/components/seo/structured-data"

export const metadata: Metadata = generateSEOMetadata({
  title: "Massachusetts Retirement Checklist | 1 Year, 6 Months, and 90 Days",
  description:
    "Free Massachusetts public-employee retirement checklist. What to do 1 year, 6 months, and 90 days before you retire: MSRB and MTRS application, Option A/B/C, GIC health insurance, creditable-service buybacks, and COLA basics.",
  path: "/checklist",
  keywords: [
    "Massachusetts retirement checklist",
    "MSRB retirement application",
    "MTRS retirement checklist",
    "Massachusetts pension option A B C",
    "GIC retiree health insurance",
    "creditable service buyback",
    "Massachusetts COLA",
    "pension application checklist",
  ],
})

export default function ChecklistLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <HowToStructuredData
        title="How to Prepare for Massachusetts State Retirement"
        description="Follow this checklist to ensure you're fully prepared for your Massachusetts state employee retirement"
        steps={[
          { name: "1 year out: verify service and price buybacks", text: "Get your creditable-service statement from MSRB, MTRS, or your local board and price any buyback while interest is still lower.", url: "https://www.masspension.com/checklist#one-year" },
          { name: "6 months out: choose an option and elect retiree health", text: "Choose Option A, B, or C from the board's estimates, get a spousal acknowledgment if required, and elect GIC or municipal retiree health coverage.", url: "https://www.masspension.com/checklist#six-months" },
          { name: "90 days out: file the application", text: "File the retirement application with MSRB, MTRS, or your local board about 90 days before your date, finish buybacks, and set up direct deposit and tax withholding.", url: "https://www.masspension.com/checklist#ninety-days" },
          { name: "Budget the real COLA", text: "The state and teachers' COLA is 3% of the first $13,000 of the allowance, $390 a year, until the Legislature changes the base.", url: "https://www.masspension.com/checklist#cola" },
        ]}
      />
      <BreadcrumbStructuredData
        items={[
          { name: "Home", url: "https://www.masspension.com" },
          { name: "Retirement Checklist", url: "https://www.masspension.com/checklist" },
        ]}
      />
      {children}
    </>
  )
}

