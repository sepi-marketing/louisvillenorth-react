// Optional serverless contact endpoint (Vercel-style). GitHub Pages cannot run it; on a host that can, set
// RESEND_API_KEY (a Resend key for a verified louisvillenorthcampground.com sender) and point
// VITE_CONTACT_FORM_ENDPOINT (and optionally VITE_NEWSLETTER_ENDPOINT) at /api/contact.
// Accepts the contact form (Name, Email, Message) and the newsletter form (Email only), like the live site.
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).end();
  }
  if (!req.headers['content-type']?.startsWith('application/json')) return res.status(415).end();
  if (req.headers.origin && req.headers.origin !== 'https://' + req.headers.host) return res.status(403).end();

  const data = req.body || {};
  const str = (v) => (typeof v === 'string' ? v.trim() : '');
  const name = str(data.Name), email = str(data.Email), message = str(data.Message);
  const subject = str(data._subject).slice(0, 120) || 'Website message – Louisville North Campground';
  if (data.company || name.length > 200 || message.length > 10000 ||
      email.length > 254 || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) {
    return res.status(400).json({ ok: false });
  }
  const key = process.env.RESEND_API_KEY;
  if (!key) return res.status(503).json({ ok: false });
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: 'Louisville North Campground <website@louisvillenorthcampground.com>',
        to: ['louisvillenorthcamp@gmail.com'],
        reply_to: email,
        subject,
        text: (name ? 'Name: ' + name + '\n' : '') + 'Email: ' + email + (message ? '\n\n' + message : ''),
      }),
      signal: AbortSignal.timeout(15000),
    });
    const result = await response.json();
    if (response.ok && result.id) {
      console.info('Contact email accepted', result.id);
      return res.status(200).json({ ok: true, id: result.id });
    }
    console.error('Contact email rejected', response.status, result.name);
  } catch {
    console.error('Contact email service unavailable');
  }
  return res.status(502).json({ ok: false });
}
