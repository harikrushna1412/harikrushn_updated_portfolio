/*
 * Vercel serverless function backing the contact form.
 *
 * Vercel serves anything under /api alongside the static Vite build, so this
 * needs no extra config. The Resend key stays server-side and never reaches
 * the browser.
 *
 * Env: RESEND_API_KEY  (Vercel project settings, and .env.local for dev)
 */

/*
 * Both addresses are overridable from the environment so a delivery problem
 * can be fixed in Vercel's settings without a code change.
 *
 * IMPORTANT: on Resend's shared domain (onboarding@resend.dev) you can only
 * deliver to the email address the Resend ACCOUNT was registered with. If that
 * differs from the address below, Resend answers 403 and nothing is sent — set
 * CONTACT_TO to your Resend account email, or verify your own domain and set
 * CONTACT_FROM to an address on it.
 */
const TO = process.env.CONTACT_TO || 'harikrushn1412@gmail.com';
const FROM = process.env.CONTACT_FROM || 'Portfolio <onboarding@resend.dev>';

const SERVICES = { web: 'Web', mobile: 'Mobile', other: 'Other' };

const LIMITS = { name: 100, email: 200, message: 4000 };

// Best-effort throttle. Serverless instances are recycled, so this only slows
// down bursts from one warm instance — it is a speed bump, not a security
// control. The honeypot and validation below do the real work.
const hits = new Map();
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 5;

function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 500) hits.clear(); // crude cap so this can't grow unbounded
  return recent.length > MAX_PER_WINDOW;
}

const clean = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
  );

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('RESEND_API_KEY is not set');
    return res.status(500).json({ error: 'Email is not configured yet. Please email me directly.' });
  }

  const body = typeof req.body === 'string' ? safeParse(req.body) : req.body || {};

  // Honeypot — a real person never fills a field they cannot see. Answer 200
  // so the bot believes it succeeded and doesn't retry.
  if (clean(body.company, 100)) return res.status(200).json({ ok: true });

  const name = clean(body.name, LIMITS.name);
  const email = clean(body.email, LIMITS.email);
  const service = SERVICES[body.service] ? body.service : '';
  const message = clean(body.message, LIMITS.message);

  const errors = [];
  if (!name) errors.push('name');
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('email');
  if (!service) errors.push('service');
  if (!message) errors.push('message');
  if (errors.length) {
    return res.status(400).json({ error: `Please check these fields: ${errors.join(', ')}.` });
  }

  const ip =
    (req.headers['x-forwarded-for'] || '').split(',')[0].trim() ||
    req.socket?.remoteAddress ||
    'unknown';
  if (rateLimited(ip)) {
    return res.status(429).json({ error: 'Too many messages just now. Try again in a minute.' });
  }

  const label = SERVICES[service];

  try {
    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: FROM,
        to: [TO],
        // So hitting reply in the mail client goes straight to the sender.
        reply_to: email,
        subject: `Portfolio enquiry — ${label} — ${name}`,
        text: [
          `Name:    ${name}`,
          `Email:   ${email}`,
          `Service: ${label}`,
          '',
          message,
        ].join('\n'),
        html: `
          <div style="font-family:system-ui,-apple-system,sans-serif;line-height:1.6;color:#14130F">
            <h2 style="margin:0 0 16px;font-size:18px">New enquiry from your portfolio</h2>
            <table style="border-collapse:collapse;margin-bottom:20px">
              <tr><td style="padding:4px 16px 4px 0;color:#5F5C55">Name</td><td>${escapeHtml(name)}</td></tr>
              <tr><td style="padding:4px 16px 4px 0;color:#5F5C55">Email</td><td><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
              <tr><td style="padding:4px 16px 4px 0;color:#5F5C55">Service</td><td>${escapeHtml(label)}</td></tr>
            </table>
            <div style="white-space:pre-wrap;padding-top:16px;border-top:1px solid #E4E1DA">${escapeHtml(message)}</div>
          </div>
        `,
      }),
    });

    if (!resendRes.ok) {
      const detail = await resendRes.text().catch(() => '');
      // Logged in full for the Vercel function logs; the client only gets a
      // short code, so provider internals (which echo the account address)
      // never reach a visitor.
      console.error('Resend rejected the send:', resendRes.status, detail);

      if (resendRes.status === 401 || resendRes.status === 403) {
        return res.status(502).json({
          error: 'Email is not set up correctly yet. Please email me directly.',
          code: resendRes.status === 401 ? 'email_auth_failed' : 'email_not_authorised',
        });
      }
      if (resendRes.status === 422) {
        return res.status(502).json({
          error: 'Email was rejected. Please email me directly.',
          code: 'email_rejected',
        });
      }
      return res.status(502).json({
        error: 'Could not send right now. Please email me directly.',
        code: 'email_upstream_error',
      });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Contact send failed:', err);
    return res.status(500).json({ error: 'Something went wrong. Please email me directly.' });
  }
}

function safeParse(s) {
  try {
    return JSON.parse(s);
  } catch {
    return {};
  }
}
