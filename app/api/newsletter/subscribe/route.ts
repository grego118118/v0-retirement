import { NextRequest, NextResponse } from "next/server"
import { Resend } from "resend"
import { prisma } from "@/lib/prisma"
import {
  applyChecklistPreferences,
  buildWelcomeEmail,
  parseChecklistSignup,
  shouldSendWelcomeEmail,
} from "@/lib/email/checklist-signup"

// Force dynamic rendering to prevent static generation issues with Prisma
export const dynamic = 'force-dynamic'

// Lazy-initialize Resend to prevent build-time errors
let resendInstance: Resend | null = null
const getResend = () => {
  if (!resendInstance) {
    resendInstance = new Resend(process.env.RESEND_API_KEY)
  }
  return resendInstance
}

async function sendWelcome(email: string, checklist: boolean): Promise<"sent" | "skipped" | "failed"> {
  // Preview, Vercel dev, and local dev do not send unless EMAIL_SEND_IN_NON_PRODUCTION=true.
  if (!shouldSendWelcomeEmail()) {
    console.info("newsletter welcome skipped: non-production or Resend not configured")
    return "skipped"
  }

  const message = buildWelcomeEmail(email, checklist)
  try {
    await getResend().emails.send({
      from: process.env.EMAIL_FROM || "noreply@masspension.com",
      to: email,
      subject: message.subject,
      html: message.html,
    })
    return "sent"
  } catch (emailError) {
    console.error("Failed to send welcome email:", emailError)
    return "failed"
  }
}

export async function POST(request: NextRequest) {
  try {
    const parsed = parseChecklistSignup(await request.json())
    if (!parsed.ok) {
      return NextResponse.json({ error: parsed.error }, { status: 400 })
    }
    const signup = parsed.value

    const existingSubscriber = await prisma.newsletterSubscriber.findUnique({
      where: { email: signup.email },
    })

    // Homepage newsletter: keep the original "already subscribed" behavior.
    if (existingSubscriber && !signup.checklist) {
      return NextResponse.json(
        { message: "You're already subscribed to our newsletter!", emailStatus: "already-subscribed", emailSent: false },
        { status: 200 }
      )
    }

    const hadChecklist = existingSubscriber?.preferences?.includes("checklist") ?? false

    if (!existingSubscriber) {
      await prisma.newsletterSubscriber.create({
        data: {
          email: signup.email,
          subscribedAt: new Date(),
          isActive: true,
          source: signup.source ?? "website",
          preferences: signup.checklist ? applyChecklistPreferences([], signup) : [],
        },
      })
    } else {
      // A checklist signup is fresh consent, including for someone who had unsubscribed.
      await prisma.newsletterSubscriber.update({
        where: { email: signup.email },
        data: {
          isActive: true,
          unsubscribedAt: null,
          source: existingSubscriber.source ?? signup.source ?? "website",
          preferences: { set: applyChecklistPreferences(existingSubscriber.preferences, signup) },
        },
      })
    }

    // Don't resend the checklist welcome to someone who already received it.
    let emailStatus: "sent" | "skipped" | "failed" | "already-subscribed" = "already-subscribed"
    if (!hadChecklist) {
      emailStatus = await sendWelcome(signup.email, signup.checklist)
    }

    return NextResponse.json(
      {
        message: signup.checklist
          ? "You're signed up for COLA alerts and the retirement checklist."
          : "Successfully subscribed to newsletter!",
        emailSent: emailStatus === "sent",
        emailStatus,
      },
      { status: 200 }
    )
  } catch (error) {
    console.error("Newsletter subscription error:", error)
    return NextResponse.json(
      { error: "Failed to subscribe. Please try again." },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json(
    { message: "Newsletter subscription endpoint" },
    { status: 200 }
  )
}
