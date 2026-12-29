'use strict';

const path = require('path');
const crypto = require('crypto');
const express = require('express');

// Load local .env if present (not present/needed on Cloud Run)
try {
  process.loadEnvFile?.(path.join(__dirname, '.env'));
} catch (err) {
  if (err && err.code !== 'ENOENT') throw err;
}

const { db, adminAuth, getSiteData, invalidateCache } = require('./lib/db');
const {
  cleanText,
  cleanUrl,
  cleanLocalizedText,
  cleanLocalizedHtml,
  cleanSlug,
  cleanTags,
} = require('./lib/sanitize');
const views = require('./lib/views');

const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || 'admin@aurenisdanismanlik.com').toLowerCase();
const ALLOWED_PAGE_IDS = new Set(['home', 'corporate', 'services', 'team', 'gallery', 'articles', 'contact']);
const SAFE_DOC_ID_RE = /^[A-Za-z0-9_-]{1,128}$/;

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: false }));

// Static assets (images, CSS, JS bundles, video, favicon)
app.use(
  express.static(path.join(__dirname, 'public'), {
    maxAge: '1h',
  })
);

// Health endpoint
app.get('/healthz', (_req, res) => {
  res.json({ ok: true });
});

// Serve admin-uploaded images persistently from Firestore
app.get('/media/:id', async (req, res, next) => {
  try {
    const id = cleanSlug(req.params.id, '');
    if (!id) return res.status(404).end();
    const snap = await db.collection('media').doc(id).get();
    if (!snap.exists) return res.status(404).end();
    const data = snap.data();
    const buf = Buffer.from(data.dataBase64 || '', 'base64');
    res.setHeader('Content-Type', data.mimeType || 'image/jpeg');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.send(buf);
  } catch (err) {
    next(err);
  }
});

// ============================================================================
// Public Bilingual SSR Routes (TR & EN)
// ============================================================================

app.get('/', async (_req, res, next) => {
  try {
    const site = await getSiteData();
    res.send(views.renderHomePage(site, 'tr'));
  } catch (err) { next(err); }
});

app.get('/en', async (_req, res, next) => {
  try {
    const site = await getSiteData();
    res.send(views.renderHomePage(site, 'en'));
  } catch (err) { next(err); }
});

app.get('/kurumsal', async (_req, res, next) => {
  try {
    const site = await getSiteData();
    res.send(views.renderCorporatePage(site, 'tr'));
  } catch (err) { next(err); }
});

app.get('/en/about', async (_req, res, next) => {
  try {
    const site = await getSiteData();
    res.send(views.renderCorporatePage(site, 'en'));
  } catch (err) { next(err); }
});

app.get('/hizmetler', async (_req, res, next) => {
  try {
    const site = await getSiteData();
    res.send(views.renderServicesPage(site, 'tr'));
  } catch (err) { next(err); }
});

app.get('/en/services', async (_req, res, next) => {
  try {
    const site = await getSiteData();
    res.send(views.renderServicesPage(site, 'en'));
  } catch (err) { next(err); }
});

app.get('/danismanlarimiz', async (_req, res, next) => {
  try {
    const site = await getSiteData();
    res.send(views.renderTeamPage(site, 'tr'));
  } catch (err) { next(err); }
});

app.get('/en/consultants', async (_req, res, next) => {
  try {
    const site = await getSiteData();
    res.send(views.renderTeamPage(site, 'en'));
  } catch (err) { next(err); }
});

app.get('/galeri', async (_req, res, next) => {
  try {
    const site = await getSiteData();
    res.send(views.renderGalleryPage(site, 'tr'));
  } catch (err) { next(err); }
});

app.get('/en/gallery', async (_req, res, next) => {
  try {
    const site = await getSiteData();
    res.send(views.renderGalleryPage(site, 'en'));
  } catch (err) { next(err); }
});

app.get('/makaleler', async (req, res, next) => {
  try {
    const site = await getSiteData();
    res.send(views.renderArticlesPage(site, 'tr', req.query));
  } catch (err) { next(err); }
});

app.get('/en/articles', async (req, res, next) => {
  try {
    const site = await getSiteData();
    res.send(views.renderArticlesPage(site, 'en', req.query));
  } catch (err) { next(err); }
});

app.get('/makaleler/:slug', async (req, res, next) => {
  try {
    const site = await getSiteData();
    const slug = req.params.slug;
    const article = site.articles.find(
      (a) => a.published !== false && (a.slug?.tr === slug || a.id === slug)
    );
    if (!article) return res.status(404).send(views.renderNotFoundPage(site, 'tr'));
    res.send(views.renderArticleDetailPage(site, 'tr', article));
  } catch (err) { next(err); }
});

