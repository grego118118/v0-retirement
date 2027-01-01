import Link from "next/link"
import type { Metadata } from "next"
import { CalculatorReviewForm } from "@/components/calculator-review-form"
import { validReviewDatabaseUrl, validReviewRateKey } from "@/lib/calculator-review-rate"

export const metadata: Metadata = {
  title: "Review the Calculator",
  robots: { index: false, follow: false },
  referrer: "same-origin",
}
export const dynamic = "force-dynamic"

export default function ReviewPage() {
  const enabled = process.env.VERCEL_ENV === "production" && process.env.NEXT_PUBLIC_MASSPENSION_REVIEWS_ENABLED === "true" && process.env.MASSPENSION_REVIEWS_ENABLED === "true" && validReviewDatabaseUrl(process.env.MASSPENSION_REVIEW_DATABASE_URL) && validReviewRateKey(process.env.MASSPENSION_REVIEW_RATE_KEY)
  return (
    <section className="mx-auto max-w-2xl space-y-5 px-4 py-12">
      <Link href="/calculator" className="text-sm underline">Back to the calculator</Link>
      <h1 className="text-3xl font-heading font-bold">Leave a calculator review</h1>
      <p>Your review is optional, whether you liked the calculator or not. It will not affect access to any tool, estimate or paid report. We do not need your name or pension information.</p>
      {enabled ? <CalculatorReviewForm /> : <p role="status" className="rounded-lg border p-4">Review submissions are not available right now.</p>}
      <p className="text-sm text-muted-foreground">Noticed a calculation error? <Link href="/feedback" className="underline">Report a calculation issue</Link> separately. See our <Link href="/privacy" className="underline">privacy policy</Link>.</p>
    </section>
  )
}
