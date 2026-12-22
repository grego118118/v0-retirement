/**
 * Structured Data Components for AI SEO Optimization
 * Implements Schema.org markup for better AI search engine understanding
 */

import Script from 'next/script'
import React from 'react'

interface CalculatorStructuredDataProps {
  pageUrl: string
  calculatorType: 'pension' | 'cola' | 'wizard' | 'comparison'
}

export function CalculatorStructuredData({ pageUrl, calculatorType }: CalculatorStructuredDataProps) {
  const getCalculatorSchema = () => {
    const baseSchema = {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Massachusetts Retirement System Calculator",
      "description": "Independent Massachusetts pension estimator using MSRB formulas for Groups 1, 2, and 4. Not affiliated with the MSRB.",
      "url": pageUrl,
      "applicationCategory": "FinanceApplication",
      "operatingSystem": "Web Browser",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "creator": {
        "@type": "Organization",
        "name": "Massachusetts Retirement Planning Services",
        "description": "Providing accurate retirement calculations for Massachusetts state employees"
      },
      "dateModified": new Date().toISOString(),
      "inLanguage": "en-US"
    }

    switch (calculatorType) {
      case 'pension':
        return {
          ...baseSchema,
          "name": "Massachusetts State Employee Pension Calculator",
          "description": "Calculate pension benefits for Massachusetts state employees Groups 1-4 with official MSRB formulas",
          "featureList": [
            "Pension calculation for Groups 1-4",
            "80% maximum benefit cap application",
            "Retirement option A, B, C comparisons",
            "MSRB-validated benefit factors",
            "Real-time calculation updates"
          ]
        }

      case 'cola':
        return {
          ...baseSchema,
          "name": "Massachusetts COLA Calculator",
          "description": "Calculate Cost of Living Adjustments for Massachusetts state employee pensions",
          "featureList": [
            "3% COLA on first $13,000 calculation",
            "Maximum $390 annual increase",
            "Year-by-year COLA projections",
            "Compounding COLA effects",
            "Historical COLA rate analysis"
          ]
        }

      case 'wizard':
        return {
          ...baseSchema,
          "name": "Massachusetts Retirement Planning Wizard",
          "description": "Comprehensive retirement planning tool for Massachusetts state employees",
          "featureList": [
            "Step-by-step retirement planning",
            "Pension and Social Security integration",
            "Retirement option optimization",
            "Healthcare cost projections",
            "Income replacement analysis"
          ]
        }

      case 'comparison':
        return {
          ...baseSchema,
          "name": "Massachusetts Retirement Options Comparison",
          "description": "Compare retirement options A, B, and C for Massachusetts state employees",
          "featureList": [
            "Side-by-side option comparison",
            "Survivor benefit analysis",
            "Age-based reduction calculations",
            "Long-term financial impact",
            "Decision-making guidance"
          ]
        }

      default:
        return baseSchema
    }
  }

  return (
    <Script
      id={`calculator-structured-data-${calculatorType}`}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(getCalculatorSchema()) }}
    />
  )
}

// BlogPosting structured data for articles
interface BlogPostingStructuredDataProps {
  headline: string
  authorName: string
  datePublished: string
  image?: string
  url: string
  description?: string
  reviewedByName?: string
  dateModified?: string
}

export function BlogPostingStructuredData({ headline, authorName, datePublished, image, url, description, reviewedByName, dateModified }: BlogPostingStructuredDataProps) {
  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": headline,
    "author": { "@type": "Person", "name": authorName },
    "datePublished": datePublished,
    ...(image ? { image } : {}),
    ...(reviewedByName ? { reviewedBy: { "@type": "Person", name: reviewedByName } } : {}),
    ...(dateModified ? { dateModified } : {}),
    "mainEntityOfPage": url,
    ...(description ? { description } : {}),
  }

  return (
    <Script id="blogposting-structured-data" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }} />
  )
}

// Organization and Website structured data for homepage
export function OrganizationStructuredData() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Mass Pension - Massachusetts Retirement Calculator",
    "alternateName": "MassPension.com",
    "url": "https://www.masspension.com",
    "logo": "https://www.masspension.com/images/logo.png",
    "description": "Comprehensive Massachusetts state employee pension calculator and retirement planning tools with MSRB-validated calculations.",
    "foundingDate": "2024",
    "knowsAbout": [
      "Massachusetts State Retirement System",
      "Pension Calculations",
      "MSRB Regulations",
      "Retirement Planning",
      "State Employee Benefits",
      "COLA Calculations",
      "Retirement Options A B C"
    ],
    "areaServed": {
      "@type": "State",
      "name": "Massachusetts"
    },
    "audience": {
      "@type": "Audience",
      "audienceType": "Massachusetts State Employees"
    },
    "sameAs": [
      "https://www.mass.gov",
      "https://www.linkedin.com/company/masspension",
      "https://twitter.com/masspension",
      "https://www.youtube.com/@MassPension"
    ]
  }

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Mass Pension - Massachusetts Retirement Calculator",
    "url": "https://www.masspension.com",
    "description": "Free Massachusetts state employee pension calculator with MSRB-validated formulas for accurate retirement planning.",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://www.masspension.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    },
    "mainEntity": {
      "@type": "WebApplication",
      "name": "Massachusetts Pension Calculator",
      "url": "https://www.masspension.com/calculator",
      "applicationCategory": "FinanceApplication"
    }
  }

  return (
    <div>
      <Script
        id="organization-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <Script
        id="website-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </div>
  )
}

// Breadcrumb structured data for navigation
interface BreadcrumbStructuredDataProps {
  items: Array<{
    name: string
    url: string
  }>
}