app.get('/en/articles/:slug', async (req, res, next) => {
  try {
    const site = await getSiteData();
    const slug = req.params.slug;
    const article = site.articles.find(
      (a) => a.published !== false && (a.slug?.en === slug || a.id === slug)
    );
    if (!article) return res.status(404).send(views.renderNotFoundPage(site, 'en'));
    res.send(views.renderArticleDetailPage(site, 'en', article));
  } catch (err) { next(err); }
});

app.get('/iletisim', async (_req, res, next) => {
  try {
    const site = await getSiteData();
    res.send(views.renderContactPage(site, 'tr'));
  } catch (err) { next(err); }
});

app.get('/en/contact', async (_req, res, next) => {
  try {
    const site = await getSiteData();
    res.send(views.renderContactPage(site, 'en'));
  } catch (err) { next(err); }
});

// Admin Panel Shell
app.get('/admin', (_req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.send(views.renderAdminShell());
});

// ============================================================================
// Public Contact Form API (stores validated inquiries in Firestore)
// ============================================================================

const contactRateMap = new Map();
const RATE_WINDOW_MS = 60 * 60 * 1000;
const RATE_COOLDOWN_MS = 5000;
const RATE_MAX_PER_HOUR = 10;
const RATE_MAP_MAX_KEYS = 1000;

function checkContactRateLimit(ip, now) {
  if (contactRateMap.size > RATE_MAP_MAX_KEYS) {
    for (const [key, entry] of contactRateMap) {
      if (now - entry.lastAt > RATE_WINDOW_MS) contactRateMap.delete(key);
    }
    if (contactRateMap.size > RATE_MAP_MAX_KEYS) {
      const oldestKey = contactRateMap.keys().next().value;
      if (oldestKey !== undefined) contactRateMap.delete(oldestKey);
    }
  }
  const entry = contactRateMap.get(ip);
  if (!entry) return { ok: true, entry: { lastAt: 0, timestamps: [] } };
  const recent = entry.timestamps.filter((ts) => now - ts < RATE_WINDOW_MS);
  if (now - entry.lastAt < RATE_COOLDOWN_MS) {
    return { ok: false, reason: 'cooldown' };
  }
  if (recent.length >= RATE_MAX_PER_HOUR) {
    return { ok: false, reason: 'hourly' };
  }
  return { ok: true, entry: { lastAt: entry.lastAt, timestamps: recent } };
}

app.post('/api/contact', async (req, res, next) => {
  try {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const now = Date.now();
    const rate = checkContactRateLimit(ip, now);
    if (!rate.ok) {
      return res.status(429).json({
        error:
          rate.reason === 'hourly'
            ? 'Çok fazla mesaj gönderildi. Lütfen daha sonra tekrar deneyin.'
            : 'Lütfen yeni bir mesaj göndermeden önce birkaç saniye bekleyin.',
      });
    }

    const name = cleanText(req.body.name, 120);
    const email = cleanText(req.body.email, 160);
    const company = cleanText(req.body.company, 160);
    const phone = cleanText(req.body.phone, 40);
    const subject = cleanText(req.body.subject, 200);
    const message = cleanText(req.body.message, 4000);
    const lang = req.body.lang === 'en' ? 'en' : 'tr';

    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        error: lang === 'en' ? 'Please fill in all required fields.' : 'Lütfen zorunlu alanları doldurun.',
      });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        error: lang === 'en' ? 'Please enter a valid email address.' : 'Lütfen geçerli bir e-posta adresi girin.',
      });
    }

    rate.entry.lastAt = now;
    rate.entry.timestamps.push(now);
    contactRateMap.set(ip, rate.entry);

    const ref = db.collection('messages').doc();
    await ref.set({
      name,
      email,
      company,
      phone,
      subject,
      message,
      lang,
      status: 'new',
      createdAt: new Date().toISOString(),
    });

    res.status(201).json({ ok: true, id: ref.id });
  } catch (err) {
    next(err);
  }
});

// ============================================================================
// Admin API Middleware (Firebase Auth ID Token + Verified Exact Admin Email)
// ============================================================================

