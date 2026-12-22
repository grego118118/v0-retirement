import { Metadata } from "next"
import { generateSEOMetadata } from "@/components/seo/metadata"
import { BreadcrumbStructuredData, CalculatorStructuredData, FAQStructuredData } from "@/components/seo/structured-data"
import { GroupLandingPage, GroupInfo } from "@/components/calculator/group-landing-page"

export const metadata: Metadata = generateSEOMetadata({
  title: "Group 4 Pension Calculator | MA Police, Fire & Corrections",
  description: "Calculate your Massachusetts Group 4 pension for police, firefighters, and corrections officers. See how membership date, creditable service, and when you leave service can affect your estimate.",
  path: "/calculator/group-4",
  keywords: [
    "Massachusetts Group 4 pension calculator",
    "MA police pension calculator",
    "Massachusetts firefighter retirement",
    "corrections officer pension MA",
    "Group 4 retirement benefits",
    "MSRB Group 4 calculator",
    "police retirement calculator Massachusetts",
    "firefighter pension calculator MA",
    "Group 4 age 50 retirement",
    "public safety pension Massachusetts"
  ],
})

const group4Info: GroupInfo = {
  group: "4",
  name: "Group 4 - Public Safety & Corrections",
  shortName: "Group 4 - Public Safety",
  description: "Group 4 includes qualifying police, fire, and corrections positions. Your retirement eligibility and benefit factor depend on when you joined, your creditable service, and when you leave service.",
  minAge: 50,
  minService: 10,
  multiplierRange: "Varies",
  maxBenefit: "80%",
  eligibilityNote: "For members who joined before April 2, 2012, some retirement paths allow benefits before age 50; leaving service before benefits begin can also change which group rate applies. Members who joined on or after April 2, 2012 follow a different age-factor schedule. Your retirement board can confirm your classification, eligibility, and applicable rates.",
  examples: [
    "Municipal police officers",
    "Firefighters",
    "Corrections officers",
    "Campus police",
    "Transit police",
    "Sheriff's deputies",
    "Fire captains & chiefs"
  ],
  colorClass: "bg-orange-100 text-orange-800",
  iconBgClass: "bg-orange-100 text-orange-700"
}

const relatedBlogPosts = [
  {
    href: "/blog/massachusetts-retirement-groups-1-4-complete-guide",
    title: "Complete Guide to MA Retirement Groups",
    description: "Understand the differences between Groups 1-4 and find your classification",
    badge: "Groups"
  },
  {
    href: "/blog/understanding-massachusetts-pension-options",
    title: "Pension Options A, B, C Explained",
    description: "Compare survivor benefits and choose the right option for you",
    badge: "Options"
  },
  {
    href: "/blog/massachusetts-cola-2026-complete-guide",
    title: "COLA 2026 Guide",
    description: "How the 3% COLA on first $13,000 affects your pension",
    badge: "COLA"
  }
]

const faqs = [
  { 
    question: "What is Massachusetts Retirement Group 4?", 
    answer: "Group 4 includes qualifying public safety and corrections positions. Your retirement board determines your classification."
  },
  { 
    question: "What is the Group 4 benefit multiplier?", 
    answer: "The age factor depends on your membership date, retirement age, and service. Earlier and later members use different schedules, and leaving service before benefits start can change which group rate applies."
  },
  { 
    question: "When can police and firefighters retire?", 
    answer: "There is no single minimum age for every Group 4 member. Ask your retirement board to confirm eligibility based on your membership date, creditable service and separation date."
  },
  { 
    question: "How is Group 4 pension calculated?", 
    answer: "For a standard estimate, multiply your applicable average regular compensation by your creditable service and age factor, subject to the 80% maximum. The pay averaging period and applicable age-factor schedule depend on when you joined."
  }
]

export default function Group4CalculatorPage() {
  return (
    <>
      <CalculatorStructuredData 
        pageUrl="https://www.masspension.com/calculator/group-4"
        calculatorType="pension"
      />
      <BreadcrumbStructuredData
        items={[
          { name: "Home", url: "https://www.masspension.com" },
          { name: "Calculator", url: "https://www.masspension.com/calculator" },
          { name: "Group 4", url: "https://www.masspension.com/calculator/group-4" },
        ]}
      />
      <FAQStructuredData faqs={faqs} />
      
      <GroupLandingPage 
        groupInfo={group4Info}
        relatedBlogPosts={relatedBlogPosts}
      />
    </>
  )
}

