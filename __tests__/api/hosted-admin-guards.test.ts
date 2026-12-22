/** @jest-environment node */

import { NextRequest } from 'next/server'
const mockSession = jest.fn()
const mockExternal = jest.fn((..._args: unknown[]) => { throw new Error('External work must be blocked') })
jest.mock('next-auth', () => ({ getServerSession: (...args: unknown[]) => mockSession(...args) }))
jest.mock('next-auth/next', () => ({ getServerSession: (...args: unknown[]) => mockSession(...args) }))
jest.mock('@/lib/auth/auth-config', () => ({ authOptions: {} }))
jest.mock('@/lib/prisma', () => ({ prisma: { $transaction: (...args: unknown[]) => mockExternal(...args), blogPost: { findMany: (...args: unknown[]) => mockExternal(...args), update: (...args: unknown[]) => mockExternal(...args) } } }))
jest.mock('@/lib/stripe/config', () => ({ stripe: { prices: { list: (...args: unknown[]) => mockExternal(...args), create: (...args: unknown[]) => mockExternal(...args) } }, STRIPE_CONFIG: {}, SUBSCRIPTION_PLANS: {} }))
jest.mock('@/lib/ai/gemini-content-generator', () => ({ GeminiContentGenerator: (...args: unknown[]) => mockExternal(...args) }))
jest.mock('@/lib/ai/content-quality-checker', () => ({ ContentQualityChecker: (...args: unknown[]) => mockExternal(...args) }))
jest.mock('@/lib/ai/ai-service-config', () => ({ AICostTracker: (...args: unknown[]) => mockExternal(...args) }))
jest.mock('@/lib/email/email-service', () => ({ emailService: { sendEmail: (...args: unknown[]) => mockExternal(...args) } }))
jest.mock('@/lib/ai/massachusetts-topics', () => ({ getRandomTopic: (...args: unknown[]) => mockExternal(...args), MASSACHUSETTS_RETIREMENT_TOPICS: [] }))

import { hostedDebugDisabled } from '@/lib/api/debug-guard'
import * as sessionDebug from '@/app/api/auth/session-debug/route'
import * as databaseTest from '@/app/api/debug/database-test/route'
import * as database from '@/app/api/debug/database/route'
import * as envTest from '@/app/api/debug/env-test/route'
import * as environment from '@/app/api/debug/environment/route'
import * as frontend from '@/app/api/debug/frontend-state/route'
import * as gemini from '@/app/api/debug/gemini-test/route'
import * as stripePrices from '@/app/api/debug/stripe-prices/route'
import * as stripe from '@/app/api/debug/stripe/route'
import * as generate from '@/app/api/admin/blog/generate/route'
import * as random from '@/app/api/admin/blog/generate/random/route'
import * as costs from '@/app/api/admin/blog/analytics/costs/route'
import * as stats from '@/app/api/admin/blog/review/stats/route'
import * as batch from '@/app/api/admin/blog/seo-optimize/batch/route'

const debugRoutes = [
  ['session debug GET', sessionDebug.GET], ['database test GET', databaseTest.GET],
  ['database GET', database.GET], ['env GET', envTest.GET], ['environment GET', environment.GET],
  ['frontend POST', frontend.POST], ['gemini GET', gemini.GET], ['gemini POST', gemini.POST],
  ['stripe prices GET', stripePrices.GET], ['stripe prices POST', stripePrices.POST], ['stripe GET', stripe.GET]
] as const
const adminRoutes = [
  ['generate GET', generate.GET], ['generate POST', generate.POST], ['random POST', random.POST],
  ['costs GET', costs.GET], ['stats GET', stats.GET], ['batch POST', batch.POST]
] as const
const keys = ['NODE_ENV', 'VERCEL', 'VERCEL_ENV', 'CRON_SECRET']
const saved = Object.fromEntries(keys.map(k => [k, process.env[k]]))
function setRuntime(env: Record<string, string>) {
  keys.forEach(k => delete process.env[k])
  Object.assign(process.env, env)
}
function request(method: string, auth = '') {
  return new NextRequest('https://fixture.invalid/api', {
    method, headers: { authorization: auth },
    ...(method === 'POST' ? { body: JSON.stringify({}) } : {})
  })
}
afterEach(() => {
  keys.forEach(k => {
    if (saved[k] === undefined) delete process.env[k]
    else process.env[k] = saved[k]
  })
  jest.clearAllMocks()
})
describe('hosted diagnostic routes', () => {
  test.each(debugRoutes)('%s returns 404 in each hosted runtime before external work', async (name, handler) => {
    const envs = [
      { NODE_ENV: 'production' },
      { NODE_ENV: 'development', VERCEL: '1' },
      { NODE_ENV: 'test', VERCEL_ENV: 'preview' },
      { NODE_ENV: 'test', VERCEL_ENV: 'production' }
    ]
    for (const env of envs) {
      setRuntime(env as Record<string, string>)
      expect((await handler(request(name.endsWith('POST') ? 'POST' : 'GET'))).status).toBe(404)
      expect(mockSession).not.toHaveBeenCalled()
      expect(mockExternal).not.toHaveBeenCalled()
    }
  })
  test.each(['development', 'test'])('local %s diagnostics are not blocked by hosted gate', nodeEnv => {
    setRuntime({ NODE_ENV: nodeEnv })
    expect(hostedDebugDisabled()).toBeNull()
  })
})
describe('admin blog routes', () => {
  test.each(adminRoutes)('%s rejects unauthenticated, ordinary, and role-less sessions', async (name, handler) => {
    setRuntime({ NODE_ENV: 'production' })
    const req = request(name.endsWith('POST') ? 'POST' : 'GET')
    for (const [session, status] of [
      [null, 401],
      [{ user: { email: 'fixture@example.invalid', role: 'user' } }, 403],
      [{ user: { email: 'fixture@example.invalid' } }, 403],
    ] as const) {
      mockSession.mockResolvedValue(session)
      expect((await handler(req)).status).toBe(status)
      expect(mockExternal).not.toHaveBeenCalled()
    }
  })
  test('valid cron and admin paths reach generator body validation without provider calls', async () => {
    setRuntime({ NODE_ENV: 'production', CRON_SECRET: 'synthetic-only' })
    mockSession.mockResolvedValue(null)
    expect((await generate.POST(request('POST', 'Bearer synthetic-only'))).status).toBe(400)
    mockSession.mockResolvedValue({ user: { role: 'admin' } })
    expect((await generate.POST(request('POST'))).status).toBe(400)
    expect(mockExternal).not.toHaveBeenCalled()
  })
})