async function requireAdmin(req, res, next) {
  try {
    const authHeader = String(req.headers.authorization || '');
    if (!authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Oturum doğrulaması gerekli.' });
    }
    const idToken = authHeader.slice(7).trim();
    const decoded = await adminAuth.verifyIdToken(idToken);
    if (
      !decoded.email ||
      decoded.email_verified !== true ||
      decoded.email.toLowerCase() !== ADMIN_EMAIL
    ) {
      return res.status(403).json({ error: 'Bu hesaba yönetim paneli yetkisi tanımlı değil.' });
    }
    req.adminUser = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Geçersiz veya süresi dolmuş oturum.' });
  }
}

app.use('/api/admin', requireAdmin);

app.get('/api/admin/content', async (_req, res, next) => {
  try {
    const site = await getSiteData(true);
    const msgSnap = await db.collection('messages').orderBy('createdAt', 'desc').limit(100).get();
    const messages = msgSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    res.json({ site, messages });
  } catch (err) { next(err); }
});

// Settings
app.put('/api/admin/settings', async (req, res, next) => {
  try {
    const site = await getSiteData(true);
    const updated = {
      ...site.settings,
      siteName: cleanText(req.body.siteName, 120) || site.settings.siteName,
      website: cleanText(req.body.website, 120),
      phone: cleanText(req.body.phone, 40),
      email: cleanText(req.body.email, 120),
      slogan: cleanLocalizedText(req.body.slogan, 240),
      address: cleanLocalizedText(req.body.address, 400),
      workingHours: cleanLocalizedText(req.body.workingHours, 240),
      videoTitle: cleanLocalizedText(req.body.videoTitle, 200),
      videoText: cleanLocalizedText(req.body.videoText, 600),
      footerText: cleanLocalizedText(req.body.footerText, 400),
      updatedAt: new Date().toISOString(),
    };
    await db.collection('settings').doc('site').set(updated, { merge: true });
    invalidateCache();
    res.json({ ok: true });
  } catch (err) { next(err); }
});

// Pages
app.put('/api/admin/pages/:id', async (req, res, next) => {
  try {
    const id = req.params.id;
    if (!ALLOWED_PAGE_IDS.has(id)) {
      return res.status(400).json({ error: 'Geçersiz sayfa kimliği.' });
    }
    const existing = await db.collection('pages').doc(id).get();
    const prev = existing.exists ? existing.data() : { order: 1 };
    const updated = {
      order: prev.order || 1,
      menuTitle: cleanLocalizedText(req.body.menuTitle, 60),
      title: cleanLocalizedText(req.body.title, 200),
      subtitle: cleanLocalizedText(req.body.subtitle, 500),
      body: cleanLocalizedHtml(req.body.body),
      seoDescription: cleanLocalizedText(req.body.seoDescription, 320),
      image: cleanUrl(req.body.image, 500) || prev.image || '',
      updatedAt: new Date().toISOString(),
    };
    await db.collection('pages').doc(id).set(updated, { merge: true });
    invalidateCache();
    res.json({ ok: true });
  } catch (err) { next(err); }
});

// Articles CRUD
function buildArticlePayload(body) {
  const title = cleanLocalizedText(body.title, 220);
  const slugTr = cleanSlug(body.slug?.tr || title.tr, 'makale');
  const slugEn = cleanSlug(body.slug?.en || title.en, 'article');
  const dateStr = /^\d{4}-\d{2}-\d{2}$/.test(String(body.date || ''))
    ? String(body.date)
    : new Date().toISOString().slice(0, 10);

  return {
    published: body.published !== false,
    date: dateStr,
    author: cleanText(body.author, 120) || 'Aurenis Danışmanlık',
    image: cleanUrl(body.image, 500) || '/img/dogal-urunler.jpg',
    slug: { tr: slugTr, en: slugEn },
    title,
    category: cleanLocalizedText(body.category, 80),
    tags: {
      tr: cleanTags(body.tags?.tr),
      en: cleanTags(body.tags?.en),
    },
    excerpt: cleanLocalizedText(body.excerpt, 500),
    body: cleanLocalizedHtml(body.body),
    updatedAt: new Date().toISOString(),
  };
}

app.post('/api/admin/articles', async (req, res, next) => {
  try {
    const payload = buildArticlePayload(req.body);
    if (!payload.title.tr || !payload.title.en) {
      return res.status(400).json({ error: 'Türkçe ve İngilizce başlık zorunludur.' });
    }
    const id = `${payload.slug.tr.slice(0, 40)}-${crypto.randomBytes(3).toString('hex')}`;
    await db.collection('articles').doc(id).set(payload);
    invalidateCache();
    res.status(201).json({ ok: true, id });
  } catch (err) { next(err); }
});

