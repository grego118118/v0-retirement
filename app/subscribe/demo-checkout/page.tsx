import { notFound } from "next/navigation"
import { demoSubscriptionsEnabled } from "@/lib/demo-subscriptions"
import DemoCheckoutClient from "./demo-checkout-client"

export const dynamic = "force-dynamic"

export default function DemoCheckoutPage() {
  if (!demoSubscriptionsEnabled()) {
    notFound()
  }

  return <DemoCheckoutClient />
}
