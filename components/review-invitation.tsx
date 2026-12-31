import Link from "next/link"

export function ReviewInvitation() {
  if (process.env.NEXT_PUBLIC_MASSPENSION_REVIEWS_ENABLED !== "true") return null
  return (
    <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-sm text-muted-foreground print:hidden">
      <span>Used the calculator? Your honest feedback helps.</span>
      <Link href="/review" prefetch={false} className="inline-flex min-h-11 items-center rounded-md border border-current px-3 font-medium text-foreground hover:bg-muted focus-visible:outline focus-visible:outline-2">
        Leave a review
      </Link>
    </div>
  )
}
