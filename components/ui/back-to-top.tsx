"use client"

import { useState, useEffect } from "react"
import { ArrowUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { usePathname } from "next/navigation"
import { isOrganicConversionPath } from "@/lib/seo/organic-conversion-paths"

export function BackToTop() {
  const pathname = usePathname()
  const [visible, setVisible] = useState(false)
  const liftForStickyCta = isOrganicConversionPath(pathname)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  if (!visible) return null

  return (
    <Button
      variant="outline"
      size="icon"
      className={`fixed right-6 z-50 rounded-full shadow-lg bg-white/90 backdrop-blur-sm border-slate-200 hover:bg-white hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5 dark:bg-slate-900/90 dark:border-slate-700 dark:hover:bg-slate-900 ${liftForStickyCta ? "bottom-24" : "bottom-6"}`}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
    >
      <ArrowUp className="h-4 w-4" />
    </Button>
  )
}