app.put('/api/admin/articles/:id', async (req, res, next) => {
  try {
    const id = cleanSlug(req.params.id, '');
    if (!id) return res.status(400).json({ error: 'Geçersiz makale kimliği.' });
    const payload = buildArticlePayload(req.body);
    await db.collection('articles').doc(id).set(payload, { merge: true });
    invalidateCache();
    res.json({ ok: true });
  } catch (err) { next(err); }
});

app.delete('/api/admin/articles/:id', async (req, res, next) => {
  try {
    const id = cleanSlug(req.params.id, '');
    if (!id) return res.status(400).json({ error: 'Geçersiz makale kimliği.' });
    await db.collection('articles').doc(id).delete();
    invalidateCache();
    res.json({ ok: true });
  } catch (err) { next(err); }
});

// Gallery CRUD
function buildGalleryPayload(body) {
  return {
    type: body.type === 'video' ? 'video' : 'image',
    order: Math.max(1, Math.min(999, parseInt(body.order, 10) || 1)),
    published: body.published !== false,
    src: cleanUrl(body.src, 500),
    poster: cleanUrl(body.poster, 500),
    title: cleanLocalizedText(body.title, 160),
    description: cleanLocalizedText(body.description, 500),
    updatedAt: new Date().toISOString(),
  };
}

app.post('/api/admin/gallery', async (req, res, next) => {
  try {
    const payload = buildGalleryPayload(req.body);
    if (!payload.src || !payload.title.tr) {
      return res.status(400).json({ error: 'Medya adresi ve başlık zorunludur.' });
    }
    const id = `g-${crypto.randomBytes(4).toString('hex')}`;
    await db.collection('gallery').doc(id).set(payload);
    invalidateCache();
    res.status(201).json({ ok: true, id });
  } catch (err) { next(err); }
});

app.put('/api/admin/gallery/:id', async (req, res, next) => {
  try {
    const id = cleanSlug(req.params.id, '');
    if (!id) return res.status(400).json({ error: 'Geçersiz galeri kimliği.' });
    const payload = buildGalleryPayload(req.body);
    await db.collection('gallery').doc(id).set(payload, { merge: true });
    invalidateCache();
    res.json({ ok: true });
  } catch (err) { next(err); }
});

app.delete('/api/admin/gallery/:id', async (req, res, next) => {
  try {
    const id = cleanSlug(req.params.id, '');
    if (!id) return res.status(400).json({ error: 'Geçersiz galeri kimliği.' });
    await db.collection('gallery').doc(id).delete();
    invalidateCache();
    res.json({ ok: true });
  } catch (err) { next(err); }
});

// Services CRUD
function buildServicePayload(body) {
  return {
    order: Math.max(1, Math.min(99, parseInt(body.order, 10) || 1)),
    published: body.published !== false,
    image: cleanUrl(body.image, 500) || '/img/marka-stratejisi.jpg',
    title: cleanLocalizedText(body.title, 180),
    summary: cleanLocalizedText(body.summary, 400),
    body: cleanLocalizedHtml(body.body),
    updatedAt: new Date().toISOString(),
  };
}

app.post('/api/admin/services', async (req, res, next) => {
  try {
    const payload = buildServicePayload(req.body);
    if (!payload.title.tr || !payload.title.en) {
      return res.status(400).json({ error: 'Türkçe ve İngilizce hizmet adı zorunludur.' });
    }
    const id = `${cleanSlug(payload.title.tr, 'hizmet').slice(0, 32)}-${crypto.randomBytes(2).toString('hex')}`;
    await db.collection('services').doc(id).set(payload);
    invalidateCache();
    res.status(201).json({ ok: true, id });
  } catch (err) { next(err); }
});

app.put('/api/admin/services/:id', async (req, res, next) => {
  try {
    const id = cleanSlug(req.params.id, '');
    if (!id) return res.status(400).json({ error: 'Geçersiz hizmet kimliği.' });
    const payload = buildServicePayload(req.body);
    await db.collection('services').doc(id).set(payload, { merge: true });
    invalidateCache();
    res.json({ ok: true });
  } catch (err) { next(err); }
});

app.delete('/api/admin/services/:id', async (req, res, next) => {
  try {
    const id = cleanSlug(req.params.id, '');
    if (!id) return res.status(400).json({ error: 'Geçersiz hizmet kimliği.' });
    await db.collection('services').doc(id).delete();
    invalidateCache();
    res.json({ ok: true });
  } catch (err) { next(err); }
});

