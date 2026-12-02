import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import { createServer as createViteServer } from 'vite';
import { DEFAULT_SITE_DATA } from './src/data/defaultSiteData.ts';
import { sanitizePropertyPayload, validateContactForm } from './src/utils/realEstateLogic.ts';
import type {
  BusinessProfile,
  ContactInquiryInput,
  ContactInquiryRecord,
  FaqItem,
  GalleryItem,
  PropertyListing,
  ServiceItem,
  SiteDataPayload,
  TestimonialItem,
} from './src/types/realEstate.ts';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const ROOT_DIR = process.cwd();
const DATA_DIR = path.join(ROOT_DIR, 'data');
const STORE_PATH = path.join(DATA_DIR, 'simani-store.json');

const SESSION_SECRET =
  process.env.SESSION_SECRET && process.env.SESSION_SECRET.trim().length >= 16
    ? process.env.SESSION_SECRET.trim()
    : crypto.randomBytes(32).toString('hex');

interface AdminAuthRecord {
  salt: string;
  hash: string;
  claimedAt: string;
}

interface PersistedStore extends SiteDataPayload {
  inquiries: ContactInquiryRecord[];
  adminAuth: AdminAuthRecord | null;
}

function ensureStore(): PersistedStore {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_PATH)) {
    const initial: PersistedStore = {
      ...DEFAULT_SITE_DATA,
      inquiries: [],
      adminAuth: null,
    };
    fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<PersistedStore>;

    const defaultServiceMap = new Map(DEFAULT_SITE_DATA.services.map((s) => [s.id, s]));
    const services = Array.isArray(parsed.services)
      ? parsed.services.map((srv) => {
          const fallback = defaultServiceMap.get(srv.id);
          if (fallback && (!srv.imageUrl || srv.imageUrl.startsWith('/src/assets/images/'))) {
            return { ...srv, imageUrl: fallback.imageUrl };
          }
          return srv;
        })
      : DEFAULT_SITE_DATA.services;

    const hasLegacyGallery =
      !Array.isArray(parsed.gallery) ||
      parsed.gallery.some((item) => item.imageUrl?.startsWith('/src/assets/images/'));

    return {
      business: { ...DEFAULT_SITE_DATA.business, ...(parsed.business || {}) },
      properties: Array.isArray(parsed.properties) ? parsed.properties : [],
      services,
      faqs: Array.isArray(parsed.faqs) ? parsed.faqs : DEFAULT_SITE_DATA.faqs,
      testimonials: Array.isArray(parsed.testimonials) ? parsed.testimonials : [],
      gallery: hasLegacyGallery ? DEFAULT_SITE_DATA.gallery : parsed.gallery!,
      galleryVideos: DEFAULT_SITE_DATA.galleryVideos,
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
      adminAuth: parsed.adminAuth || null,
    };
  } catch {
    const fallback: PersistedStore = {
      ...DEFAULT_SITE_DATA,
      inquiries: [],
      adminAuth: null,
    };
    return fallback;
  }
}

