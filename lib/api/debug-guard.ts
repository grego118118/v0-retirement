import { NextResponse } from 'next/server'
import { demoSubscriptionsEnabled } from '@/lib/demo-subscriptions'

// Diagnostics are local development/test helpers, never hosted endpoints.
export function hostedDebugDisabled(): NextResponse | null {
  return demoSubscriptionsEnabled() ? null : NextResponse.json({ error: 'Not found' }, { status: 404 })
}
