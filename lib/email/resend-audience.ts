/**
 * Optional mirror of confirmed checklist/COLA signups into a Resend audience.
 *
 * Postgres (newsletter_subscribers) is the source of truth and works with no
 * extra configuration. Set RESEND_AUDIENCE_ID to also add or remove the
 * contact in Resend. This module never sends a broadcast.
 */

interface ResendContacts {
  create?: (payload: { email: string; audienceId: string; unsubscribed?: boolean }) => Promise<unknown>
  remove?: (payload: { email: string; audienceId: string }) => Promise<unknown>
  update?: (payload: { email: string; audienceId: string; unsubscribed?: boolean }) => Promise<unknown>
}

async function contactsApi(): Promise<{ contacts: ResendContacts; audienceId: string } | null> {
  const audienceId = process.env.RESEND_AUDIENCE_ID?.trim()
  const apiKey = process.env.RESEND_API_KEY
  if (!audienceId || !apiKey) return null

  try {
    const { Resend } = await import("resend")
    const resend = new Resend(apiKey) as { contacts?: ResendContacts }
    if (!resend.contacts) return null
    return { contacts: resend.contacts, audienceId }
  } catch (error) {
    console.error("resend audience: client unavailable", error instanceof Error ? error.message : error)
    return null
  }
}

/** Add one confirmed address. No-op when RESEND_AUDIENCE_ID is unset. */
export async function addContactToResendAudience(email: string): Promise<void> {
  const api = await contactsApi()
  if (!api?.contacts.create) return
  try {
    const result = (await api.contacts.create({
      email,
      audienceId: api.audienceId,
      unsubscribed: false,
    })) as { error?: { message?: string } | null }
    if (result?.error) {
      console.error("resend audience: add failed", result.error.message || result.error)
    }
  } catch (error) {
    // Duplicate contacts and a wrong audience id must not fail the signup.
    console.error("resend audience: add failed", error instanceof Error ? error.message : error)
  }
}

/** Best-effort removal when someone unsubscribes. Never sends mail. */
export async function removeContactFromResendAudience(email: string): Promise<void> {
  const api = await contactsApi()
  if (!api) return
  try {
    if (api.contacts.remove) {
      await api.contacts.remove({ email, audienceId: api.audienceId })
      return
    }
    if (api.contacts.update) {
      await api.contacts.update({ email, audienceId: api.audienceId, unsubscribed: true })
    }
  } catch (error) {
    console.error("resend audience: remove failed", error instanceof Error ? error.message : error)
  }
}
