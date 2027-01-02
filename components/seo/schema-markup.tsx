
import { SoftwareApplication, WithContext } from 'schema-dts';

export function CalculatorSchema() {
    const schema: WithContext<SoftwareApplication> = {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'Mass Pension Calculator',
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'Web',
        offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
        },
        description: 'Independent Massachusetts pension estimator using MSRB formulas for Groups 1, 2, and 4. Not affiliated with the MSRB.',
        featureList: [
            'Group 1, 2, and 4 Calculations',
            'Option A, B, and C Comparison',
            'COLA Projection',
            'Social Security coordination after WEP/GPO repeal'
        ],
        screenshot: 'https://www.masspension.com/images/og-image.jpg',
        author: {
            '@type': 'Organization',
            name: 'Mass Pension',
            url: 'https://www.masspension.com'
        }
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
}

export function FAQSchema() {
    const schema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "How is my Massachusetts state pension calculated?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Your pension is based on your age at retirement, your years of creditable service, and the average of your highest 3 consecutive years of salary (or highest 5 years if hired after April 2, 2012). The formula is: Age Factor × Years of Service × Average Salary."
                }
            },
            {
                "@type": "Question",
                "name": "What is the COLA cap for 2027?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "The COLA in 2027 payments, effective July 1, 2026, is 3% of the first $13,000 of the annual benefit, a maximum increase of $390 per year. The July 1, 2027 COLA depends on the fiscal year 2028 state budget. Some local systems have adopted higher bases (up to $18,000 or higher), but the state system remains capped."
                }
            },
            {
                "@type": "Question",
                "name": "What is the difference between Option A, B, and C?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Option A provides the maximum monthly benefit but leaves nothing to a beneficiary. Option B provides a slightly reduced benefit and returns any remaining annuity balance to beneficiaries. Option C provides the lowest monthly benefit but guarantees a lifetime survivor allowance (66%) for your spouse or beneficiary."
                }
            },
            {
                "@type": "Question",
                "name": "Does my pension affect my Social Security?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Not the way it used to. Massachusetts public employees do not pay into Social Security on their government earnings, so that work does not earn Social Security credits. But the Windfall Elimination Provision (WEP) and Government Pension Offset (GPO) — which used to reduce Social Security benefits for people with a non-covered pension — were repealed by the Social Security Fairness Act for benefits payable from January 2024 onward. Social Security you earned in other covered work, and spousal/survivor benefits, are now calculated under the usual rules with no WEP or GPO reduction. Check your estimate at ssa.gov."
                }
            }
        ]
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
}
