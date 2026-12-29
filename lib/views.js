'use strict';

const { escapeHtml } = require('./sanitize');

const UI = {
  tr: {
    brandSub: 'Turquality Danışmanlık',
    adminBtn: 'Yönetim',
    menuOpen: 'Menüyü aç',
    ctaPrimary: 'Ön Görüşme Talep Et',
    ctaSecondary: 'Hizmetlerimizi İncele',
    heroTag: 'Kozmetik ve Kişisel Bakım Sektörüne Özel',
    heroCaptionLeft: 'İstanbul · Uluslararası Markalaşma Danışmanlığı',
    heroCaptionRight: 'TURQUALITY® & Marka Desteği',
    aboutEyebrow: 'Hakkımızda',
    aboutHeading: 'Kozmetik sektörünü bilen bir danışmanlık ortağı',
    aboutMore: 'Kurumsal sayfamızı inceleyin',
    servicesEyebrow: 'Danışmanlık Hizmetlerimiz',
    servicesHeading: 'Başvurudan küresel raflara uçtan uca destek',
    servicesMore: 'Tüm hizmetleri görüntüle',
    videoEyebrow: 'Tanıtım Filmi',
    galleryEyebrow: 'Galeriden Seçmeler',
    galleryHeading: 'Sahadaki çalışmalarımızdan kareler',
    galleryMore: 'Tüm galeriyi görüntüle',
    articlesEyebrow: 'Makaleler & Rehberler',
    articlesHeading: 'Sektörden güncel analizler',
    articlesMore: 'Tüm makaleleri oku',
    readArticle: 'Makaleyi oku',
    contactBandEyebrow: 'İletişim',
    contactBandHeading: 'Markanızın küresel yolculuğunu birlikte planlayalım',
    contactBandSub: 'Turquality ve Marka Destek Programı uygunluğunuzu değerlendirmek için ücretsiz ön görüşme talep edebilirsiniz.',
    contactBandBtn: 'İletişim Formuna Git',
    addressLabel: 'Adres',
    phoneLabel: 'Telefon',
    emailLabel: 'E-posta',
    hoursLabel: 'Çalışma Saatleri',
    quickLinks: 'Sayfalar',
    contactTitle: 'İletişim Bilgileri',
    filterAll: 'Tümü',
    filterPhotos: 'Fotoğraflar',
    filterVideos: 'Videolar',
    videoSectionHeading: 'Tanıtım Filmi',
    allCategories: 'Tüm Kategoriler',
    activeTagPrefix: 'Etiket filtresi:',
    clearFilter: 'Filtreyi temizle',
    noArticles: 'Bu filtreye uygun makale bulunamadı.',
    backToArticles: 'Tüm makalelere dön',
    categoryLabel: 'Kategori',
    tagsLabel: 'Etiketler',
    formHeading: 'Ücretsiz Ön Görüşme Formu',
    formSub: 'Kısa bilgilerinizi bırakın, kozmetik sektörüne özel danışmanlarımız size dönüş yapsın.',
    fName: 'Ad Soyad *',
    fEmail: 'E-posta Adresi *',
    fCompany: 'Firma / Marka Adı',
    fPhone: 'Telefon',
    fSubject: 'Konu *',
    fMessage: 'Mesajınız *',
    fSubmit: 'Mesajı Gönder',
    fSubjectPlaceholder: 'Örn. Turquality ön değerlendirme talebi',
    fMessagePlaceholder: 'Markanız, ürün grubunuz ve hedef pazarlarınız hakkında kısaca bilgi verebilirsiniz.',
    mapHeading: 'Ofis Konumumuz',
    mapOpenLink: 'Google Haritalar\'da Aç',
    notFoundTitle: 'Sayfa Bulunamadı',
    notFoundText: 'Aradığınız sayfa taşınmış veya kaldırılmış olabilir.',
    backHome: 'Anasayfaya Dön',
  },
  en: {
    brandSub: 'Turquality Consulting',
    adminBtn: 'Admin',
    menuOpen: 'Open menu',
    ctaPrimary: 'Request a Consultation',
    ctaSecondary: 'Explore Services',
    heroTag: 'Dedicated to Cosmetics & Personal Care',
    heroCaptionLeft: 'Istanbul · International Brand Consulting',
    heroCaptionRight: 'TURQUALITY® & Brand Support',
    aboutEyebrow: 'About Us',
    aboutHeading: 'A consulting partner built for the cosmetics sector',
    aboutMore: 'Learn more about us',
    servicesEyebrow: 'Our Consulting Services',
    servicesHeading: 'End-to-end guidance from application to global shelves',
    servicesMore: 'View all services',
    videoEyebrow: 'Promotional Film',
    galleryEyebrow: 'From Our Gallery',
    galleryHeading: 'Snapshots of our work in the field',
    galleryMore: 'Explore full gallery',
    articlesEyebrow: 'Articles & Guides',
    articlesHeading: 'Latest insights from the industry',
    articlesMore: 'Read all articles',
    readArticle: 'Read article',
    contactBandEyebrow: 'Contact',
    contactBandHeading: 'Let us plan your brand\'s global journey together',
    contactBandSub: 'Request a free preliminary assessment to evaluate your eligibility for the Brand Support Programme and TURQUALITY®.',
    contactBandBtn: 'Go to Contact Form',
    addressLabel: 'Address',
    phoneLabel: 'Phone',
    emailLabel: 'Email',
    hoursLabel: 'Working Hours',
    quickLinks: 'Pages',
    contactTitle: 'Contact Details',
    filterAll: 'All',
    filterPhotos: 'Photos',
    filterVideos: 'Videos',
    videoSectionHeading: 'Promotional Film',
    allCategories: 'All Categories',
    activeTagPrefix: 'Filtered by tag:',
    clearFilter: 'Clear filter',
    noArticles: 'No articles matched this filter.',
    backToArticles: 'Back to all articles',
    categoryLabel: 'Category',
    tagsLabel: 'Tags',
    formHeading: 'Request a Free Preliminary Meeting',
    formSub: 'Leave your details and our cosmetics-focused consultants will get back to you.',
    fName: 'Full Name *',
    fEmail: 'Email Address *',
    fCompany: 'Company / Brand Name',
    fPhone: 'Phone',
    fSubject: 'Subject *',
    fMessage: 'Message *',
    fSubmit: 'Send Message',
    fSubjectPlaceholder: 'e.g. Turquality preliminary eligibility assessment',
    fMessagePlaceholder: 'Tell us briefly about your brand, product range and target export markets.',
    mapHeading: 'Our Office Location',
    mapOpenLink: 'Open in Google Maps',
    notFoundTitle: 'Page Not Found',
    notFoundText: 'The page you are looking for may have been moved or removed.',
    backHome: 'Back to Home',
  },
};