function writeStore(store: PersistedStore): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpPath = `${STORE_PATH}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(store, null, 2), 'utf8');
  fs.renameSync(tmpPath, STORE_PATH);
}

function toPublicPayload(store: PersistedStore): SiteDataPayload {
  const listingGalleryItems: GalleryItem[] = store.properties
    .filter((p) => p.images.length > 0)
    .map((p) => ({
      id: `listing-gal-${p.id}`,
      title: p.title,
      category:
        p.category === 'Apartment'
          ? 'Apartments'
          : p.category === 'Commercial Property'
            ? 'Commercial'
            : p.category === 'Land & Plot'
              ? 'Land & Plots'
              : 'Residential',
      imageUrl: p.images[0],
      caption: `${p.location} — Verified company property listing`,
      sourceType: 'company_listing' as const,
    }));

  return {
    business: store.business,
    properties: store.properties,
    services: store.services,
    faqs: store.faqs,
    testimonials: store.testimonials,
    gallery: [...listingGalleryItems, ...store.gallery],
    galleryVideos: store.galleryVideos || DEFAULT_SITE_DATA.galleryVideos,
  };
}

function hashPasscode(passcode: string, salt: string): string {
  return crypto.scryptSync(passcode, salt, 64).toString('hex');
}

function timingSafeMatch(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function signSessionToken(): string {
  const exp = Date.now() + 1000 * 60 * 60 * 12; // 12 hours
  const payload = Buffer.from(JSON.stringify({ role: 'owner', exp })).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifySessionToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  if (!timingSafeMatch(sig, expectedSig)) return false;
  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    return decoded.role === 'owner' && typeof decoded.exp === 'number' && decoded.exp > Date.now();
  } catch {
    return false;
  }
}

function requireOwnerAuth(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Owner authentication required.' });
    return;
  }
  const token = authHeader.slice('Bearer '.length).trim();
  if (!verifySessionToken(token)) {
    res.status(401).json({ error: 'Session expired or invalid. Please sign in again.' });
    return;
  }
  next();
}

function isAllowedWebhookUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host === '169.254.169.254' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '5mb' }));

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // Public site payload
  app.get('/api/site-data', (_req, res) => {
    const store = ensureStore();
    res.json(toPublicPayload(store));
  });

  // Contact inquiry submission
  app.post('/api/inquiries', async (req, res) => {
    const body = (req.body || {}) as Partial<ContactInquiryInput>;
    const sanitizedInput: ContactInquiryInput = {
      fullName: String(body.fullName || '').trim(),
      phone: String(body.phone || '').trim(),
      email: String(body.email || '').trim(),
      inquiryType: (body.inquiryType || 'General Inquiry') as ContactInquiryInput['inquiryType'],
      propertyOfInterest: String(body.propertyOfInterest || '').trim(),
      subject: String(body.subject || '').trim(),
      message: String(body.message || '').trim(),
    };

    const validation = validateContactForm(sanitizedInput);
    if (!validation.valid) {
      res.status(400).json({ error: 'Validation failed.', fieldErrors: validation.errors });
      return;
    }

    let deliveryMode: 'portal_recorded' | 'webhook_forwarded' = 'portal_recorded';
    const webhookUrl = (process.env.INQUIRY_WEBHOOK_URL || '').trim();
    if (webhookUrl && isAllowedWebhookUrl(webhookUrl)) {
      try {
        const resp = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            source: 'Simani Real Estate Services Website',
            ...sanitizedInput,
            submittedAt: new Date().toISOString(),
          }),
        });
        if (resp.ok) {
          deliveryMode = 'webhook_forwarded';
        }
      } catch {
        // Keep portal_recorded when optional webhook fails
      }
    }

    const store = ensureStore();
    const record: ContactInquiryRecord = {
      ...sanitizedInput,
      id: `INQ-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
      createdAt: new Date().toISOString(),
      deliveryMode,
    };

    store.inquiries = [record, ...store.inquiries].slice(0, 500);
    writeStore(store);

    res.status(201).json({
      ok: true,
      id: record.id,
      createdAt: record.createdAt,
      deliveryMode,
    });
  });

  // Owner auth status
  app.get('/api/admin/auth-status', (_req, res) => {
    const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
    const store = ensureStore();
    res.json({
      mode: envPasscode ? 'env_configured' : store.adminAuth ? 'claimed' : 'unclaimed',
    });
  });

  // First-run atomic passcode claim (only when env ADMIN_PASSCODE is unset and unclaimed)
  app.post('/api/admin/claim', (req, res) => {
    const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
    if (envPasscode) {
      res.status(409).json({ error: 'Owner passcode is already configured in environment secrets.' });
      return;
    }
    const store = ensureStore();
    if (store.adminAuth) {
      res.status(409).json({ error: 'Owner passcode has already been claimed.' });
      return;
    }

    const passcode = String(req.body?.passcode || '').trim();
    if (passcode.length < 8) {
      res.status(400).json({ error: 'Please choose a passcode of at least 8 characters.' });
      return;
    }

    const salt = crypto.randomBytes(16).toString('hex');
    const hash = hashPasscode(passcode, salt);
    store.adminAuth = {
      salt,
      hash,
      claimedAt: new Date().toISOString(),
    };
    writeStore(store);

    const token = signSessionToken();
    res.status(201).json({ ok: true, token });
  });

  // Owner login
  app.post('/api/admin/login', (req, res) => {
    const passcode = String(req.body?.passcode || '').trim();
    if (!passcode) {
      res.status(400).json({ error: 'Passcode is required.' });
      return;
    }

    const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
    if (envPasscode) {
      if (!timingSafeMatch(passcode, envPasscode)) {
        res.status(401).json({ error: 'Invalid owner passcode.' });
        return;
      }
      res.json({ ok: true, token: signSessionToken() });
      return;
    }

    const store = ensureStore();
    if (!store.adminAuth) {
      res.status(400).json({ error: 'Owner passcode has not been set up yet.' });
      return;
    }

    const attemptHash = hashPasscode(passcode, store.adminAuth.salt);
    if (!timingSafeMatch(attemptHash, store.adminAuth.hash)) {
      res.status(401).json({ error: 'Invalid owner passcode.' });
      return;
    }

    res.json({ ok: true, token: signSessionToken() });
  });

  // Protected Owner Routes
  app.get('/api/owner/inquiries', requireOwnerAuth, (_req, res) => {
    const store = ensureStore();
    res.json({ inquiries: store.inquiries });
  });

  app.patch('/api/owner/business', requireOwnerAuth, (req, res) => {
    const store = ensureStore();
    const patch = (req.body || {}) as Partial<BusinessProfile>;
    store.business = {
      ...store.business,
      businessEmail:
        typeof patch.businessEmail === 'string' && patch.businessEmail.trim()
          ? patch.businessEmail.trim()
          : store.business.businessEmail,
      physicalAddress:
        typeof patch.physicalAddress === 'string' && patch.physicalAddress.trim()
          ? patch.physicalAddress.trim()
          : store.business.physicalAddress,
      operatingHours:
        typeof patch.operatingHours === 'string' && patch.operatingHours.trim()
          ? patch.operatingHours.trim()
          : store.business.operatingHours,
      businessDescription:
        typeof patch.businessDescription === 'string' && patch.businessDescription.trim()
          ? patch.businessDescription.trim()
          : store.business.businessDescription,
      companyStory:
        typeof patch.companyStory === 'string' && patch.companyStory.trim()
          ? patch.companyStory.trim()
          : store.business.companyStory,
      socialLinks:
        patch.socialLinks && typeof patch.socialLinks === 'object'
          ? {
              facebook: String(patch.socialLinks.facebook || '').trim() || undefined,
              instagram: String(patch.socialLinks.instagram || '').trim() || undefined,
              linkedin: String(patch.socialLinks.linkedin || '').trim() || undefined,
            }
          : store.business.socialLinks,
    };
    writeStore(store);
    res.json({ business: store.business });
  });

  app.post('/api/owner/properties', requireOwnerAuth, (req, res) => {
    const result = sanitizePropertyPayload(req.body || {});
    if (!result.valid || !result.data) {
      res.status(400).json({ error: result.error || 'Invalid property payload.' });
      return;
    }
    const now = new Date().toISOString();
    const listing: PropertyListing = {
      id: `simani-${crypto.randomBytes(4).toString('hex')}`,
      ...result.data,
      createdAt: now,
      updatedAt: now,
    };
    const store = ensureStore();
    store.properties = [listing, ...store.properties];
    writeStore(store);
    res.status(201).json({ property: listing });
  });

  app.put('/api/owner/properties/:id', requireOwnerAuth, (req, res) => {
    const { id } = req.params;
    const store = ensureStore();
    const index = store.properties.findIndex((p) => p.id === id);
    if (index === -1) {
      res.status(404).json({ error: 'Property listing not found.' });
      return;
    }
    const result = sanitizePropertyPayload(req.body || {});
    if (!result.valid || !result.data) {
      res.status(400).json({ error: result.error || 'Invalid property payload.' });
      return;
    }
    const updated: PropertyListing = {
      ...store.properties[index],
      ...result.data,
      updatedAt: new Date().toISOString(),
    };
    store.properties[index] = updated;
    writeStore(store);
    res.json({ property: updated });
  });

  app.delete('/api/owner/properties/:id', requireOwnerAuth, (req, res) => {
    const { id } = req.params;
    const store = ensureStore();
    const before = store.properties.length;
    store.properties = store.properties.filter((p) => p.id !== id);
    if (store.properties.length === before) {
      res.status(404).json({ error: 'Property listing not found.' });
      return;
    }
    writeStore(store);
    res.json({ ok: true });
  });

  app.put('/api/owner/services', requireOwnerAuth, (req, res) => {
    const services = req.body?.services as ServiceItem[] | undefined;
    if (!Array.isArray(services)) {
      res.status(400).json({ error: 'Expected services array.' });
      return;
    }
    const store = ensureStore();
    store.services = services.map((s, idx) => ({
      id: String(s.id || `srv-${idx + 1}`),
      number: String(s.number || String(idx + 1).padStart(2, '0')),
      name: String(s.name || '').trim() || 'Real Estate Service',
      summary: String(s.summary || '').trim(),
      details: String(s.details || '').trim(),
      imageUrl: s.imageUrl,
      visualVariant: s.visualVariant || 'photo',
      enabled: Boolean(s.enabled),
      editableNote: String(s.editableNote || '').trim(),
    }));
    writeStore(store);
    res.json({ services: store.services });
  });

  app.put('/api/owner/faqs', requireOwnerAuth, (req, res) => {
    const faqs = req.body?.faqs as FaqItem[] | undefined;
    if (!Array.isArray(faqs)) {
      res.status(400).json({ error: 'Expected faqs array.' });
      return;
    }
    const store = ensureStore();
    store.faqs = faqs
      .filter((f) => String(f.question || '').trim() && String(f.answer || '').trim())
      .map((f, idx) => ({
        id: String(f.id || `faq-${idx + 1}`),
        question: String(f.question).trim(),
        answer: String(f.answer).trim(),
        isPlaceholderAnswer: Boolean(f.isPlaceholderAnswer),
      }));
    writeStore(store);
    res.json({ faqs: store.faqs });
  });

  app.put('/api/owner/testimonials', requireOwnerAuth, (req, res) => {
    const testimonials = req.body?.testimonials as TestimonialItem[] | undefined;
    if (!Array.isArray(testimonials)) {
      res.status(400).json({ error: 'Expected testimonials array.' });
      return;
    }
    const store = ensureStore();
    store.testimonials = testimonials
      .filter((t) => String(t.clientName || '').trim() && String(t.reviewText || '').trim())
      .map((t, idx) => ({
        id: String(t.id || `test-${idx + 1}`),
        clientName: String(t.clientName).trim(),
        roleOrLocation: String(t.roleOrLocation || '').trim(),
        reviewText: String(t.reviewText).trim(),
        rating: typeof t.rating === 'number' && t.rating >= 1 && t.rating <= 5 ? t.rating : null,
        date: String(t.date || '').trim(),
        verified: Boolean(t.verified),
      }));
    writeStore(store);
    res.json({ testimonials: store.testimonials });
  });

  // Dynamic robots.txt and sitemap.xml
  app.get('/robots.txt', (req, res) => {
    const baseUrl = (process.env.APP_URL || `${req.protocol}://${req.get('host')}`).replace(/\/$/, '');
    res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /owner\nSitemap: ${baseUrl}/sitemap.xml\n`);
  });

  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = (process.env.APP_URL || `${req.protocol}://${req.get('host')}`).replace(/\/$/, '');
    const store = ensureStore();
    const staticRoutes = [
      '/',
      '/about',
      '/properties',
      '/services',
      '/gallery',
      '/faqs',
      '/contact',
      '/privacy-policy',
      '/terms',
    ];
    const propertyRoutes = store.properties.map((p) => `/properties/${encodeURIComponent(p.id)}`);
    const urls = [...staticRoutes, ...propertyRoutes]
      .map(
        (route) => `  <url>\n    <loc>${baseUrl}${route}</loc>\n    <changefreq>weekly</changefreq>\n  </url>`,
      )
      .join('\n');

    res
      .type('application/xml')
      .send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`);
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.join(ROOT_DIR, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Simani Real Estate Services server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
