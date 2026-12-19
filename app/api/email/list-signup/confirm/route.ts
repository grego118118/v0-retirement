import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { emailService } from "@/lib/email/email-service"
import { addContactToResendAudience } from "@/lib/email/resend-audience"
import { buildChecklistEmail } from "@/lib/email/templates/checklist-emails"
import {
  confirmPreferences,
  enrollConfirmedChecklistInNurture,
  isValidEmail,
  normalizeEmail,
  readConfirmToken,
  siteBaseUrl,
  tokensMatch,
  type SignupRecord,
} from "@/lib/email/list-signup"

export const dynamic = "force-dynamic"

function page(title: string, message: string, status = 200) {
  const checklist = `${siteBaseUrl()}/checklist`
  return new NextResponse(
    `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title></head>
    <body style="margin:0;font-family:'Segoe UI',Tahoma,sans-serif;background:#f1f5f9;display:flex;align-items:center;justify-content:center;min-height:100vh;">
      <div style="background:#fff;max-width:480px;padding:40px;border-radius:12px;box-shadow:0 1px 3px rgba(0,0,0,0.1);text-align:center;">
        <h1 style="color:#0f172a;font-size:22px;margin:0 0 12px;">${title}</h1>
        <p style="color:#475569;line-height:1.6;">${message}</p>
        <a href="${checklist}" style="display:inline-block;margin-top:20px;background:#2563eb;color:#fff;padding:12px 24px;border-radius:6px;text-decoration:none;font-weight:600;">Read the checklist</a>
      </div>
    </body></html>`,
    { status, headers: { "Content-Type": "text/html; charset=utf-8" } }
  )
}

export async function GET(request: NextRequest) {
  const email = normalizeEmail(request.nextUrl.searchParams.get("email") || "")
  const token = request.nextUrl.searchParams.get("token") || ""

  if (!isValidEmail(email) || !token) {
    return page("Invalid link", "This confirmation link is missing an email or a token.", 400)
  }

  try {
    const subscriber = (await prisma.newsletterSubscriber.findUnique({
      where: { email },
    })) as (SignupRecord & { email?: string }) | null

    if (!subscriber) {
      return page("Link not valid", "We couldn't find a signup for this link. You can sign up from the checklist page.", 400)
    }

    if (subscriber.unsubscribedAt) {
      return page(
        "This link is no longer active",
        "You unsubscribed, so this confirmation did not add you back. You can sign up again from the checklist page."
      )
    }

    const stored = readConfirmToken(subscriber.preferences)
    if (!stored || !tokensMatch(stored, token)) {
      return page(
        "Link not valid",
        "This confirmation link has expired or was already used. Sign up again from the checklist page if you still want alerts.",
        400
      )
    }

    const confirmed = confirmPreferences(subscriber.preferences)
    const enrollment = enrollConfirmedChecklistInNurture(subscriber, confirmed, { confirmedNow: true })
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

    const base = siteBaseUrl()
    const checklistUrl = `${base}/checklist`
    const message = buildChecklistEmail({
      email,
      checklistUrl,
      unsubscribeUrl: `${base}/api/newsletter/unsubscribe?email=${encodeURIComponent(email)}`,
    })
    const sent = await emailService.sendEmail({
      to: email,
      from: process.env.EMAIL_FROM || "noreply@masspension.com",
      subject: message.subject,
      html: message.html,
      text: message.text,
    })

    if (!sent.success) {
      console.error("list-signup confirm: checklist email failed", sent.error)
      return page(
        "You're confirmed",
        "You're on the COLA alert list. We couldn't send the checklist email just now — the full checklist is on the site, free to read."
      )
    }

    return page(
      "You're confirmed",
      "The checklist is on its way to your inbox, and we'll email you when the COLA bill (H.2812 / S.1817) actually moves. Unsubscribe from any of those emails."
    )
  } catch (error) {
    console.error("list-signup confirm: failed", error instanceof Error ? error.message : error)
    return page("Something went wrong", "We couldn't confirm that link. Please try again from the checklist page.", 500)
  }
}
