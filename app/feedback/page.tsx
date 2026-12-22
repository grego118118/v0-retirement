import { FeedbackForm } from "@/components/estimate-feedback"

export const metadata = { title: "Report a calculation issue", robots: { index: false } }

export default function FeedbackPage() {
  return (
    <section className="mx-auto max-w-xl px-5 py-12">
      <h1 className="mb-5 text-3xl font-bold">Report a calculation issue</h1>
      <FeedbackForm />
    </section>
  )
}
