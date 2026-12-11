import { validate } from '../backend/server.js'

const RESEND_URL = 'https://api.resend.com/emails'
const DEFAULT_TO = 'guilhermealmreis@gmail.com'
const DEFAULT_FROM = 'Portfolio <onboarding@resend.dev>'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'method not allowed' })
  }

  if (Number(req.headers['content-length']) > 10_000) {
    return res.status(400).json({ error: 'body too large' })
  }

  let body
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body
  } catch {
    return res.status(400).json({ error: 'invalid JSON' })
  }

  const { errors, data } = validate(body)
  if (errors.length) {
    return res.status(422).json({ errors })
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('RESEND_API_KEY is not set')
    return res.status(500).json({ error: 'internal error' })
  }

  try {
    const response = await fetch(RESEND_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || DEFAULT_FROM,
        to: [process.env.CONTACT_TO || DEFAULT_TO],
        reply_to: data.email,
        subject: `[Portfolio] ${data.name.replace(/[\r\n]+/g, ' ')}`,
        text: `From: ${data.name} <${data.email}>\n\n${data.message}`,
      }),
    })

    if (!response.ok) {
      console.error('Resend error:', response.status, await response.text())
      return res.status(502).json({ error: 'delivery failed' })
    }

    return res.status(201).json({ ok: true })
  } catch (error) {
    console.error('Error sending contact email:', error)
    return res.status(500).json({ error: 'internal error' })
  }
}
