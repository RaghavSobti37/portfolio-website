/**
 * POST /api/resume-lead
 * Sheets (CoreKnot SA) + Gmail SMTP with resume PDF.
 */
import { processResumeLead } from './lib/resumeLeadCore.mjs';

// Best-effort per-instance throttle (Vercel has no shared store here): each request
// sends an email from Raghav's Gmail, so cap bursts per client IP and per recipient.
const hits = new Map();
function limited(key, max, windowMs) {
  const now = Date.now();
  if (hits.size > 5000) for (const [k, v] of hits) if (v.reset <= now) hits.delete(k);
  const entry = hits.get(key);
  if (!entry || entry.reset <= now) {
    hits.set(key, { count: 1, reset: now + windowMs });
    return false;
  }
  entry.count += 1;
  return entry.count > max;
}

function clientIp(req) {
  const real = String(req.headers['x-real-ip'] || '').trim();
  if (real) return real;
  return String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '').split(',')[0].trim();
}

// Same-origin only: the site calls this as /api/resume-lead, so no CORS headers are sent.
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'POST only' });
  if (limited(`ip:${clientIp(req)}`, 5, 60 * 60 * 1000)) {
    return res.status(429).json({ ok: false, error: 'Too many requests. Please try again later.' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ ok: false, error: 'Invalid JSON' });
    }
  }
  body = body && typeof body === 'object' ? body : {};
  const to = String(body.email || '').trim().toLowerCase();
  if (to && limited(`to:${to}`, 3, 24 * 60 * 60 * 1000)) {
    return res.status(429).json({ ok: false, error: 'This resume was already sent to that address. Please check your inbox.' });
  }

  const result = await processResumeLead(body, process.env);
  if (!result.ok) {
    return res.status(result.status || 500).json({ ok: false, error: result.error });
  }
  return res.status(200).json({ ok: true });
}
