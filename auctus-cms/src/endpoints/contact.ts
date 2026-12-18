import { headersWithCors, type Endpoint } from 'payload'

const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const recentByIp = new Map<string, number[]>()

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// The visitor can write anything into X-Forwarded-For; only the last entry is added by our own
// reverse proxy (LiteSpeed/nginx), so that is the one we trust. Without a proxy every visitor
// shares one bucket, so production must run behind one.
export const clientIp = (headers: Headers) =>
  headers.get('x-forwarded-for')?.split(',').at(-1)?.trim() || headers.get('x-real-ip') || 'unknown'

// Drop addresses with no message in the window, so the map cannot grow without limit.
function forgetOld(now: number) {
  for (const [ip, times] of recentByIp) {
    if (times.every((t) => now - t >= WINDOW_MS)) recentByIp.delete(ip)
  }
}

const text = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

// Public endpoint for the website's contact form: POST /api/contact
export const contactEndpoint: Endpoint = {
  path: '/contact',
  method: 'post',
  handler: async (req) => {
    const headers = headersWithCors({ headers: new Headers(), req })
    const reply = (status: number, body: Record<string, unknown>) => Response.json(body, { status, headers })

    let data: Record<string, unknown>
    try {
      data = (await req.json?.()) ?? {}
    } catch {
      return reply(400, { error: 'Your message could not be read. Please try again.' })
    }

    // Hidden field that people never see. Bots fill it in; pretend it worked and drop it.
    if (text(data.website)) return reply(200, { ok: true })

    const ip = clientIp(req.headers)
    const now = Date.now()
    forgetOld(now)
    const recent = (recentByIp.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
    if (recent.length >= MAX_PER_WINDOW) {
      return reply(429, { error: 'Too many messages from this connection. Please try again in a few minutes.' })
    }

    const lead = {
      name: text(data.name),
      brand: text(data.brand),
      email: text(data.email).toLowerCase(),
      message: text(data.message),
      consent: data.consent === true,
    }

    const errors: Record<string, string> = {}
    if (!lead.name || lead.name.length > 120) errors.name = 'Enter your name.'
    if (!lead.brand || lead.brand.length > 120) errors.brand = 'Enter your brand.'
    if (!EMAIL_RE.test(lead.email) || lead.email.length > 200) errors.email = 'Enter a valid email address.'
    if (lead.message.length > 3000) errors.message = 'Keep it under 3,000 characters.'
    if (!lead.consent) errors.consent = 'Please agree to the privacy policy so we can contact you.'
    if (Object.keys(errors).length) return reply(400, { errors })

    try {
      await req.payload.create({ collection: 'leads', data: { ...lead, status: 'new' }, overrideAccess: true })
    } catch (err) {
      req.payload.logger.error({ err, msg: 'Saving contact lead failed' })
      return reply(500, { error: 'Your message was not sent. Please try again.' })
    }
    recentByIp.set(ip, [...recent, now])

    // Demo: no mail server yet, so the notification is only logged.
    // Production sends this to the recipients the Super Admin sets in the CMS.
    req.payload.logger.info(`New lead from ${lead.name} (${lead.brand}). Email notification would be sent here.`)

    return reply(201, { ok: true })
  },
}