const ROUTES = {
  home: { tr: '/', en: '/en' },
  corporate: { tr: '/kurumsal', en: '/en/about' },
  services: { tr: '/hizmetler', en: '/en/services' },
  team: { tr: '/danismanlarimiz', en: '/en/consultants' },
  gallery: { tr: '/galeri', en: '/en/gallery' },
  articles: { tr: '/makaleler', en: '/en/articles' },
  contact: { tr: '/iletisim', en: '/en/contact' },
};

const PAGE_KEYS = ['home', 'corporate', 'services', 'team', 'gallery', 'articles', 'contact'];

function loc(field, lang) {
  if (!field) return '';
  if (typeof field === 'string') return field;
  return field[lang] || field.tr || field.en || '';
}

function wrapTables(html) {
  return String(html || '').replace(/<table([\s\S]*?)<\/table>/gi, '<div class="table-wrap"><table$1</table></div>');
}

function formatDate(iso, lang) {
  if (!iso) return '';
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(d);
}

function renderLayout({ lang, activeKey, alternateUrl, pageTitle, metaDescription, site, content, extraScripts = '' }) {
  const t = UI[lang];
  const s = site.settings;
  const fullTitle = pageTitle ? `${pageTitle} | ${s.siteName}` : `${s.siteName} — ${loc(s.slogan, lang)}`;
  const desc = metaDescription || loc(s.slogan, lang);
  const trUrl = lang === 'tr' ? ROUTES[activeKey]?.tr || '/' : alternateUrl;
  const enUrl = lang === 'en' ? ROUTES[activeKey]?.en || '/en' : alternateUrl;

  const navItemsHtml = PAGE_KEYS.map((key) => {
    const page = site.pages[key];
    const label = loc(page?.menuTitle, lang) || key;
    const href = ROUTES[key][lang];
    const cls = key === activeKey ? 'nav-link active' : 'nav-link';
    return `<a class="${cls}" href="${escapeHtml(href)}">${escapeHtml(label)}</a>`;
  }).join('\n          ');

  const footerLinksHtml = PAGE_KEYS.map((key) => {
    const page = site.pages[key];
    const label = loc(page?.menuTitle, lang) || key;
    return `<li><a href="${escapeHtml(ROUTES[key][lang])}">${escapeHtml(label)}</a></li>`;
  }).join('');

  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(fullTitle)}</title>
  <meta name="description" content="${escapeHtml(desc)}">
  <link rel="icon" type="image/svg+xml" href="/img/logo-mark.svg">
  <link rel="icon" href="/favicon.ico" sizes="any">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/style.css">