export function BreadcrumbStructuredData({ items }: BreadcrumbStructuredDataProps) {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  }

  return (
    <Script
      id="breadcrumb-structured-data"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
    />
  )
}

interface FAQStructuredDataProps {
  faqs: Array<{
    question: string
    answer: string
  }>
}

export function FAQStructuredData({ faqs }: FAQStructuredDataProps) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  }

  return (
    <Script
      id="faq-structured-data"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
    />
  )
}

interface HowToStructuredDataProps {
  title: string
  description: string
  steps: Array<{
    name: string
    text: string
    url?: string
  }>
}

export function HowToStructuredData({ title, description, steps }: HowToStructuredDataProps) {
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": title,
    "description": description,
    "step": steps.map((step, index) => ({
      "@type": "HowToStep",
      "position": index + 1,
      "name": step.name,
      "text": step.text,
      "url": step.url
    }))
  }

  return (
    <Script
      id="howto-structured-data"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
    />
  )
}

export function LocalBusinessStructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "MassPension.com",
    "description": "Massachusetts state employee pension calculator and retirement planning platform using official MSRB formulas.",
    "url": "https://www.masspension.com",
    "areaServed": {
      "@type": "State",
      "name": "Massachusetts",
      "sameAs": "https://en.wikipedia.org/wiki/Massachusetts"
    },
    "serviceType": ["Pension Calculator", "Retirement Planning", "Social Security Optimization"],
    "audience": {
      "@type": "Audience",
      "audienceType": "Massachusetts State Employees"
    },
    "knowsAbout": [
      "Massachusetts State Retirement Board",
      "MSRB pension calculations",
      "Social Security Fairness Act",
      "WEP and GPO elimination",
      "Massachusetts COLA adjustments"
    ],
    "priceRange": "Free - $69.99/year"
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

// Pre-defined FAQ data for common retirement questions
export const RETIREMENT_FAQS = [
  {
    question: "How do I calculate my Massachusetts state employee pension?",
    answer: "Use the formula: Average Salary × Years of Service × Benefit Factor. The benefit factor ranges from 2.0% to 2.5% depending on your retirement group (1-4) and age at retirement. The maximum pension is capped at 80% of your average salary."
  },
  {
    question: "What are the different Massachusetts retirement groups?",
    answer: "Group 1: General employees (minimum age 60). Group 2: Probation/Court officers (minimum age 55). Group 3: Massachusetts State Police ONLY - not municipal police (separate statutory formula; 20 qualifying State Police years for ordinary retirement before 55). Group 4: Municipal police, firefighters, corrections (minimum age 50). Each group has different benefit factors and retirement ages."
  },
  {
    question: "How does Massachusetts COLA work for retirees?",
    answer: "Massachusetts applies a 3% Cost of Living Adjustment (COLA) annually to the first $13,000 of your pension, with a maximum increase of $390 per year ($32.50 per month). COLA starts the first year after retirement and compounds annually."
  },
  {
    question: "What's the difference between retirement options A, B, and C?",
    answer: "Option A: Full pension, no survivor benefits. Option B: Slightly reduced pension (1% reduction) with return of contributions if you die before receiving equivalent amount. Option C: Reduced pension (7-15% based on ages) with 66.67% survivor benefit to beneficiary."
  },
  {
    question: "When can I retire as a Massachusetts state employee?",
    answer: "Retirement eligibility depends on your group: Group 1 at age 60, Group 2 at age 55, Group 3 has separate retirement eligibility rules, Group 4 at age 50. You also need minimum years of service (typically 10-20 years depending on hire date)."
  },
  {
    question: "How accurate is this Massachusetts pension calculator?",
    answer: "Our calculator uses official MSRB (Massachusetts State Retirement Board) formulas and is regularly updated to reflect current regulations. However, final pension amounts can only be officially determined by MSRB at retirement."
  },
  {
    question: "Do I need to pay for the Massachusetts pension calculator?",
    answer: "No, our basic pension calculator is completely free. We offer premium features like detailed PDF reports, historical projections, and advanced planning tools for subscribers who want comprehensive retirement planning."
  }
]

// Pre-defined How-To steps for pension calculation
export const PENSION_CALCULATION_STEPS = [
  {
    name: "Determine Your Retirement Group",
    text: "Identify whether you're in Group 1 (general employees), Group 2 (probation/court officers), Group 3 (Massachusetts State Police ONLY), or Group 4 (municipal police, firefighters, corrections). This determines your benefit factor and minimum retirement age. Note: Group 3 is exclusively for MA State Police, not municipal police."
  },
  {
    name: "Calculate Your Average Salary",
    text: "Use the average of your highest 3 consecutive years of salary. This is typically your final 3 years of employment for most state employees."
  },
  {
    name: "Determine Your Benefit Factor",
    text: "Find your benefit factor based on your retirement group and age. Factors range from 2.0% to 2.5%. Group 1: 2.0% at 60 to 2.5% at 65. Group 2: 2.0% at 55 to 2.5% at 60."
  },
  {
    name: "Apply the Pension Formula",
    text: "Calculate: Average Salary × Years of Service × Benefit Factor = Annual Pension. For example: $75,000 × 30 years × 2.5% = $56,250 annual pension."
  },
  {
    name: "Apply 80% Maximum Cap",
    text: "Your pension cannot exceed 80% of your average salary. If your calculation exceeds this, your pension is capped at 80% of your average salary."
  },
  {
    name: "Choose Your Retirement Option",
    text: "Select Option A (full pension), Option B (slight reduction with contribution protection), or Option C (reduced pension with survivor benefits). Each option affects your final pension amount."
  }
]
