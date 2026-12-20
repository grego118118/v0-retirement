"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, FileText, Printer } from "lucide-react"

type PurchasedReport = {
  sessionId: string
  purchasedAt: string | null
  retirementGroup: string
  summary: string
  downloadUrl: string
  successUrl: string
}

function formatPurchaseDate(value: string | null) {
  if (!value) return "Purchase date unavailable"
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return "Purchase date unavailable"
  return date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
}

export function PurchasedReports() {
  const [reports, setReports] = useState<PurchasedReport[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    async function loadReports() {
      try {
        setLoading(true)
        const response = await fetch("/api/report/my-reports")
        if (!response.ok) {
          throw new Error("load failed")
        }
        const data = await response.json()
        if (!cancelled) {
          setReports(Array.isArray(data.reports) ? data.reports : [])
          setError(null)
        }
      } catch {
        if (!cancelled) setError("Couldn't load purchased reports right now.")
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    loadReports()
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <Card className="bg-white/90 backdrop-blur-sm shadow-lg">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-3">
          <div className="p-2 bg-amber-100 rounded-lg">
            <FileText className="h-5 w-5 text-amber-700" />
          </div>
          Purchased Reports
        </CardTitle>
        <CardDescription>
          One-time PDF reports bought with this Google account email. Download or print them again anytime.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {loading && <p className="text-sm text-gray-600">Looking up reports for your account email…</p>}
        {error && <p className="text-sm text-red-600">{error}</p>}
        {!loading && !error && reports.length === 0 && (
          <div className="rounded-lg border border-dashed border-slate-200 p-4 text-sm text-gray-600">
            No paid reports are linked to this sign-in email yet. If you bought a report with a different address,{" "}
            <Link href="/report/recover" className="font-medium text-mrs-navy-900 underline">
              resend your download link
            </Link>
            .
          </div>
        )}
        {reports.map((report) => (
          <div key={report.sessionId} className="rounded-lg border border-slate-200 p-4">
            <p className="font-medium text-gray-900">{report.retirementGroup}</p>
            <p className="text-sm text-gray-600 mt-1">{report.summary}</p>
            <p className="text-xs text-gray-500 mt-1">Purchased {formatPurchaseDate(report.purchasedAt)}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button asChild>
                <a href={report.downloadUrl} referrerPolicy="no-referrer">
                  <Download className="mr-2 h-4 w-4" />
                  Download PDF
                </a>
              </Button>
              <Button variant="outline" asChild>
                <Link href={report.successUrl} referrerPolicy="no-referrer">
                  <Printer className="mr-2 h-4 w-4" />
                  Open report page
                </Link>
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
