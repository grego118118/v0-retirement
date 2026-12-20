import Link from "next/link"
import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card"
import { ReportRecoverForm } from "@/components/report/report-recover-form"
import { Calculator, FileText } from "lucide-react"

export const metadata: Metadata = {
  title: "Resend Your Report Link",
  description: "Already bought a MassPension retirement report? Enter the email used at checkout and we will resend your download link.",
  robots: { index: false, follow: false },
}

export default function ReportRecoverPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <Card className="max-w-lg w-full shadow-lg">
        <CardHeader className="text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-mrs-gold-100">
            <FileText className="h-6 w-6 text-mrs-gold-700" />
          </div>
          <h1 className="text-2xl font-semibold leading-none tracking-tight">Already bought a report?</h1>
          <CardDescription>
            Resend your download link. No account is required — use the same email you entered at checkout.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <ReportRecoverForm />
          <div className="flex flex-wrap justify-center gap-3">
            <Button variant="outline" asChild>
              <Link href="/calculator">
                <Calculator className="mr-2 h-4 w-4" />
                Back to the calculator
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/pricing">View pricing</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
