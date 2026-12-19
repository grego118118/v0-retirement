import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { emailService } from "@/lib/email/email-service"
import { NURTURE_SEQUENCE, NURTURE_START_DATE, personalizeNurtureHtml } from "@/lib/email/nurture-sequence"
import {
  CONFIRM_PREFIX,
  enrollConfirmedChecklistInNurture,
  hasNurtureEnrollment,
  isEligibleForChecklistNurture,
  PREF_CHECKLIST,
  PREF_COLA,
} from "@/lib/email/list-signup"

export const dynamic = "force-dynamic"

const MS_PER_DAY = 1000 * 60 * 60 * 24
// Cap per run to stay within serverless execution limits.
const MAX_PER_RUN = 200

/**
 * Nurture drip. Intended to run once daily (Vercel Cron). For each active
 * calculator lead or confirmed checklist opt-in it sends the next due,
 * not-yet-sent email in the sequence, then tags the subscriber so it is
 * never resent. Unconfirmed and unsubscribed rows are never selected.
 *
 * Auth mirrors the existing auto-blog cron: Vercel Cron header or CRON_SECRET.
 */
export async function GET(request: NextRequest) {
  const isVercelCron = request.headers.get("x-vercel-cron") === "1"
  const authHeader = request.headers.get("authorization")
  const cronSecret = process.env.CRON_SECRET

  if (!isVercelCron && (!cronSecret || authHeader !== `Bearer ${cronSecret}`)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  if (!emailService.isConfigured()) {
    return NextResponse.json({ error: "Email provider not configured" }, { status: 503 })
  }

  const now = Date.now()
  let sent = 0
  let scanned = 0
  const errors: string[] = []

  try {
    const leads = await prisma.newsletterSubscriber.findMany({
      // Start-date guard: never enroll contacts who signed up before go-live.
      // Confirmed checklist rows may not have the nurture tag yet; they are
      // enrolled below. Unconfirmed signups stay inactive until they click.
      where: {
        isActive: true,
        unsubscribedAt: null,
        subscribedAt: { gte: NURTURE_START_DATE },
        OR: [
          { preferences: { has: "nurture" } },
          {
            AND: [
              { preferences: { has: PREF_CHECKLIST } },
              { preferences: { has: PREF_COLA } },
            ],
          },
        ],
      },
      select: { email: true, subscribedAt: true, preferences: true, unsubscribedAt: true, isActive: true },
      take: 2000,
    })

    for (const lead of leads) {
      if (sent >= MAX_PER_RUN) break
      scanned++

      if (!lead.isActive || lead.unsubscribedAt) continue
      const rawPrefs = lead.preferences || []
      if (rawPrefs.some((pref) => pref.startsWith(CONFIRM_PREFIX))) continue

      let prefs = rawPrefs
      let dripStartedAt = lead.subscribedAt
      if (!hasNurtureEnrollment(prefs)) {
        if (!isEligibleForChecklistNurture({ ...lead, preferences: prefs })) continue
        const enrollment = enrollConfirmedChecklistInNurture(
          { ...lead, preferences: prefs },
          prefs,
          { confirmedNow: true }
        )
        if (!enrollment.enrolledNow) continue
        prefs = enrollment.preferences
        dripStartedAt = new Date()
        await prisma.newsletterSubscriber.update({
          where: { email: lead.email },
          data: { preferences: { set: prefs }, subscribedAt: dripStartedAt },
        })
      }

      const daysSince = Math.floor((now - new Date(dripStartedAt).getTime()) / MS_PER_DAY)

      // Earliest email that is due and not yet sent to this lead.
      const next = NURTURE_SEQUENCE.find(
        (email) => email.dayOffset <= daysSince && !prefs.includes(email.tag)
      )
      if (!next) continue

      const html = personalizeNurtureHtml(next.html, {
        email: lead.email,
        preferences: prefs,
      })
      const result = await emailService.sendEmail({
        to: lead.email,
        subject: next.subject,
        html,
      })

      if (result.success) {
        await prisma.newsletterSubscriber.update({
          where: { email: lead.email },
          data: { preferences: { set: [...prefs, next.tag] } },
        })
        sent++
      } else {
        errors.push(`${lead.email}: ${result.error}`)
      }
    }

    return NextResponse.json({
      ok: true,
      scanned,
      sent,
      errorCount: errors.length,
      errors: errors.slice(0, 10),
    })
  } catch (error) {
    console.error("nurture-drip error", error)
    return NextResponse.json({ error: "Drip run failed" }, { status: 500 })
  }
}