</head>
<body>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand-link" href="${ROUTES.home[lang]}" aria-label="${escapeHtml(s.siteName)}">
        <img class="brand-emblem" src="/img/logo-mark.svg" alt="${escapeHtml(s.siteName)} Logo" width="44" height="44">
        <span class="brand-text">
          <span class="brand-name">AURENIS</span>
          <span class="brand-sub">${escapeHtml(t.brandSub)}</span>
        </span>
      </a>

      <nav class="main-nav" aria-label="Primary Navigation">
        ${navItemsHtml}
      </nav>

      <div class="header-actions">
        <div class="lang-switch" role="group" aria-label="Language switcher">
          <a id="langSwitchTr" class="lang-btn ${lang === 'tr' ? 'active' : ''}" href="${escapeHtml(trUrl)}" hreflang="tr">TR</a>
          <a id="langSwitchEn" class="lang-btn ${lang === 'en' ? 'active' : ''}" href="${escapeHtml(enUrl)}" hreflang="en">EN</a>
        </div>
        <a class="admin-entry" href="/admin">${escapeHtml(t.adminBtn)}</a>
        <button id="navToggle" class="nav-toggle" type="button" aria-label="${escapeHtml(t.menuOpen)}" aria-expanded="false" aria-controls="mobileDrawer">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
      </div>
    </div>

    <div id="mobileDrawer" class="mobile-drawer">
      <div class="mobile-drawer-inner">
        ${navItemsHtml}
        <div class="mobile-drawer-footer">
          <div class="lang-switch">
            <a class="lang-btn ${lang === 'tr' ? 'active' : ''}" href="${escapeHtml(trUrl)}">TR</a>
            <a class="lang-btn ${lang === 'en' ? 'active' : ''}" href="${escapeHtml(enUrl)}">EN</a>
          </div>
          <a class="admin-entry" href="/admin">${escapeHtml(t.adminBtn)}</a>
        </div>
      </div>
    </div>
  </header>

  <main>
    ${content}
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-brand">
            <img src="/img/logo-mark.svg" alt="Aurenis Logo" width="42" height="42">
            <div>
              <div class="footer-brand-name">AURENIS</div>
              <div style="font-size:0.78rem;color:var(--gold-light);">${escapeHtml(loc(s.slogan, lang))}</div>
            </div>
          </div>
          <p style="max-width:360px;font-size:0.9rem;">${escapeHtml(loc(s.footerText, lang))}</p>
        </div>

        <div>
          <div class="footer-heading">${escapeHtml(t.quickLinks)}</div>
          <ul class="footer-links">
            ${footerLinksHtml}
            <li><a href="/admin">${escapeHtml(t.adminBtn)}</a></li>
          </ul>
        </div>

        <div>
          <div class="footer-heading">${escapeHtml(t.contactTitle)}</div>
          <ul class="footer-links">
            <li style="white-space:pre-line;">${escapeHtml(loc(s.address, lang))}</li>
            <li><a href="tel:${escapeHtml(String(s.phone || '').replace(/[^+\d]/g, ''))}">${escapeHtml(s.phone)}</a></li>
            <li><a href="mailto:${escapeHtml(s.email)}">${escapeHtml(s.email)}</a></li>
            <li>${escapeHtml(s.website)}</li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <p class="footer-note">${escapeHtml(loc(s.projectNote, lang))}</p>
        <span>&copy; ${new Date().getFullYear()} ${escapeHtml(s.siteName)}</span>
      </div>
    </div>
  </footer>

  <script src="/js/site.js" defer></script>
  ${extraScripts}
