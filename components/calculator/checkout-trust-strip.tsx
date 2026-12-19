import { Download, Landmark, Lock, ShieldCheck } from "lucide-react"

const TRUST_POINTS = [
  {
    icon: Download,
    label: "Instant PDF download after checkout",
  },
  {
    icon: Landmark,
    label: "Built for Massachusetts M.G.L. c. 32 rules used by MSRB and MTRS",
  },
  {
    icon: Lock,
    label: "Secure Stripe checkout",
  },
  {
    icon: ShieldCheck,
    label: "30-day money-back guarantee — contact support if you are not satisfied",
  },
] as const

export function CheckoutTrustStrip() {
  return (
    <ul
      className="mt-4 grid gap-2 sm:grid-cols-2"
      aria-label="Checkout assurances"
    >
      {TRUST_POINTS.map(({ icon: Icon, label }) => (
        <li
          key={label}
          className="flex items-start gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-300"
        >
          <Icon className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-mrs-gold-600" aria-hidden="true" />
          <span>{label}</span>
        </li>
      ))}
    </ul>
  )
}
