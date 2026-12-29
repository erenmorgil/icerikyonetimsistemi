'use strict';

const sanitizeHtml = require('sanitize-html');

const RICH_HTML_OPTIONS = {
  allowedTags: [
    'p', 'br', 'strong', 'b', 'em', 'i', 'u',
    'h2', 'h3', 'h4', 'ul', 'ol', 'li',
    'blockquote', 'a', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'hr', 'span',
  ],
  allowedAttributes: {
    a: ['href', 'target', 'rel'],
    th: ['colspan', 'rowspan'],
    td: ['colspan', 'rowspan'],
  },
  allowedSchemes: ['http', 'https', 'mailto', 'tel'],
  transformTags: {
    a: sanitizeHtml.simpleTransform('a', { rel: 'noopener noreferrer' }),
  },
};

function cleanRichHtml(input) {
  if (typeof input !== 'string') return '';
  return sanitizeHtml(input, RICH_HTML_OPTIONS).trim();
}

function cleanText(input, maxLen = 500) {
  if (typeof input !== 'string') return '';
  return input.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, maxLen);
}

function cleanUrl(input, maxLen = 500) {
  const s = cleanText(input, maxLen);
  if (!s) return '';
  if (s.startsWith('/') && !s.startsWith('//')) return s;
  if (/^https?:\/\/[^\s]+$/i.test(s)) return s;
  return '';
}

function cleanLocalizedText(obj, maxLen = 500) {
  return {
    tr: cleanText(obj && obj.tr, maxLen),
    en: cleanText(obj && obj.en, maxLen),
  };
}

function cleanLocalizedHtml(obj) {
  return {
    tr: cleanRichHtml(obj && obj.tr),
    en: cleanRichHtml(obj && obj.en),
  };
}

function cleanSlug(input, fallback = 'yazi') {
  const map = {
    ç: 'c', Ç: 'c', ğ: 'g', Ğ: 'g', ı: 'i', İ: 'i',
    ö: 'o', Ö: 'o', ş: 's', Ş: 's', ü: 'u', Ü: 'u',
  };
  const base = String(input || '')
    .replace(/[çÇğĞıİöÖşŞüÜ]/g, (ch) => map[ch] || ch)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 96);
  return base || fallback;
}

function cleanTags(input) {
  const arr = Array.isArray(input)
    ? input
    : typeof input === 'string'
      ? input.split(',')
      : [];
  const seen = new Set();
  const out = [];
  for (const raw of arr) {
    const t = cleanText(String(raw || ''), 48);
    if (t && !seen.has(t.toLowerCase())) {
      seen.add(t.toLowerCase());
      out.push(t);
    }
    if (out.length >= 12) break;
  }
  return out;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

module.exports = {
  cleanRichHtml,
  cleanText,
  cleanUrl,
  cleanLocalizedText,
  cleanLocalizedHtml,
  cleanSlug,
  cleanTags,
  escapeHtml,
};
