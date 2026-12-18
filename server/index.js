// Node.js server for the Sherlock website.
//  - Serves the built React app from /dist (run `npm run build` first).
//  - POST /api/contact  stores demo / contact requests in data/leads.jsonl and,
//    if CONTACT_WEBHOOK_URL is set, forwards them (Slack, Zapier, CRM, ...).
//  - GET  /api/health   for uptime checks.
import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const DATA_DIR = process.env.DATA_DIR || path.join(ROOT, 'data');
const PORT = Number(process.env.PORT) || 3000;
const WEBHOOK = process.env.CONTACT_WEBHOOK_URL || '';

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '20kb' }));

// Basic security headers.
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  next();
});

app.get('/api/health', (req, res) => res.json({ ok: true }));

// Small in-memory rate limit: 5 submissions per IP per 10 minutes.
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const clean = (v, max) => String(v ?? '').trim().slice(0, max);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

app.post('/api/contact', async (req, res) => {
  const body = req.body || {};
  if (body.website) return res.json({ ok: true }); // honeypot: silently drop bots
  if (limited(req.ip)) return res.status(429).json({ ok: false, error: 'Too many requests' });

  const lead = {
    at: new Date().toISOString(),
    name: clean(body.name, 120),
    email: clean(body.email, 200),
    company: clean(body.company, 160),
    interest: clean(body.interest, 60),
    message: clean(body.message, 4000),
  };
  if (!lead.name || !EMAIL.test(lead.email)) {
    return res.status(400).json({ ok: false, error: 'Name and a valid email are required' });
  }

  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.appendFile(path.join(DATA_DIR, 'leads.jsonl'), JSON.stringify(lead) + '\n');
  } catch (err) {
    console.error('Could not store lead:', err.message);
    return res.status(500).json({ ok: false });
  }

  if (WEBHOOK) {
    fetch(WEBHOOK, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: `New ${lead.interest || 'contact'} request from ${lead.name} (${lead.email}, ${lead.company || 'no company'}): ${lead.message}`, lead }),
    }).catch((err) => console.error('Webhook failed:', err.message));
  }
  res.json({ ok: true });
});

// Static files from the React build, with long caching for hashed assets.
app.use('/assets', express.static(path.join(DIST, 'assets'), { maxAge: '30d' }));
app.use(express.static(DIST, { maxAge: '1h' }));
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api/')) return next();
  res.sendFile(path.join(DIST, 'index.html'), (err) => {
    if (err) res.status(500).send('Build not found. Run "npm run build" first.');
  });
});

app.listen(PORT, () => console.log(`Sherlock site running on http://localhost:${PORT}`));
