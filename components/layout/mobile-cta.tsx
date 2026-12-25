"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useSession } from "next-auth/react"
import { Calculator, Crown, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { blogSlugFromPathname, isTeacherBlogPost, teacherCalculatorBlogHref } from "@/lib/blog/teacher-post"
import { MTRS_CHART_BLOG_HREF } from "@/lib/blog/mtrs-retirement-chart-post"
import { isOrganicConversionPath } from "@/lib/seo/organic-conversion-paths"

const HIDDEN_PATHS = ["/calculator", "/pricing", "/subscribe", "/embed", "/dashboard", "/wizard"]

function teachersResultsTarget(): string | null {
  if (typeof document === "undefined") return null
  if (document.getElementById("complete-retirement-report")) return "#complete-retirement-report"
  if (document.getElementById("email-my-estimate")) return "#email-my-estimate"
  return null
}

export function MobileCTA() {
  const pathname = usePathname()
  const { data: session } = useSession()
  const [teachersJumpTarget, setTeachersJumpTarget] = useState<string | null>(null)

  const isTeachersPage = Boolean(pathname?.startsWith("/teachers"))
  const blogSlug = blogSlugFromPathname(pathname)
  const isTeacherPost = Boolean(blogSlug && isTeacherBlogPost({ slug: blogSlug }))

  useEffect(() => {
    if (!isTeachersPage) {
      setTeachersJumpTarget(null)
      return
    }

    const update = () => setTeachersJumpTarget(teachersResultsTarget())
    update()
    const observer = new MutationObserver(update)
    observer.observe(document.body, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [isTeachersPage, pathname])

  const isHidden = HIDDEN_PATHS.some((p) => pathname?.startsWith(p)) || isOrganicConversionPath(pathname)
  if (isHidden) return null

  const isPremium = (session?.user as { subscriptionStatus?: string } | undefined)?.subscriptionStatus === "active"
  if (isPremium) return null

  if (isTeachersPage) {
    if (!teachersJumpTarget) return null
    return (
      <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden border-t border-slate-200 bg-white/95 backdrop-blur-sm px-4 py-3 safe-area-pb dark:bg-slate-900/95 dark:border-slate-700">
        <Button asChild className="w-full bg-gradient-to-r from-mrs-gold-500 to-mrs-gold-600 hover:from-mrs-gold-400 hover:to-mrs-gold-500 text-white font-bold rounded-xl h-12">
          <Link href={teachersJumpTarget}>
            <FileText className="mr-2 h-4 w-4" />
            {teachersJumpTarget === "#complete-retirement-report" ? "See the $39 report" : "Email my estimate"}
          </Link>
        </Button>
      </div>
    )
  }

  const isAuthenticated = !!session?.user
  const calculatorHref =
    blogSlug === "mtrs-retirement-chart"
      ? MTRS_CHART_BLOG_HREF
      : isTeacherPost && blogSlug
        ? teacherCalculatorBlogHref(blogSlug)
        : "/calculator"
  const calculatorLabel = isTeacherPost ? "Try Teacher Calculator" : "Try Calculator Free"

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden border-t border-slate-200 bg-white/95 backdrop-blur-sm px-4 py-3 safe-area-pb dark:bg-slate-900/95 dark:border-slate-700">
      {isAuthenticated ? (
        <Button asChild className="w-full bg-gradient-to-r from-mrs-gold-500 to-mrs-gold-600 hover:from-mrs-gold-600 hover:to-mrs-gold-700 text-white font-bold rounded-xl h-12">
          <Link href="/pricing">
            <Crown className="mr-2 h-4 w-4" />
            Upgrade to Premium
          </Link>
        </Button>
      ) : (
        <Button asChild className="w-full bg-mrs-navy-900 hover:bg-mrs-navy-800 text-white font-bold rounded-xl h-12">
          <Link href={calculatorHref}>
            <Calculator className="mr-2 h-4 w-4" />
            {calculatorLabel}
          </Link>
        </Button>
      )}
    </div>
  )
}
