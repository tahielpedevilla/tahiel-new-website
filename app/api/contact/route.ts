const recipient = process.env.CONTACT_TO_EMAIL ?? 'tahielpeed@gmail.com'
const maxRequestBytes = 8_000

type ContactMessage = Record<string, unknown>

function isText(value: unknown): value is string {
  return typeof value === 'string'
}

function isRecord(value: unknown): value is ContactMessage {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export async function POST(request: Request) {
  const origin = request.headers.get('origin')
  const requestHost = request.headers.get('x-forwarded-host') ?? request.headers.get('host')
  let originHost: string
  try {
    const parsedOrigin = origin ? new URL(origin) : null
    originHost = parsedOrigin && ['http:', 'https:'].includes(parsedOrigin.protocol) ? parsedOrigin.host : ''
  } catch {
    originHost = ''
  }
  if (!requestHost || !originHost || originHost !== requestHost) {
    return Response.json({ error: 'Invalid request origin.' }, { status: 403 })
  }

  if (!request.headers.get('content-type')?.includes('application/json')) {
    return Response.json({ error: 'Expected a JSON request.' }, { status: 415 })
  }

  const contentLength = Number(request.headers.get('content-length') ?? 0)
  if (contentLength > maxRequestBytes) {
    return Response.json({ error: 'Request is too large.' }, { status: 413 })
  }

  let payload: ContactMessage
  try {
    const body = await request.text()
    if (new TextEncoder().encode(body).byteLength > maxRequestBytes) {
      return Response.json({ error: 'Request is too large.' }, { status: 413 })
    }
    const parsed: unknown = JSON.parse(body)
    if (!isRecord(parsed)) {
      return Response.json({ error: 'Invalid request body.' }, { status: 400 })
    }
    payload = parsed
  } catch {
    return Response.json({ error: 'Invalid request body.' }, { status: 400 })
  }

  const name = isText(payload.name) ? payload.name.trim() : ''
  const email = isText(payload.email) ? payload.email.trim() : ''
  const message = isText(payload.message) ? payload.message.trim() : ''
  const website = isText(payload.website) ? payload.website.trim() : ''
  const plan = isText(payload.plan) ? payload.plan.trim() : ''
  const trap = isText(payload.trap) ? payload.trap.trim() : ''

  if (
    trap ||
    name.length < 1 ||
    name.length > 100 ||
    website.length < 1 ||
    website.length > 2000 ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    message.length < 10 ||
    message.length > 5000 ||
    /[\u0000-\u001f\u007f]/.test(name + email)
  ) {
    return Response.json({ error: 'Please check the form fields and try again.' }, { status: 400 })
  }

  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.RESEND_FROM_EMAIL
  if (!apiKey || !from) {
    console.error('Contact form email is not configured: set RESEND_API_KEY and RESEND_FROM_EMAIL.')
    return Response.json({ error: 'Email delivery is not configured.' }, { status: 503 })
  }

  try {
    const providerResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [recipient],
        reply_to: email,
        subject: `Portfolio inquiry from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nWebsite: ${website}\nPlan: ${plan || 'Not selected'}\n\nMessage:\n${message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    })

    if (!providerResponse.ok) {
      console.error(`Contact form email provider returned ${providerResponse.status}.`)
      return Response.json({ error: 'Could not send your message.' }, { status: 502 })
    }

    return Response.json({ sent: true }, { headers: { 'Cache-Control': 'no-store' } })
  } catch (error) {
    console.error('Contact form email provider request failed', error)
    return Response.json({ error: 'Could not send your message.' }, { status: 502 })
  }
}