</body>
</html>`;
}

function renderHomePage(site, lang) {
  const t = UI[lang];
  const s = site.settings;
  const page = site.pages.home;
  const publishedServices = site.services.filter((x) => x.published !== false).slice(0, 3);
  const previewPhotos = site.gallery.filter((x) => x.published !== false && x.type === 'image').slice(0, 4);
  const recentArticles = site.articles.filter((x) => x.published !== false).slice(0, 3);

  const content = `
  <section class="hero">
    <div class="container hero-grid">
      <div>
        <span class="eyebrow">${escapeHtml(t.heroTag)}</span>
        <h1 class="hero-title">${escapeHtml(loc(page.title, lang))}</h1>
        <p class="hero-slogan">“${escapeHtml(loc(s.slogan, lang))}”</p>
        <p class="hero-sub">${escapeHtml(loc(page.subtitle, lang))}</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="${ROUTES.contact[lang]}">${escapeHtml(t.ctaPrimary)}</a>
          <a class="btn btn-outline" href="${ROUTES.services[lang]}">${escapeHtml(t.ctaSecondary)}</a>
        </div>
      </div>
      <div class="hero-media">
        <div class="hero-frame">
          <img src="${escapeHtml(page.image || '/img/hero-kozmetik.jpg')}" alt="${escapeHtml(loc(page.title, lang))}">
          <div class="hero-caption-bar">
            <span>${escapeHtml(t.heroCaptionLeft)}</span>
            <span>${escapeHtml(t.heroCaptionRight)}</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="stats-strip" aria-label="Highlights">
    <div class="container stats-grid">
      <div class="stat-item">
        <div class="stat-value">${escapeHtml(s.stat1Value)}</div>
        <div class="stat-label">${escapeHtml(loc(s.stat1Label, lang))}</div>
      </div>
      <div class="stat-item">
        <div class="stat-value">${escapeHtml(s.stat2Value)}</div>
        <div class="stat-label">${escapeHtml(loc(s.stat2Label, lang))}</div>
      </div>
      <div class="stat-item">
        <div class="stat-value">${escapeHtml(s.stat3Value)}</div>
        <div class="stat-label">${escapeHtml(loc(s.stat3Label, lang))}</div>
      </div>
      <div class="stat-item">
        <div class="stat-value">${escapeHtml(s.stat4Value)}</div>
        <div class="stat-label">${escapeHtml(loc(s.stat4Label, lang))}</div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container about-split">
      <div class="about-photo">
        <img src="${escapeHtml(site.pages.corporate?.image || '/img/kurumsal-ofis.jpg')}" alt="${escapeHtml(t.aboutHeading)}" loading="lazy">
      </div>
      <div>
        <span class="eyebrow">${escapeHtml(t.aboutEyebrow)}</span>
        <h2 style="font-size:clamp(1.9rem,3vw,2.6rem);margin-bottom:18px;">${escapeHtml(t.aboutHeading)}</h2>
        <div class="prose">${wrapTables(loc(page.body, lang))}</div>
        <a class="text-link" href="${ROUTES.corporate[lang]}">${escapeHtml(t.aboutMore)} &rarr;</a>
      </div>
    </div>
  </section>

  <section class="section section-alt">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow">${escapeHtml(t.servicesEyebrow)}</span>
          <h2>${escapeHtml(t.servicesHeading)}</h2>
        </div>
        <a class="text-link" href="${ROUTES.services[lang]}">${escapeHtml(t.servicesMore)} &rarr;</a>
      </div>
      <div class="grid-3">
        ${publishedServices
          .map(
            (srv) => `
        <article class="card">
          <div class="card-media">
            <img src="${escapeHtml(srv.image)}" alt="${escapeHtml(loc(srv.title, lang))}" loading="lazy">
          </div>
          <div class="card-body">
            <h3 class="card-title">${escapeHtml(loc(srv.title, lang))}</h3>
            <p class="card-text">${escapeHtml(loc(srv.summary, lang))}</p>
            <a class="text-link" href="${ROUTES.services[lang]}#${escapeHtml(srv.id)}">${escapeHtml(t.servicesMore)} &rarr;</a>
          </div>
        </article>`
          )
          .join('')}
      </div>
    </div>
  </section>

  <section class="section section-dark">
    <div class="container video-split">
      <div>
        <span class="eyebrow">${escapeHtml(t.videoEyebrow)}</span>
        <h2 style="font-size:clamp(1.9rem,3vw,2.65rem);margin-bottom:16px;">${escapeHtml(loc(s.videoTitle, lang))}</h2>
        <p style="font-size:1rem;margin-bottom:24px;">${escapeHtml(loc(s.videoText, lang))}</p>
        <a class="btn btn-gold" href="${ROUTES.gallery[lang]}">${escapeHtml(t.galleryMore)}</a>
      </div>
      <div class="video-wrapper">
        <video controls playsinline preload="metadata" poster="${escapeHtml(s.videoPoster || '/img/video-kapak.jpg')}">
          <source src="${escapeHtml(s.videoUrl || '/video/aurenis-tanitim.mp4')}" type="video/mp4">
        </video>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow">${escapeHtml(t.galleryEyebrow)}</span>
          <h2>${escapeHtml(t.galleryHeading)}</h2>
        </div>
        <a class="text-link" href="${ROUTES.gallery[lang]}">${escapeHtml(t.galleryMore)} &rarr;</a>
      </div>
      <div class="grid-4">
        ${previewPhotos
          .map(
            (g) => `
        <a class="gallery-card" href="${ROUTES.gallery[lang]}">
          <img src="${escapeHtml(g.src)}" alt="${escapeHtml(loc(g.title, lang))}" loading="lazy">
          <div class="gallery-caption">
            <h3>${escapeHtml(loc(g.title, lang))}</h3>
            <p>${escapeHtml(loc(g.description, lang))}</p>
          </div>
        </a>`
          )
          .join('')}
      </div>
    </div>
  </section>

  <section class="section section-alt">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow">${escapeHtml(t.articlesEyebrow)}</span>
          <h2>${escapeHtml(t.articlesHeading)}</h2>
        </div>
        <a class="text-link" href="${ROUTES.articles[lang]}">${escapeHtml(t.articlesMore)} &rarr;</a>
      </div>
      <div class="grid-3">
        ${recentArticles
          .map((art) => {
            const slug = loc(art.slug, lang);
            const href = `${ROUTES.articles[lang]}/${encodeURIComponent(slug)}`;
            return `
        <article class="card">
          <div class="card-media">
            <a href="${href}"><img src="${escapeHtml(art.image)}" alt="${escapeHtml(loc(art.title, lang))}" loading="lazy"></a>
          </div>
          <div class="card-body">
            <div class="article-meta">
              <span class="cat-badge">${escapeHtml(loc(art.category, lang))}</span>
              <span>${escapeHtml(formatDate(art.date, lang))}</span>
            </div>
            <h3 class="card-title"><a href="${href}" style="color:var(--ink);">${escapeHtml(loc(art.title, lang))}</a></h3>
            <p class="card-text">${escapeHtml(loc(art.excerpt, lang))}</p>
            <a class="text-link" href="${href}">${escapeHtml(t.readArticle)} &rarr;</a>
          </div>
        </article>`;
          })
          .join('')}
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="cta-band">
        <div>
          <span class="eyebrow">${escapeHtml(t.contactBandEyebrow)}</span>
          <h2 style="font-size:clamp(1.8rem,2.8vw,2.4rem);margin-bottom:12px;">${escapeHtml(t.contactBandHeading)}</h2>
          <p style="color:var(--muted);margin-bottom:22px;">${escapeHtml(t.contactBandSub)}</p>
          <a class="btn btn-primary" href="${ROUTES.contact[lang]}">${escapeHtml(t.contactBandBtn)}</a>
        </div>
        <div class="cta-contact-list">
          <div><strong style="color:var(--gold-dark);">${escapeHtml(t.addressLabel)}:</strong><br><span style="white-space:pre-line;">${escapeHtml(loc(s.address, lang))}</span></div>
          <div><strong style="color:var(--gold-dark);">${escapeHtml(t.phoneLabel)}:</strong> <a href="tel:${escapeHtml(String(s.phone || '').replace(/[^+\d]/g, ''))}">${escapeHtml(s.phone)}</a></div>
          <div><strong style="color:var(--gold-dark);">${escapeHtml(t.emailLabel)}:</strong> <a href="mailto:${escapeHtml(s.email)}">${escapeHtml(s.email)}</a></div>
          <div><strong style="color:var(--gold-dark);">${escapeHtml(t.hoursLabel)}:</strong><br><span style="white-space:pre-line;">${escapeHtml(loc(s.workingHours, lang))}</span></div>
        </div>
      </div>
    </div>
  </section>`;

  return renderLayout({
    lang,
    activeKey: 'home',
    alternateUrl: ROUTES.home[lang === 'tr' ? 'en' : 'tr'],
    pageTitle: '',
    metaDescription: loc(page.seoDescription, lang),
    site,
    content,
  });
}

function renderCorporatePage(site, lang) {
  const page = site.pages.corporate;
  const content = `
  <section class="page-hero">
    <div class="container page-hero-inner">
      <span class="eyebrow">${escapeHtml(site.settings.siteName)}</span>
      <h1>${escapeHtml(loc(page.title, lang))}</h1>
      <p>${escapeHtml(loc(page.subtitle, lang))}</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      ${page.image ? `<img class="corporate-hero-img" src="${escapeHtml(page.image)}" alt="${escapeHtml(loc(page.title, lang))}">` : ''}
      <div class="prose">
        ${wrapTables(loc(page.body, lang))}
      </div>
    </div>
  </section>`;

  return renderLayout({
    lang,
    activeKey: 'corporate',
    alternateUrl: ROUTES.corporate[lang === 'tr' ? 'en' : 'tr'],
    pageTitle: loc(page.title, lang),
    metaDescription: loc(page.seoDescription, lang),
    site,
    content,
  });
}

function renderServicesPage(site, lang) {
  const page = site.pages.services;
  const items = site.services.filter((x) => x.published !== false);

  const content = `
  <section class="page-hero">
    <div class="container page-hero-inner">
      <span class="eyebrow">${escapeHtml(site.settings.siteName)}</span>
      <h1>${escapeHtml(loc(page.title, lang))}</h1>
      <p>${escapeHtml(loc(page.subtitle, lang))}</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      ${loc(page.body, lang) ? `<div class="prose" style="margin-bottom:36px;">${wrapTables(loc(page.body, lang))}</div>` : ''}
      <div class="service-list">
        ${items
          .map(
            (srv, idx) => `
        <article id="${escapeHtml(srv.id)}" class="service-row">
          <div class="service-row-img">
            <img src="${escapeHtml(srv.image)}" alt="${escapeHtml(loc(srv.title, lang))}" loading="lazy">
          </div>
          <div class="service-row-content">
            <div class="service-num">0${idx + 1}</div>
            <h2>${escapeHtml(loc(srv.title, lang))}</h2>
            <p style="font-weight:600;color:var(--ink);">${escapeHtml(loc(srv.summary, lang))}</p>
            <div class="prose">${wrapTables(loc(srv.body, lang))}</div>
          </div>
        </article>`
          )
          .join('')}
      </div>
    </div>
  </section>`;

  return renderLayout({
    lang,
    activeKey: 'services',
    alternateUrl: ROUTES.services[lang === 'tr' ? 'en' : 'tr'],
    pageTitle: loc(page.title, lang),
    metaDescription: loc(page.seoDescription, lang),
    site,
    content,
  });
}

function renderTeamPage(site, lang) {
  const page = site.pages.team;
  const members = site.team.filter((x) => x.published !== false);

  const content = `
  <section class="page-hero">
    <div class="container page-hero-inner">
      <span class="eyebrow">${escapeHtml(site.settings.siteName)}</span>
      <h1>${escapeHtml(loc(page.title, lang))}</h1>
      <p>${escapeHtml(loc(page.subtitle, lang))}</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      ${loc(page.body, lang) ? `<div class="prose" style="margin-bottom:38px;">${wrapTables(loc(page.body, lang))}</div>` : ''}
      <div class="grid-3">
        ${members
          .map(
            (m) => `
        <article class="team-card">
          <div class="team-photo">
            <img src="${escapeHtml(m.photo)}" alt="${escapeHtml(m.name)}" loading="lazy">
          </div>
          <div class="team-body">
            <h2 class="team-name">${escapeHtml(m.name)}</h2>
            <div class="team-role">${escapeHtml(loc(m.role, lang))}</div>
            <p class="team-bio">${escapeHtml(loc(m.bio, lang))}</p>
            <div class="team-links">
              ${m.email ? `<a href="mailto:${escapeHtml(m.email)}">${escapeHtml(m.email)}</a>` : ''}
            </div>
          </div>
        </article>`
          )
          .join('')}
      </div>
    </div>
  </section>`;

  return renderLayout({
    lang,
    activeKey: 'team',
    alternateUrl: ROUTES.team[lang === 'tr' ? 'en' : 'tr'],
    pageTitle: loc(page.title, lang),
    metaDescription: loc(page.seoDescription, lang),
    site,
    content,
  });
}

function renderGalleryPage(site, lang) {
  const t = UI[lang];
  const page = site.pages.gallery;
  const items = site.gallery.filter((x) => x.published !== false);
  const photos = items.filter((x) => x.type !== 'video');
  const videos = items.filter((x) => x.type === 'video');

  const content = `
  <section class="page-hero">
    <div class="container page-hero-inner">
      <span class="eyebrow">${escapeHtml(site.settings.siteName)}</span>
      <h1>${escapeHtml(loc(page.title, lang))}</h1>
      <p>${escapeHtml(loc(page.subtitle, lang))}</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      ${loc(page.body, lang) ? `<div class="prose" style="margin-bottom:28px;">${wrapTables(loc(page.body, lang))}</div>` : ''}

      <div class="filter-bar" role="group" aria-label="Gallery filters">
        <button class="filter-btn active" type="button" data-gallery-filter="all">${escapeHtml(t.filterAll)} (${items.length})</button>
        <button class="filter-btn" type="button" data-gallery-filter="image">${escapeHtml(t.filterPhotos)} (${photos.length})</button>
        <button class="filter-btn" type="button" data-gallery-filter="video">${escapeHtml(t.filterVideos)} (${videos.length})</button>
      </div>

      ${videos.length ? `
      <div style="margin-bottom:44px;" data-gallery-item data-gallery-type="video">
        ${videos
          .map(
            (v) => `
        <div class="card" style="overflow:hidden;margin-bottom:24px;">
          <video controls playsinline preload="metadata" poster="${escapeHtml(v.poster || '/img/video-kapak.jpg')}" style="width:100%;max-height:520px;background:#140e11;">
            <source src="${escapeHtml(v.src)}" type="video/mp4">
          </video>
          <div class="card-body">
            <span class="eyebrow" style="margin-bottom:6px;">${escapeHtml(t.videoSectionHeading)}</span>
            <h2 class="card-title" style="font-size:1.7rem;">${escapeHtml(loc(v.title, lang))}</h2>
            <p class="card-text" style="margin-bottom:0;">${escapeHtml(loc(v.description, lang))}</p>
          </div>
        </div>`
          )
          .join('')}
      </div>` : ''}

      <div class="grid-3">
        ${photos
          .map(
            (p) => `
        <figure class="gallery-card" style="margin:0;" data-gallery-item data-gallery-type="image"
          data-lightbox-src="${escapeHtml(p.src)}"
          data-lightbox-title="${escapeHtml(loc(p.title, lang))}"
          data-lightbox-desc="${escapeHtml(loc(p.description, lang))}">
          <img src="${escapeHtml(p.src)}" alt="${escapeHtml(loc(p.title, lang))}" loading="lazy">
          <figcaption class="gallery-caption">
            <h3>${escapeHtml(loc(p.title, lang))}</h3>
            <p>${escapeHtml(loc(p.description, lang))}</p>
          </figcaption>
        </figure>`
          )
          .join('')}
      </div>
    </div>
  </section>

  <div id="galleryLightbox" class="lightbox" aria-hidden="true" role="dialog" aria-modal="true">
    <div class="lightbox-inner">
      <button id="lightboxClose" class="lightbox-close" type="button" aria-label="Close">&times;</button>
      <img id="lightboxImg" class="lightbox-img" src="" alt="">
      <div class="lightbox-meta">
        <h3 id="lightboxTitle"></h3>
        <p id="lightboxDesc"></p>
      </div>
    </div>
  </div>`;

  return renderLayout({
    lang,
    activeKey: 'gallery',
    alternateUrl: ROUTES.gallery[lang === 'tr' ? 'en' : 'tr'],
    pageTitle: loc(page.title, lang),
    metaDescription: loc(page.seoDescription, lang),
    site,
    content,
  });
}

function renderArticlesPage(site, lang, query = {}) {
  const t = UI[lang];
  const page = site.pages.articles;
  const allPublished = site.articles.filter((x) => x.published !== false);

  const selectedCategory = String(query.kategori || query.category || '').trim();
  const selectedTag = String(query.etiket || query.tag || '').trim();

  const categories = [...new Set(allPublished.map((a) => loc(a.category, lang)).filter(Boolean))];
  const catParam = lang === 'en' ? 'category' : 'kategori';
  const tagParam = lang === 'en' ? 'tag' : 'etiket';

  const filtered = allPublished.filter((a) => {
    const cOk = !selectedCategory || loc(a.category, lang).toLowerCase() === selectedCategory.toLowerCase();
    const tags = Array.isArray(a.tags?.[lang]) ? a.tags[lang] : [];
    const tOk = !selectedTag || tags.some((tg) => tg.toLowerCase() === selectedTag.toLowerCase());
    return cOk && tOk;
  });

  const content = `
  <section class="page-hero">
    <div class="container page-hero-inner">
      <span class="eyebrow">${escapeHtml(site.settings.siteName)}</span>
      <h1>${escapeHtml(loc(page.title, lang))}</h1>
      <p>${escapeHtml(loc(page.subtitle, lang))}</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="filter-bar">
        <a class="filter-btn ${!selectedCategory && !selectedTag ? 'active' : ''}" href="${ROUTES.articles[lang]}">${escapeHtml(t.allCategories)}</a>
        ${categories
          .map(
            (cat) => `
        <a class="filter-btn ${selectedCategory.toLowerCase() === cat.toLowerCase() ? 'active' : ''}" href="${ROUTES.articles[lang]}?${catParam}=${encodeURIComponent(cat)}">${escapeHtml(cat)}</a>`
          )
          .join('')}
      </div>

      ${selectedTag ? `
      <p style="margin-bottom:24px;color:var(--muted);">
        <strong>${escapeHtml(t.activeTagPrefix)}</strong> #${escapeHtml(selectedTag)}
        &middot; <a href="${ROUTES.articles[lang]}">${escapeHtml(t.clearFilter)}</a>
      </p>` : ''}

      ${filtered.length === 0 ? `<p>${escapeHtml(t.noArticles)}</p>` : `
      <div class="grid-3">
        ${filtered
          .map((art) => {
            const slug = loc(art.slug, lang);
            const href = `${ROUTES.articles[lang]}/${encodeURIComponent(slug)}`;
            const tags = Array.isArray(art.tags?.[lang]) ? art.tags[lang] : [];
            return `
        <article class="card">
          <div class="card-media">
            <a href="${href}"><img src="${escapeHtml(art.image)}" alt="${escapeHtml(loc(art.title, lang))}" loading="lazy"></a>
          </div>
          <div class="card-body">
            <div class="article-meta">
              <a class="cat-badge" href="${ROUTES.articles[lang]}?${catParam}=${encodeURIComponent(loc(art.category, lang))}">${escapeHtml(loc(art.category, lang))}</a>
              <span>${escapeHtml(formatDate(art.date, lang))}</span>
            </div>
            <h2 class="card-title"><a href="${href}" style="color:var(--ink);">${escapeHtml(loc(art.title, lang))}</a></h2>
            <p class="card-text">${escapeHtml(loc(art.excerpt, lang))}</p>
            <div style="font-size:0.82rem;color:var(--muted);margin-bottom:8px;">${escapeHtml(art.author)}</div>
            <div class="tag-list">
              ${tags
                .map(
                  (tg) => `<a class="tag-pill" href="${ROUTES.articles[lang]}?${tagParam}=${encodeURIComponent(tg)}">#${escapeHtml(tg)}</a>`
                )
                .join('')}
            </div>
            <div style="margin-top:16px;">
              <a class="text-link" href="${href}">${escapeHtml(t.readArticle)} &rarr;</a>
            </div>
          </div>
        </article>`;
          })
          .join('')}
      </div>`}
    </div>
  </section>`;

  return renderLayout({
    lang,
    activeKey: 'articles',
    alternateUrl: ROUTES.articles[lang === 'tr' ? 'en' : 'tr'],
    pageTitle: loc(page.title, lang),
    metaDescription: loc(page.seoDescription, lang),
    site,
    content,
  });
}

function renderArticleDetailPage(site, lang, article) {
  const t = UI[lang];
  const otherLang = lang === 'tr' ? 'en' : 'tr';
  const otherSlug = loc(article.slug, otherLang);
  const alternateUrl = `${ROUTES.articles[otherLang]}/${encodeURIComponent(otherSlug)}`;
  const catParam = lang === 'en' ? 'category' : 'kategori';
  const tagParam = lang === 'en' ? 'tag' : 'etiket';
  const tags = Array.isArray(article.tags?.[lang]) ? article.tags[lang] : [];

  const content = `
  <section class="page-hero">
    <div class="container">
      <div class="article-detail-header">
        <div class="article-meta" style="margin-bottom:14px;">
          <a class="cat-badge" href="${ROUTES.articles[lang]}?${catParam}=${encodeURIComponent(loc(article.category, lang))}">${escapeHtml(loc(article.category, lang))}</a>
          <span>${escapeHtml(formatDate(article.date, lang))}</span>
          <span>&middot;</span>
          <span>${escapeHtml(article.author)}</span>
        </div>
        <h1>${escapeHtml(loc(article.title, lang))}</h1>
        <p>${escapeHtml(loc(article.excerpt, lang))}</p>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      ${article.image ? `<img class="article-detail-cover" src="${escapeHtml(article.image)}" alt="${escapeHtml(loc(article.title, lang))}">` : ''}
      <article class="prose">
        ${wrapTables(loc(article.body, lang))}
      </article>

      <div style="margin-top:34px;padding-top:22px;border-top:1px solid var(--line);max-width:860px;">
        <div style="font-size:0.85rem;color:var(--muted);margin-bottom:10px;">
          <strong>${escapeHtml(t.categoryLabel)}:</strong>
          <a href="${ROUTES.articles[lang]}?${catParam}=${encodeURIComponent(loc(article.category, lang))}">${escapeHtml(loc(article.category, lang))}</a>
        </div>
        <div class="tag-list">
          ${tags
            .map(
              (tg) => `<a class="tag-pill" href="${ROUTES.articles[lang]}?${tagParam}=${encodeURIComponent(tg)}">#${escapeHtml(tg)}</a>`
            )
            .join('')}
        </div>
        <div style="margin-top:24px;">
          <a class="text-link" href="${ROUTES.articles[lang]}">&larr; ${escapeHtml(t.backToArticles)}</a>
        </div>
      </div>
    </div>
  </section>`;

  return renderLayout({
    lang,
    activeKey: 'articles',
    alternateUrl,
    pageTitle: loc(article.title, lang),
    metaDescription: loc(article.excerpt, lang),
    site,
    content,
  });
}

function renderContactPage(site, lang) {
  const t = UI[lang];
  const s = site.settings;
  const page = site.pages.contact;
  const mapsExternalUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.mapQuery || 'Levent, Beşiktaş, İstanbul')}`;

  const content = `
  <section class="page-hero">
    <div class="container page-hero-inner">
      <span class="eyebrow">${escapeHtml(s.siteName)}</span>
      <h1>${escapeHtml(loc(page.title, lang))}</h1>
      <p>${escapeHtml(loc(page.subtitle, lang))}</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="contact-grid">
        <div>
          <div class="prose">${wrapTables(loc(page.body, lang))}</div>
          <div class="info-stack">
            <div class="info-item">
              <div class="info-label">${escapeHtml(t.addressLabel)}</div>
              <div class="info-value">${escapeHtml(loc(s.address, lang))}</div>
            </div>
            <div class="info-item">
              <div class="info-label">${escapeHtml(t.phoneLabel)}</div>
              <div class="info-value"><a href="tel:${escapeHtml(String(s.phone || '').replace(/[^+\d]/g, ''))}">${escapeHtml(s.phone)}</a></div>
            </div>
            <div class="info-item">
              <div class="info-label">${escapeHtml(t.emailLabel)}</div>
              <div class="info-value"><a href="mailto:${escapeHtml(s.email)}">${escapeHtml(s.email)}</a></div>
            </div>
            <div class="info-item">
              <div class="info-label">${escapeHtml(t.hoursLabel)}</div>
              <div class="info-value">${escapeHtml(loc(s.workingHours, lang))}</div>
            </div>
          </div>
        </div>

        <div class="contact-form-card">
          <h2>${escapeHtml(t.formHeading)}</h2>
          <p style="color:var(--muted);margin-bottom:22px;font-size:0.94rem;">${escapeHtml(t.formSub)}</p>
          <form id="contactForm" data-lang="${lang}" novalidate>
            <div class="form-grid">
              <div class="form-group">
                <label for="cName">${escapeHtml(t.fName)}</label>
                <input id="cName" name="name" type="text" required maxlength="120" autocomplete="name">
              </div>
              <div class="form-group">
                <label for="cEmail">${escapeHtml(t.fEmail)}</label>
                <input id="cEmail" name="email" type="email" required maxlength="160" autocomplete="email">
              </div>
            </div>
            <div class="form-grid">
              <div class="form-group">
                <label for="cCompany">${escapeHtml(t.fCompany)}</label>
                <input id="cCompany" name="company" type="text" maxlength="160" autocomplete="organization">
              </div>
              <div class="form-group">
                <label for="cPhone">${escapeHtml(t.fPhone)}</label>
                <input id="cPhone" name="phone" type="tel" maxlength="40" autocomplete="tel">
              </div>
            </div>
            <div class="form-group">
              <label for="cSubject">${escapeHtml(t.fSubject)}</label>
              <input id="cSubject" name="subject" type="text" required maxlength="200" placeholder="${escapeHtml(t.fSubjectPlaceholder)}">
            </div>
            <div class="form-group">
              <label for="cMessage">${escapeHtml(t.fMessage)}</label>
              <textarea id="cMessage" name="message" rows="5" required maxlength="4000" placeholder="${escapeHtml(t.fMessagePlaceholder)}"></textarea>
            </div>
            <button id="contactSubmit" class="btn btn-primary" type="submit">${escapeHtml(t.fSubmit)}</button>
            <div id="contactFeedback" class="form-feedback" role="status" aria-live="polite"></div>
          </form>
        </div>
      </div>

      <div class="map-section">
        <span class="eyebrow">${escapeHtml(t.mapHeading)}</span>
        <div id="aurenisMap" class="map-box"
          data-lang="${lang}"
          data-title="${escapeHtml(s.siteName)}"
          data-address="${escapeHtml(loc(s.address, lang))}">
        </div>
        <div class="map-footer">
          <span>${escapeHtml(loc(s.address, lang).replace(/\n/g, ' · '))}</span>
          <a class="text-link" href="${escapeHtml(mapsExternalUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t.mapOpenLink)} &rarr;</a>
        </div>
      </div>
    </div>
  </section>`;

  return renderLayout({
    lang,
    activeKey: 'contact',
    alternateUrl: ROUTES.contact[lang === 'tr' ? 'en' : 'tr'],
    pageTitle: loc(page.title, lang),
    metaDescription: loc(page.seoDescription, lang),
    site,
    content,
    extraScripts: '<script type="module" src="/js/map.bundle.js"></script>',
  });
}