// Team CRUD
function buildTeamPayload(body) {
  return {
    order: Math.max(1, Math.min(99, parseInt(body.order, 10) || 1)),
    published: body.published !== false,
    name: cleanText(body.name, 120),
    photo: cleanUrl(body.photo, 500) || '/img/ekip-selin-akyurek.jpg',
    role: cleanLocalizedText(body.role, 160),
    bio: cleanLocalizedText(body.bio, 1200),
    email: cleanText(body.email, 120),
    linkedin: cleanUrl(body.linkedin, 300),
    updatedAt: new Date().toISOString(),
  };
}

app.post('/api/admin/team', async (req, res, next) => {
  try {
    const payload = buildTeamPayload(req.body);
    if (!payload.name) return res.status(400).json({ error: 'Ad Soyad zorunludur.' });
    const id = `${cleanSlug(payload.name, 'danisman').slice(0, 32)}-${crypto.randomBytes(2).toString('hex')}`;
    await db.collection('team').doc(id).set(payload);
    invalidateCache();
    res.status(201).json({ ok: true, id });
  } catch (err) { next(err); }
});

app.put('/api/admin/team/:id', async (req, res, next) => {
  try {
    const id = cleanSlug(req.params.id, '');
    if (!id) return res.status(400).json({ error: 'Geçersiz danışman kimliği.' });
    const payload = buildTeamPayload(req.body);
    await db.collection('team').doc(id).set(payload, { merge: true });
    invalidateCache();
    res.json({ ok: true });
  } catch (err) { next(err); }
});

app.delete('/api/admin/team/:id', async (req, res, next) => {
  try {
    const id = cleanSlug(req.params.id, '');
    if (!id) return res.status(400).json({ error: 'Geçersiz danışman kimliği.' });
    await db.collection('team').doc(id).delete();
    invalidateCache();
    res.json({ ok: true });
  } catch (err) { next(err); }
});

// Media upload (persisted in Firestore)
app.post('/api/admin/media', async (req, res, next) => {
  try {
    const mimeType = String(req.body.mimeType || '');
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(mimeType)) {
      return res.status(400).json({ error: 'Yalnızca JPEG, PNG veya WebP görselleri yüklenebilir.' });
    }
    const dataBase64 = String(req.body.dataBase64 || '');
    if (!dataBase64 || dataBase64.length > 700000) {
      return res.status(400).json({ error: 'Görsel boyutu en fazla 480 KB olabilir.' });
    }
    const id = `img-${crypto.randomBytes(6).toString('hex')}`;
    await db.collection('media').doc(id).set({
      filename: cleanText(req.body.filename, 160) || `${id}.jpg`,
      mimeType,
      dataBase64,
      createdAt: new Date().toISOString(),
    });
    res.status(201).json({ ok: true, id, url: `/media/${id}` });
  } catch (err) { next(err); }
});

// Contact Messages management
app.patch('/api/admin/messages/:id', async (req, res, next) => {
  try {
    const id = String(req.params.id || '');
    if (!SAFE_DOC_ID_RE.test(id)) {
      return res.status(400).json({ error: 'Geçersiz mesaj kimliği.' });
    }
    const status = ['new', 'read', 'archived'].includes(req.body.status) ? req.body.status : 'read';
    const ref = db.collection('messages').doc(id);
    const snap = await ref.get();
    if (!snap.exists) {
      return res.status(404).json({ error: 'Mesaj bulunamadı.' });
    }
    await ref.update({ status });
    res.json({ ok: true });
  } catch (err) { next(err); }
});

app.delete('/api/admin/messages/:id', async (req, res, next) => {
  try {
    const id = String(req.params.id || '');
    if (!SAFE_DOC_ID_RE.test(id)) {
      return res.status(400).json({ error: 'Geçersiz mesaj kimliği.' });
    }
    await db.collection('messages').doc(id).delete();
    res.json({ ok: true });
  } catch (err) { next(err); }
});

// 404 Handler
app.use(async (req, res) => {
  const lang = req.path.startsWith('/en') ? 'en' : 'tr';
  try {
    const site = await getSiteData();
    res.status(404).send(views.renderNotFoundPage(site, lang));
  } catch {
    res.status(404).send('Not Found');
  }
});

// Error Handler
app.use((err, req, res, _next) => {
  console.error('Server error:', err);
  if (req.path.startsWith('/api/')) {
    return res.status(500).json({ error: 'Sunucu hatası oluştu.' });
  }
  res.status(500).send('Sunucu hatası oluştu.');
});

const PORT = Number(process.env.PORT) || 8080;
const HOST = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';

app.listen(PORT, HOST, () => {
  console.log(`Aurenis CMS listening on http://localhost:${PORT}`);
});
