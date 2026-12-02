"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { BackToTop } from "@/components/ui/back-to-top"
import { MobileCTA } from "@/components/layout/mobile-cta"

interface LayoutWrapperProps {
  children: React.ReactNode
}

const READABLE_PREFIXES = ["/", "/calculator", "/teachers", "/blog", "/about", "/contact", "/guides", "/resources", "/faq", "/privacy", "/terms"]

function isReadableRoute(pathname: string | null) {
  if (!pathname) return false
  if (pathname === "/") return true
  return READABLE_PREFIXES.some((prefix) => prefix !== "/" && pathname.startsWith(prefix))
}

/**
 * Conditionally renders header/footer based on route
 * Embed routes get a minimal layout without chrome
 */
export function LayoutWrapper({ children }: LayoutWrapperProps) {
  const pathname = usePathname()
  const isEmbedRoute = pathname?.startsWith("/embed")
  const suppressAutoAds = pathname?.startsWith("/calculator") || pathname?.startsWith("/teachers")

  useEffect(() => {
    document.body.classList.toggle("suppress-auto-ads", Boolean(suppressAutoAds))
    return () => document.body.classList.remove("suppress-auto-ads")
  }, [suppressAutoAds])

  if (isEmbedRoute) {
    // Minimal layout for embeds - no header, no footer
    return (
      <div className="bg-transparent overflow-hidden">
        {children}
      </div>
    )
  }

  // Full layout for main site
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className={isReadableRoute(pathname) ? "readable-copy flex-1" : "flex-1"}>{children}</main>
      <Footer />
      <BackToTop />
      <MobileCTA />
    </div>
  )
}