function renderNotFoundPage(site, lang) {
  const t = UI[lang];
  const content = `
  <section class="section" style="text-align:center;padding:110px 0;">
    <div class="container">
      <span class="eyebrow">404</span>
      <h1 style="font-size:2.8rem;margin-bottom:14px;">${escapeHtml(t.notFoundTitle)}</h1>
      <p style="color:var(--muted);margin-bottom:28px;">${escapeHtml(t.notFoundText)}</p>
      <a class="btn btn-primary" href="${ROUTES.home[lang]}">${escapeHtml(t.backHome)}</a>
    </div>
  </section>`;

  return renderLayout({
    lang,
    activeKey: 'home',
    alternateUrl: ROUTES.home[lang === 'tr' ? 'en' : 'tr'],
    pageTitle: t.notFoundTitle,
    metaDescription: t.notFoundText,
    site,
    content,
  });
}

function renderAdminShell() {
  return `<!doctype html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Yönetim Paneli | Aurenis CMS</title>
  <meta name="robots" content="noindex, nofollow">
  <link rel="icon" type="image/svg+xml" href="/img/logo-mark.svg">
  <link rel="icon" href="/favicon.ico" sizes="any">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/admin.css">
</head>
<body>
  <div id="adminRoot"></div>
  <div id="adminToast" class="toast" role="status" aria-live="polite"></div>
  <script type="module" src="/js/admin.bundle.js"></script>
</body>
</html>`;
}

module.exports = {
  ROUTES,
  renderHomePage,
  renderCorporatePage,
  renderServicesPage,
  renderTeamPage,
  renderGalleryPage,
  renderArticlesPage,
  renderArticleDetailPage,
  renderContactPage,
  renderNotFoundPage,
  renderAdminShell,
};
