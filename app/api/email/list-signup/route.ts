import { NextRequest, NextResponse } from "next/server"
import { randomBytes } from "crypto"
import { prisma } from "@/lib/prisma"
import { emailService } from "@/lib/email/email-service"
import { rateLimit } from "@/lib/utils/rate-limit"
import { addContactToResendAudience } from "@/lib/email/resend-audience"
import { buildConfirmEmail } from "@/lib/email/templates/checklist-emails"
import {
  confirmPreferences,
  enrollConfirmedChecklistInNurture,
  isFullySubscribed,
  isPendingSignup,
  isValidEmail,
  normalizeEmail,
  sanitizeSource,
  siteBaseUrl,
  withPendingConfirm,
  type SignupRecord,
} from "@/lib/email/list-signup"

export const dynamic = "force-dynamic"

const signupRateLimit = rateLimit({
  interval: 60 * 60 * 1000,
  uniqueTokenPerInterval: 2000,
})

function fromAddress(): string {
  return process.env.EMAIL_FROM || "noreply@masspension.com"
}

function isUniqueConflict(error: unknown): boolean {
  return typeof error === "object" && error !== null && "code" in error && (error as { code?: string }).code === "P2002"
}

/**
 * One confirmation message to the submitted address. Never selects the
 * subscriber table for a send.
 */
async function sendConfirmation(email: string, token: string) {
  const base = siteBaseUrl()
  const message = buildConfirmEmail({
    email,
    confirmUrl: `${base}/api/email/list-signup/confirm?email=${encodeURIComponent(email)}&token=${token}`,
    unsubscribeUrl: `${base}/api/newsletter/unsubscribe?email=${encodeURIComponent(email)}`,
    checklistUrl: `${base}/checklist`,
  })
  return emailService.sendEmail({
    to: email,
    from: fromAddress(),
    subject: message.subject,
    html: message.html,
    text: message.text,
  })
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local"
  try {
    await signupRateLimit.check(5, `list-signup:${ip}`)
  } catch {
    return NextResponse.json(
      { error: "Too many signup attempts. Please try again in a little while." },
      { status: 429 }
    )
  }

  let body: { email?: unknown; consent?: unknown; source?: unknown }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 })
  }

  if (typeof body.email !== "string") {
    return NextResponse.json({ error: "A valid email address is required." }, { status: 400 })
  }
  const email = normalizeEmail(body.email)
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "A valid email address is required." }, { status: 400 })
  }
  if (body.consent !== true) {
    return NextResponse.json(
      { error: "Please check the box to confirm you want the checklist and COLA alerts." },
      { status: 400 }
    )
  }

  const source = sanitizeSource(body.source)

  try {
    const existing = (await prisma.newsletterSubscriber.findUnique({
      where: { email },
    })) as SignupRecord | null

    if (existing && isFullySubscribed(existing)) {
      return NextResponse.json({
        status: "already_subscribed",
        message: "You're already confirmed. We didn't send another email.",
      })
    }

    // Addresses already on the list are updated in place and never emailed.
    if (existing && !isPendingSignup(existing)) {
      const confirmed = confirmPreferences(existing.preferences)
      // Unsubscribed rows may be restored to the COLA/checklist list by this
      // existing path, but they are not enrolled in the nurture drip here.
      const enrollment = enrollConfirmedChecklistInNurture(existing, confirmed)
      await prisma.newsletterSubscriber.update({
        where: { email },
        data: {
          isActive: true,
          unsubscribedAt: null,
          preferences: { set: enrollment.preferences },
          ...(enrollment.enrolledNow ? { subscribedAt: new Date() } : {}),
        },
      })
      await addContactToResendAudience(email)
      return NextResponse.json({
        status: "saved",
        message: "This address was already on our list, so we didn't send another email. You're set for COLA alerts.",
      })
    }

    const token = randomBytes(32).toString("hex")
    const preferences = withPendingConfirm(existing?.preferences, token)
    if (!existing) {
      try {
        await prisma.newsletterSubscriber.create({
          data: {
            email,
            isActive: false,
            source,
            preferences,
            subscribedAt: new Date(),
          },
        })
      } catch (error) {
        if (!isUniqueConflict(error)) throw error
        await prisma.newsletterSubscriber.update({
          where: { email },
          data: { preferences: { set: preferences } },
        })
      }
    } else {
      await prisma.newsletterSubscriber.update({
        where: { email },
        data: { preferences: { set: preferences } },
      })
    }

    const sent = await sendConfirmation(email, token)
    if (!sent.success) {
      console.error("list-signup: confirmation email failed", sent.error)
      return NextResponse.json(
        { error: "We saved your request but couldn't send the confirmation just now. Please try again." },
        { status: 502 }
      )
    }

    return NextResponse.json({
      status: "confirmation_sent",
      message: "Check your inbox and confirm. We won't add you to COLA alerts until you click the link.",
    })
  } catch (error) {
    console.error("list-signup: failed", error instanceof Error ? error.message : error)
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 })
  }
}
