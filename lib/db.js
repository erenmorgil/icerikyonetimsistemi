'use strict';

const fs = require('fs');
const path = require('path');
const admin = require('firebase-admin');
const { getFirestore } = require('firebase-admin/firestore');
const seed = require('./seed');

const firebaseConfig = JSON.parse(
  fs.readFileSync(path.join(__dirname, '..', 'firebase-applet-config.json'), 'utf8')
);

const adminApp = admin.apps.length
  ? admin.apps[0]
  : admin.initializeApp({
      credential: admin.credential.applicationDefault(),
      projectId: firebaseConfig.projectId,
    });

const db = getFirestore(adminApp, firebaseConfig.firestoreDatabaseId);
const adminAuth = admin.auth(adminApp);

const cache = {
  site: null,
  expiresAt: 0,
};

const CACHE_TTL_MS = 10_000;

function invalidateCache() {
  cache.site = null;
  cache.expiresAt = 0;
}

let seedPromise = null;

async function ensureSeeded() {
  if (seedPromise) return seedPromise;
  seedPromise = (async () => {
    const settingsRef = db.collection('settings').doc('site');
    const snap = await settingsRef.get();
    if (snap.exists) return;

    const batch = db.batch();
    batch.set(settingsRef, { ...seed.settings, updatedAt: new Date().toISOString() });

    for (const [id, data] of Object.entries(seed.pages)) {
      batch.set(db.collection('pages').doc(id), { ...data, updatedAt: new Date().toISOString() });
    }
    for (const item of seed.services) {
      const { id, ...rest } = item;
      batch.set(db.collection('services').doc(id), { ...rest, updatedAt: new Date().toISOString() });
    }
    for (const item of seed.team) {
      const { id, ...rest } = item;
      batch.set(db.collection('team').doc(id), { ...rest, updatedAt: new Date().toISOString() });
    }
    for (const item of seed.gallery) {
      const { id, ...rest } = item;
      batch.set(db.collection('gallery').doc(id), { ...rest, updatedAt: new Date().toISOString() });
    }
    for (const item of seed.articles) {
      const { id, ...rest } = item;
      batch.set(db.collection('articles').doc(id), { ...rest, updatedAt: new Date().toISOString() });
    }

    await batch.commit();
    invalidateCache();
  })().catch((err) => {
    seedPromise = null;
    throw err;
  });
  return seedPromise;
}

async function getSiteData(forceRefresh = false) {
  await ensureSeeded();
  const now = Date.now();
  if (!forceRefresh && cache.site && now < cache.expiresAt) {
    return cache.site;
  }

  const [settingsSnap, pagesSnap, servicesSnap, teamSnap, gallerySnap, articlesSnap] = await Promise.all([
    db.collection('settings').doc('site').get(),
    db.collection('pages').get(),
    db.collection('services').get(),
    db.collection('team').get(),
    db.collection('gallery').get(),
    db.collection('articles').get(),
  ]);

  const pages = {};
  pagesSnap.forEach((doc) => {
    pages[doc.id] = { id: doc.id, ...doc.data() };
  });

  const services = servicesSnap.docs
    .map((doc) => ({ id: doc.id, ...doc.data() }))
    .sort((a, b) => (a.order || 99) - (b.order || 99));

  const team = teamSnap.docs
    .map((doc) => ({ id: doc.id, ...doc.data() }))
    .sort((a, b) => (a.order || 99) - (b.order || 99));

  const gallery = gallerySnap.docs
    .map((doc) => ({ id: doc.id, ...doc.data() }))
    .sort((a, b) => (a.order || 99) - (b.order || 99));

  const articles = articlesSnap.docs
    .map((doc) => ({ id: doc.id, ...doc.data() }))
    .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));

  const site = {
    settings: settingsSnap.exists ? settingsSnap.data() : seed.settings,
    pages,
    services,
    team,
    gallery,
    articles,
  };

  cache.site = site;
  cache.expiresAt = now + CACHE_TTL_MS;
  return site;
}

module.exports = {
  db,
  adminAuth,
  firebaseConfig,
  ensureSeeded,
  getSiteData,
  invalidateCache,
};
