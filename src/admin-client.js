import { initializeApp } from 'firebase/app';
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged, signOut } from 'firebase/auth';

/* global __FIREBASE_CONFIG__ */

const app = initializeApp(__FIREBASE_CONFIG__);
const auth = getAuth(app);

const MEDIA_LIBRARY = [
  { label: 'Hero Kozmetik', url: '/img/hero-kozmetik.jpg' },
  { label: 'Kurumsal Ofis', url: '/img/kurumsal-ofis.jpg' },
  { label: 'Marka Stratejisi', url: '/img/marka-stratejisi.jpg' },
  { label: 'Uluslararası Fuar', url: '/img/uluslararasi-fuar.jpg' },
  { label: 'Ar-Ge Laboratuvarı', url: '/img/arge-laboratuvar.jpg' },
  { label: 'Dijital Pazarlama', url: '/img/dijital-pazarlama.jpg' },
  { label: 'Isparta Gül Hasadı', url: '/img/isparta-gul-hasadi.jpg' },
  { label: 'Üretim Tesisi', url: '/img/uretim-tesisi.jpg' },
  { label: 'Turquality Seminer', url: '/img/turquality-seminer.jpg' },
  { label: 'Doğal Ürünler', url: '/img/dogal-urunler.jpg' },
  { label: 'Dr. Selin Akyürek', url: '/img/ekip-selin-akyurek.jpg' },
  { label: 'Murat Erdem', url: '/img/ekip-murat-erdem.jpg' },
  { label: 'Ecem Yıldız', url: '/img/ekip-ecem-yildiz.jpg' },
  { label: 'Video Kapağı', url: '/img/video-kapak.jpg' },
];

const PAGE_LABELS = {
  home: { tr: 'Anasayfa', urlTr: '/', urlEn: '/en' },
  corporate: { tr: 'Kurumsal', urlTr: '/kurumsal', urlEn: '/en/about' },
  services: { tr: 'Hizmetler', urlTr: '/hizmetler', urlEn: '/en/services' },
  team: { tr: 'Danışmanlarımız', urlTr: '/danismanlarimiz', urlEn: '/en/consultants' },
  gallery: { tr: 'Galeri', urlTr: '/galeri', urlEn: '/en/gallery' },
  articles: { tr: 'Makaleler', urlTr: '/makaleler', urlEn: '/en/articles' },
  contact: { tr: 'İletişim', urlTr: '/iletisim', urlEn: '/en/contact' },
};

const state = {
  user: null,
  tab: 'dashboard',
  data: null,
  messages: [],
  editingPageId: null,
  editingArticle: null,
  editingGallery: null,
  editingService: null,
  editingTeam: null,
  langTab: 'tr',
};

const root = document.getElementById('adminRoot');
const toastEl = document.getElementById('adminToast');

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

let toastTimer = null;
function showToast(msg, type = 'ok') {
  toastEl.textContent = msg;
  toastEl.className = `toast show ${type}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.className = 'toast';
  }, 3400);
}

async function api(url, options = {}) {
  if (!auth.currentUser) throw new Error('Oturum bulunamadı.');
  const token = await auth.currentUser.getIdToken();
  const res = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      ...(options.headers || {}),
    },
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body.error || `Hata (${res.status})`);
  return body;
}

async function loadAllData() {
  const res = await api('/api/admin/content');
  state.data = res.site;
  state.messages = res.messages || [];
}

function renderLogin(errorMsg = '') {
  root.innerHTML = `
  <div class="login-shell">
    <div class="login-card">
      <div class="login-brand">
        <img src="/img/logo-mark.svg" alt="Aurenis Logo">
        <div>
          <span>Aurenis CMS</span>
          <h1>Yönetim Paneli</h1>
        </div>
      </div>
      <p style="color:var(--muted);margin-bottom:20px;font-size:0.9rem;">
        Sayfa, makale, galeri, hizmet ve ekip içeriklerini Türkçe ve İngilizce olarak yönetmek için giriş yapın.
      </p>
      ${errorMsg ? `<div class="alert-box alert-err" role="alert">${esc(errorMsg)}</div>` : ''}
      <form id="loginForm">
        <div class="field">
          <label for="loginEmail">Yönetici E-posta</label>
          <input id="loginEmail" name="email" type="email" required autocomplete="username" placeholder="yonetici@firma.com">
        </div>
        <div class="field">
          <label for="loginPass">Parola</label>
          <input id="loginPass" name="password" type="password" required autocomplete="current-password" placeholder="••••••••">
        </div>
        <button id="loginSubmit" class="btn btn-primary" type="submit" style="width:100%;margin-top:6px;">Panele Giriş Yap</button>
      </form>
      <div style="margin-top:20px;text-align:center;">
        <a href="/">&larr; Canlı siteye dön</a>
      </div>
    </div>
  </div>`;

  const form = document.getElementById('loginForm');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPass').value;
    const btn = document.getElementById('loginSubmit');
    btn.disabled = true;
    btn.textContent = 'Giriş yapılıyor...';
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      let friendly = 'Giriş başarısız. E-posta veya parola hatalı.';
      if (err?.code === 'auth/too-many-requests') {
        friendly = 'Çok fazla hatalı deneme yapıldı. Lütfen biraz sonra tekrar deneyin.';
      }
      renderLogin(friendly);
    }
  });
}

function renderMediaPicker(inputId, currentVal) {
  const options = MEDIA_LIBRARY.map(
    (m) => `<option value="${esc(m.url)}" ${m.url === currentVal ? 'selected' : ''}>${esc(m.label)}</option>`
  ).join('');
  return `
  <div class="media-picker-row">
    <img id="${inputId}_preview" class="media-preview" src="${esc(currentVal || '/img/hero-kozmetik.jpg')}" alt="Önizleme">
    <div style="flex:1;min-width:220px;display:flex;flex-direction:column;gap:6px;">
      <input id="${inputId}" name="${inputId}" type="text" value="${esc(currentVal || '')}" placeholder="/img/... veya https://...">
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
        <select data-media-select="${inputId}" style="width:auto;padding:6px 10px;font-size:0.82rem;">
          <option value="">Kütüphaneden seç...</option>
          ${options}
        </select>
        <label class="btn btn-outline btn-sm" style="cursor:pointer;">
          Bilgisayardan Yükle
          <input type="file" accept="image/jpeg,image/png,image/webp" data-media-upload="${inputId}" style="display:none;">
        </label>
      </div>
    </div>
  </div>`;
}

function bindMediaPickers() {
  root.querySelectorAll('[data-media-select]').forEach((sel) => {
    const id = sel.getAttribute('data-media-select');
    sel.addEventListener('change', () => {
      if (!sel.value) return;
      const inp = document.getElementById(id);
      const prev = document.getElementById(`${id}_preview`);
      if (inp) inp.value = sel.value;
      if (prev) prev.src = sel.value;
    });
  });

  root.querySelectorAll('[data-media-upload]').forEach((fileInp) => {
    const id = fileInp.getAttribute('data-media-upload');
    fileInp.addEventListener('change', async () => {
      const file = fileInp.files && fileInp.files[0];
      if (!file) return;
      if (file.size > 480 * 1024) {
        showToast('Görsel boyutu en fazla 480 KB olmalıdır.', 'err');
        return;
      }
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const base64 = String(reader.result || '').split(',')[1] || '';
          const res = await api('/api/admin/media', {
            method: 'POST',
            body: JSON.stringify({ filename: file.name, mimeType: file.type, dataBase64: base64 }),
          });
          const inp = document.getElementById(id);
          const prev = document.getElementById(`${id}_preview`);
          if (inp) inp.value = res.url;
          if (prev) prev.src = res.url;
          showToast('Görsel yüklendi.');
        } catch (err) {
          showToast(err.message, 'err');
        }
      };
      reader.readAsDataURL(file);
    });
  });
}

function renderRteToolbar(targetId) {
  return `
  <div class="rte-toolbar" data-rte-for="${targetId}">
    <button type="button" data-wrap="<h2>,</h2>">Alt Başlık (H2)</button>
    <button type="button" data-wrap="<p>,</p>">Paragraf</button>
    <button type="button" data-wrap="<strong>,</strong>">Kalın</button>
    <button type="button" data-wrap="<em>,</em>">İtalik</button>
    <button type="button" data-insert="<ul>\n  <li>Madde 1</li>\n  <li>Madde 2</li>\n</ul>">Sırasız Liste</button>
    <button type="button" data-insert="<ol>\n  <li>Adım 1</li>\n  <li>Adım 2</li>\n</ol>">Sıralı Liste</button>
  </div>`;
}

function bindRteToolbars() {
  root.querySelectorAll('.rte-toolbar').forEach((bar) => {
    const id = bar.getAttribute('data-rte-for');
    bar.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ta = document.getElementById(id);
        if (!ta) return;
        const start = ta.selectionStart || 0;
        const end = ta.selectionEnd || 0;
        const selected = ta.value.slice(start, end);
        let replacement = '';
        if (btn.dataset.wrap) {
          const [open, close] = btn.dataset.wrap.split(',');
          replacement = `${open}${selected || 'Metin'}${close}`;
        } else if (btn.dataset.insert) {
          replacement = btn.dataset.insert;
        }
        ta.value = ta.value.slice(0, start) + replacement + ta.value.slice(end);
        ta.focus();
      });
    });
  });
}

function renderDashboard() {
  const d = state.data;
  const pageCount = Object.keys(d.pages || {}).length;
  const newMsgs = state.messages.filter((m) => m.status === 'new').length;
  return `
  <div class="topbar">
    <div>
      <h1>İçerik Yönetim Özeti</h1>
      <p>Aurenis Danışmanlık Türkçe ve İngilizce web sitesinin tüm içeriklerini buradan yönetebilirsiniz.</p>
    </div>
    <div class="topbar-actions">
      <a class="btn btn-outline" href="/" target="_blank" rel="noopener">Canlı Siteyi Aç (TR) &#8599;</a>
      <a class="btn btn-outline" href="/en" target="_blank" rel="noopener">Live Site (EN) &#8599;</a>
    </div>
  </div>

  <div class="stats-cards">
    <div class="stat-card" data-jump="pages"><div class="num">${pageCount}</div><div class="lbl">Yönetilebilir Sayfa (TR/EN)</div></div>
    <div class="stat-card" data-jump="articles"><div class="num">${d.articles.length}</div><div class="lbl">Makale</div></div>
    <div class="stat-card" data-jump="gallery"><div class="num">${d.gallery.length}</div><div class="lbl">Galeri Öğesi (Fotoğraf & Video)</div></div>
    <div class="stat-card" data-jump="services"><div class="num">${d.services.length}</div><div class="lbl">Danışmanlık Hizmeti</div></div>
    <div class="stat-card" data-jump="team"><div class="num">${d.team.length}</div><div class="lbl">Danışman Profili</div></div>
    <div class="stat-card" data-jump="messages"><div class="num">${state.messages.length}</div><div class="lbl">İletişim Mesajı (${newMsgs} yeni)</div></div>
  </div>

  <div class="panel-card">
    <h2>Hızlı İşlemler</h2>
    <div style="display:flex;flex-wrap:wrap;gap:10px;">
      <button class="btn btn-primary" data-jump="pages">Sayfaları Düzenle</button>
      <button class="btn btn-gold" id="dashNewArticle">+ Yeni Makale Ekle</button>
      <button class="btn btn-outline" id="dashNewGallery">+ Galeriye Fotoğraf / Video Ekle</button>
      <button class="btn btn-outline" data-jump="settings">Genel Site Ayarları</button>
    </div>
  </div>

  <div class="panel-card">
    <h2>Son Makaleler</h2>
    <div class="table-scroll">
      <table class="cms-table">
        <thead><tr><th>Başlık (TR)</th><th>Başlık (EN)</th><th>Kategori</th><th>Tarih</th><th>Durum</th></tr></thead>
        <tbody>
          ${d.articles
            .map(
              (a) => `
          <tr>
            <td><strong>${esc(a.title?.tr)}</strong></td>
            <td>${esc(a.title?.en)}</td>
            <td>${esc(a.category?.tr)}</td>
            <td>${esc(a.date)}</td>
            <td><span class="pill ${a.published !== false ? 'pill-ok' : 'pill-muted'}">${a.published !== false ? 'Yayında' : 'Taslak'}</span></td>
          </tr>`
            )
            .join('')}
        </tbody>
      </table>
    </div>
  </div>`;
}

function renderPagesTab() {
  const pages = Object.values(state.data.pages || {}).sort((a, b) => (a.order || 99) - (b.order || 99));

  if (state.editingPageId) {
    const p = state.data.pages[state.editingPageId];
    const meta = PAGE_LABELS[state.editingPageId] || { tr: state.editingPageId, urlTr: '/', urlEn: '/en' };
    return `
    <div class="topbar">
      <div>
        <h1>Sayfa Düzenle: ${esc(meta.tr)}</h1>
        <p>Türkçe ve İngilizce içerikleri ayrı ayrı düzenleyip kaydedin. Değişiklikler anında canlı sitede yayınlanır.</p>
      </div>
      <div class="topbar-actions">
        <a class="btn btn-outline" href="${meta.urlTr}" target="_blank" rel="noopener">TR Önizle &#8599;</a>
        <a class="btn btn-outline" href="${meta.urlEn}" target="_blank" rel="noopener">EN Önizle &#8599;</a>
        <button class="btn btn-outline" id="cancelPageEdit">&larr; Listeye Dön</button>
      </div>
    </div>

    <form id="pageForm" class="panel-card">
      <div class="lang-tabs">
        <button type="button" class="lang-tab ${state.langTab === 'tr' ? 'active' : ''}" data-lang-tab="tr">Türkçe İçerik (TR)</button>
        <button type="button" class="lang-tab ${state.langTab === 'en' ? 'active' : ''}" data-lang-tab="en">English Content (EN)</button>
      </div>

      <div data-lang-panel="tr" style="${state.langTab === 'tr' ? '' : 'display:none;'}">
        <div class="form-grid-2">
          <div class="field">
            <label for="pMenuTr">Menü Başlığı (TR)</label>
            <input id="pMenuTr" name="menuTitle_tr" type="text" value="${esc(p.menuTitle?.tr)}" required>
          </div>
          <div class="field">
            <label for="pTitleTr">Sayfa Ana Başlığı (TR)</label>
            <input id="pTitleTr" name="title_tr" type="text" value="${esc(p.title?.tr)}" required>
          </div>
        </div>
        <div class="field">
          <label for="pSubTr">Alt Başlık / Özet (TR)</label>
          <textarea id="pSubTr" name="subtitle_tr" rows="2">${esc(p.subtitle?.tr)}</textarea>
        </div>
        <div class="field">
          <label for="pBodyTr">Sayfa İçeriği (TR · HTML destekli)</label>
          ${renderRteToolbar('pBodyTr')}
          <textarea id="pBodyTr" name="body_tr" class="code-area">${esc(p.body?.tr)}</textarea>
        </div>
        <div class="field">
          <label for="pSeoTr">SEO Meta Açıklaması (TR)</label>
          <input id="pSeoTr" name="seo_tr" type="text" value="${esc(p.seoDescription?.tr)}">
        </div>
      </div>

      <div data-lang-panel="en" style="${state.langTab === 'en' ? '' : 'display:none;'}">
        <div class="form-grid-2">
          <div class="field">
            <label for="pMenuEn">Menu Label (EN)</label>
            <input id="pMenuEn" name="menuTitle_en" type="text" value="${esc(p.menuTitle?.en)}" required>
          </div>
          <div class="field">
            <label for="pTitleEn">Page Heading (EN)</label>
            <input id="pTitleEn" name="title_en" type="text" value="${esc(p.title?.en)}" required>
          </div>
        </div>
        <div class="field">
          <label for="pSubEn">Subtitle / Summary (EN)</label>
          <textarea id="pSubEn" name="subtitle_en" rows="2">${esc(p.subtitle?.en)}</textarea>
        </div>
        <div class="field">
          <label for="pBodyEn">Page Body (EN · HTML supported)</label>
          ${renderRteToolbar('pBodyEn')}
          <textarea id="pBodyEn" name="body_en" class="code-area">${esc(p.body?.en)}</textarea>
        </div>
        <div class="field">
          <label for="pSeoEn">SEO Meta Description (EN)</label>
          <input id="pSeoEn" name="seo_en" type="text" value="${esc(p.seoDescription?.en)}">
        </div>
      </div>

      <div class="field" style="margin-top:16px;padding-top:16px;border-top:1px solid var(--line);">
        <label for="pImage">Kapak Görseli</label>
        ${renderMediaPicker('pImage', p.image)}
      </div>

      <div style="display:flex;gap:10px;margin-top:20px;">
        <button id="savePageBtn" class="btn btn-primary" type="submit">Değişiklikleri Kaydet</button>
        <button class="btn btn-outline" type="button" id="cancelPageEdit2">İptal</button>
      </div>
    </form>`;
  }

  return `
  <div class="topbar">
    <div>
      <h1>Sayfalar (TR / EN)</h1>
      <p>Sitedeki 7 temel sayfanın başlık, menü etiketi, metin ve görsellerini düzenleyin.</p>
    </div>
  </div>
  <div class="panel-card">
    <div class="table-scroll">
      <table class="cms-table">
        <thead><tr><th>Görsel</th><th>Menü (TR / EN)</th><th>Sayfa Başlığı (TR)</th><th>URL</th><th>İşlem</th></tr></thead>
        <tbody>
          ${pages
            .map((p) => {
              const meta = PAGE_LABELS[p.id] || { urlTr: '/', urlEn: '/en' };
              return `
          <tr>
            <td><img class="thumb" src="${esc(p.image || '/img/hero-kozmetik.jpg')}" alt=""></td>
            <td><strong>${esc(p.menuTitle?.tr)}</strong><br><span style="color:var(--muted);font-size:0.82rem;">${esc(p.menuTitle?.en)}</span></td>
            <td>${esc(p.title?.tr)}</td>
            <td style="font-size:0.82rem;"><code>${esc(meta.urlTr)}</code><br><code>${esc(meta.urlEn)}</code></td>
            <td>
              <button class="btn btn-primary btn-sm" data-edit-page="${esc(p.id)}">Düzenle</button>
              <a class="btn btn-outline btn-sm" href="${esc(meta.urlTr)}" target="_blank" rel="noopener">Görüntüle</a>
            </td>
          </tr>`;
            })
            .join('')}
        </tbody>
      </table>
    </div>
  </div>`;
}

function renderArticlesTab() {
  if (state.editingArticle) {
    const a = state.editingArticle;
    const isNew = !a.id;
    return `
    <div class="topbar">
      <div>
        <h1>${isNew ? 'Yeni Makale Oluştur' : 'Makale Düzenle'}</h1>
        <p>Her makalenin Türkçe ve İngilizce başlık, kategori, etiket ve metinlerini ayrı ayrı girebilirsiniz.</p>
      </div>
      <div class="topbar-actions">
        <button class="btn btn-outline" id="cancelArticleEdit">&larr; Makalelere Dön</button>
      </div>
    </div>

    <form id="articleForm" class="panel-card">
      <div class="form-grid-2">
        <div class="field">
          <label for="aAuthor">Yazar</label>
          <input id="aAuthor" name="author" type="text" value="${esc(a.author || 'Dr. Selin Akyürek')}" required>
        </div>
        <div class="field">
          <label for="aDate">Yayın Tarihi</label>
          <input id="aDate" name="date" type="date" value="${esc(a.date || new Date().toISOString().slice(0, 10))}" required>
        </div>
      </div>

      <div class="field">
        <label style="display:flex;align-items:center;gap:8px;cursor:pointer;">
          <input id="aPublished" type="checkbox" ${a.published !== false ? 'checked' : ''} style="width:auto;">
          Makale sitede yayında olsun
        </label>
      </div>

      <div class="lang-tabs">
        <button type="button" class="lang-tab ${state.langTab === 'tr' ? 'active' : ''}" data-lang-tab="tr">Türkçe (TR)</button>
        <button type="button" class="lang-tab ${state.langTab === 'en' ? 'active' : ''}" data-lang-tab="en">English (EN)</button>
      </div>

      <div data-lang-panel="tr" style="${state.langTab === 'tr' ? '' : 'display:none;'}">
        <div class="form-grid-2">
          <div class="field">
            <label for="aTitleTr">Makale Başlığı (TR)</label>
            <input id="aTitleTr" type="text" value="${esc(a.title?.tr)}" required>
          </div>
          <div class="field">
            <label for="aSlugTr">URL Kısa Adı / Slug (TR)</label>
            <input id="aSlugTr" type="text" value="${esc(a.slug?.tr)}" placeholder="otomatik oluşturulur">
          </div>
        </div>
        <div class="form-grid-2">
          <div class="field">
            <label for="aCatTr">Kategori (TR)</label>
            <input id="aCatTr" type="text" value="${esc(a.category?.tr)}" required placeholder="Örn. Turquality ve Devlet Destekleri">
          </div>
          <div class="field">
            <label for="aTagsTr">Etiketler (TR · virgülle ayırın)</label>
            <input id="aTagsTr" type="text" value="${esc((a.tags?.tr || []).join(', '))}" placeholder="turquality, kozmetik, ihracat">
          </div>
        </div>
        <div class="field">
          <label for="aExcTr">Kısa Özet (TR)</label>
          <textarea id="aExcTr" rows="2" required>${esc(a.excerpt?.tr)}</textarea>
        </div>
        <div class="field">
          <label for="aBodyTr">Makale İçeriği (TR)</label>
          ${renderRteToolbar('aBodyTr')}
          <textarea id="aBodyTr" class="code-area" required>${esc(a.body?.tr)}</textarea>
        </div>
      </div>

      <div data-lang-panel="en" style="${state.langTab === 'en' ? '' : 'display:none;'}">
        <div class="form-grid-2">
          <div class="field">
            <label for="aTitleEn">Article Title (EN)</label>
            <input id="aTitleEn" type="text" value="${esc(a.title?.en)}" required>
          </div>
          <div class="field">
            <label for="aSlugEn">URL Slug (EN)</label>
            <input id="aSlugEn" type="text" value="${esc(a.slug?.en)}" placeholder="auto-generated">
          </div>
        </div>
        <div class="form-grid-2">
          <div class="field">
            <label for="aCatEn">Category (EN)</label>
            <input id="aCatEn" type="text" value="${esc(a.category?.en)}" required placeholder="e.g. Turquality and Government Incentives">
          </div>
          <div class="field">
            <label for="aTagsEn">Tags (EN · comma-separated)</label>
            <input id="aTagsEn" type="text" value="${esc((a.tags?.en || []).join(', '))}" placeholder="turquality, cosmetics, export">
          </div>
        </div>
        <div class="field">
          <label for="aExcEn">Short Excerpt (EN)</label>
          <textarea id="aExcEn" rows="2" required>${esc(a.excerpt?.en)}</textarea>
        </div>
        <div class="field">
          <label for="aBodyEn">Article Body (EN)</label>
          ${renderRteToolbar('aBodyEn')}
          <textarea id="aBodyEn" class="code-area" required>${esc(a.body?.en)}</textarea>
        </div>
      </div>

      <div class="field" style="margin-top:16px;padding-top:16px;border-top:1px solid var(--line);">
        <label for="aImage">Kapak Görseli</label>
        ${renderMediaPicker('aImage', a.image || '/img/dogal-urunler.jpg')}
      </div>

      <div style="display:flex;gap:10px;margin-top:20px;">
        <button class="btn btn-primary" type="submit">${isNew ? 'Makaleyi Yayınla' : 'Değişiklikleri Kaydet'}</button>
        <button class="btn btn-outline" type="button" id="cancelArticleEdit2">İptal</button>
      </div>
    </form>`;
  }

  return `
  <div class="topbar">
    <div>
      <h1>Makaleler (Blog)</h1>
      <p>Kategori ve etiketli Türkçe / İngilizce makalelerinizi ekleyin, düzenleyin veya kaldırın.</p>
    </div>
    <div class="topbar-actions">
      <button id="newArticleBtn" class="btn btn-primary">+ Yeni Makale Ekle</button>
    </div>
  </div>
  <div class="panel-card">
    <div class="table-scroll">
      <table class="cms-table">
        <thead><tr><th>Görsel</th><th>Başlık (TR / EN)</th><th>Kategori & Etiketler</th><th>Tarih</th><th>Durum</th><th>İşlem</th></tr></thead>
        <tbody>
          ${state.data.articles
            .map(
              (a) => `
          <tr>
            <td><img class="thumb" src="${esc(a.image)}" alt=""></td>
            <td><strong>${esc(a.title?.tr)}</strong><br><span style="color:var(--muted);font-size:0.82rem;">${esc(a.title?.en)}</span></td>
            <td>
              <span class="pill pill-new">${esc(a.category?.tr)}</span>
              <div style="font-size:0.78rem;color:var(--muted);margin-top:4px;">${esc((a.tags?.tr || []).map((t) => `#${t}`).join(' '))}</div>
            </td>
            <td>${esc(a.date)}</td>
            <td><span class="pill ${a.published !== false ? 'pill-ok' : 'pill-muted'}">${a.published !== false ? 'Yayında' : 'Taslak'}</span></td>
            <td style="white-space:nowrap;">
              <button class="btn btn-primary btn-sm" data-edit-article="${esc(a.id)}">Düzenle</button>
              <button class="btn btn-danger btn-sm" data-del-article="${esc(a.id)}">Sil</button>
            </td>
          </tr>`
            )
            .join('')}
        </tbody>
      </table>
    </div>
  </div>`;
}

function renderGalleryTab() {
  if (state.editingGallery) {
    const g = state.editingGallery;
    const isNew = !g.id;
    return `
    <div class="topbar">
      <div>
        <h1>${isNew ? 'Yeni Galeri Öğesi Ekle' : 'Galeri Öğesini Düzenle'}</h1>
        <p>Fotoğraf veya video ekleyip Türkçe ve İngilizce başlık ile açıklamalarını girin.</p>
      </div>
      <div class="topbar-actions">
        <button class="btn btn-outline" id="cancelGalleryEdit">&larr; Galeriye Dön</button>
      </div>
    </div>

    <form id="galleryForm" class="panel-card">
      <div class="form-grid-2">
        <div class="field">
          <label for="gType">Tür</label>
          <select id="gType">
            <option value="image" ${g.type !== 'video' ? 'selected' : ''}>Fotoğraf</option>
            <option value="video" ${g.type === 'video' ? 'selected' : ''}>Video (MP4)</option>
          </select>
        </div>
        <div class="field">
          <label for="gOrder">Sıra Numarası</label>
          <input id="gOrder" type="number" min="1" max="999" value="${esc(g.order || state.data.gallery.length + 1)}">
        </div>
      </div>

      <div class="field">
        <label for="gSrc">Medya Dosyası (URL veya Yükle)</label>
        ${renderMediaPicker('gSrc', g.src || '/img/dogal-urunler.jpg')}
      </div>

      <div class="field">
        <label for="gPoster">Video Kapak Görseli (yalnızca video için)</label>
        <input id="gPoster" type="text" value="${esc(g.poster || '')}" placeholder="/img/video-kapak.jpg">
      </div>

      <div class="form-grid-2">
        <div class="field">
          <label for="gTitleTr">Başlık (TR)</label>
          <input id="gTitleTr" type="text" value="${esc(g.title?.tr)}" required>
        </div>
        <div class="field">
          <label for="gTitleEn">Title (EN)</label>
          <input id="gTitleEn" type="text" value="${esc(g.title?.en)}" required>
        </div>
      </div>

      <div class="form-grid-2">
        <div class="field">
          <label for="gDescTr">Açıklama (TR)</label>
          <textarea id="gDescTr" rows="3" required>${esc(g.description?.tr)}</textarea>
        </div>
        <div class="field">
          <label for="gDescEn">Description (EN)</label>
          <textarea id="gDescEn" rows="3" required>${esc(g.description?.en)}</textarea>
        </div>
      </div>

      <div class="field">
        <label style="display:flex;align-items:center;gap:8px;cursor:pointer;">
          <input id="gPublished" type="checkbox" ${g.published !== false ? 'checked' : ''} style="width:auto;">
          Galeride yayında olsun
        </label>
      </div>

      <div style="display:flex;gap:10px;margin-top:16px;">
        <button class="btn btn-primary" type="submit">${isNew ? 'Galeriye Ekle' : 'Kaydet'}</button>
        <button class="btn btn-outline" type="button" id="cancelGalleryEdit2">İptal</button>
      </div>
    </form>`;
  }

  return `
  <div class="topbar">
    <div>
      <h1>Galeri Yönetimi</h1>
      <p>Toplam ${state.data.gallery.length} öğe (fotoğraf ve tanıtım videosu). Başlık ve açıklamaları TR/EN düzenleyebilirsiniz.</p>
    </div>
    <div class="topbar-actions">
      <button id="newGalleryBtn" class="btn btn-primary">+ Yeni Fotoğraf / Video</button>
    </div>
  </div>
  <div class="gallery-admin-grid">
    ${state.data.gallery
      .map(
        (g) => `
    <div class="gallery-admin-card">
      ${
        g.type === 'video'
          ? `<video src="${esc(g.src)}" poster="${esc(g.poster || '/img/video-kapak.jpg')}" muted></video>`
          : `<img src="${esc(g.src)}" alt="${esc(g.title?.tr)}">`
      }
      <div class="gallery-admin-body">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <span class="pill ${g.type === 'video' ? 'pill-new' : 'pill-ok'}">${g.type === 'video' ? 'Video' : 'Fotoğraf'} #${esc(g.order)}</span>
          <span style="font-size:0.75rem;color:var(--muted);">${g.published !== false ? 'Yayında' : 'Gizli'}</span>
        </div>
        <strong>${esc(g.title?.tr)}</strong>
        <div style="font-size:0.8rem;color:var(--muted);">${esc(g.description?.tr)}</div>
        <div class="gallery-admin-actions">
          <button class="btn btn-primary btn-sm" data-edit-gallery="${esc(g.id)}">Düzenle</button>
          <button class="btn btn-danger btn-sm" data-del-gallery="${esc(g.id)}">Sil</button>
        </div>
      </div>
    </div>`
      )
      .join('')}
  </div>`;
}

function renderServicesTab() {
  if (state.editingService) {
    const s = state.editingService;
    const isNew = !s.id;
    return `
    <div class="topbar">
      <div>
        <h1>${isNew ? 'Yeni Hizmet Ekle' : 'Hizmet Düzenle'}</h1>
        <p>Danışmanlık hizmetinin Türkçe ve İngilizce bilgilerini düzenleyin.</p>
      </div>
      <div class="topbar-actions">
        <button class="btn btn-outline" id="cancelServiceEdit">&larr; Hizmetlere Dön</button>
      </div>
    </div>
    <form id="serviceForm" class="panel-card">
      <div class="form-grid-2">
        <div class="field">
          <label for="sOrder">Sıra</label>
          <input id="sOrder" type="number" min="1" max="99" value="${esc(s.order || state.data.services.length + 1)}">
        </div>
        <div class="field" style="justify-content:center;">
          <label style="display:flex;align-items:center;gap:8px;cursor:pointer;margin-top:20px;">
            <input id="sPublished" type="checkbox" ${s.published !== false ? 'checked' : ''} style="width:auto;"> Yayında
          </label>
        </div>
      </div>
      <div class="field">
        <label for="sImage">Hizmet Görseli</label>
        ${renderMediaPicker('sImage', s.image || '/img/marka-stratejisi.jpg')}
      </div>
      <div class="lang-tabs">
        <button type="button" class="lang-tab ${state.langTab === 'tr' ? 'active' : ''}" data-lang-tab="tr">Türkçe (TR)</button>
        <button type="button" class="lang-tab ${state.langTab === 'en' ? 'active' : ''}" data-lang-tab="en">English (EN)</button>
      </div>
      <div data-lang-panel="tr" style="${state.langTab === 'tr' ? '' : 'display:none;'}">
        <div class="field"><label for="sTitleTr">Hizmet Adı (TR)</label><input id="sTitleTr" type="text" value="${esc(s.title?.tr)}" required></div>
        <div class="field"><label for="sSumTr">Kısa Tanıtım (TR)</label><textarea id="sSumTr" rows="2" required>${esc(s.summary?.tr)}</textarea></div>
        <div class="field"><label for="sBodyTr">Detaylı Açıklama (TR)</label>${renderRteToolbar('sBodyTr')}<textarea id="sBodyTr" class="code-area" required>${esc(s.body?.tr)}</textarea></div>
      </div>
      <div data-lang-panel="en" style="${state.langTab === 'en' ? '' : 'display:none;'}">
        <div class="field"><label for="sTitleEn">Service Title (EN)</label><input id="sTitleEn" type="text" value="${esc(s.title?.en)}" required></div>
        <div class="field"><label for="sSumEn">Short Summary (EN)</label><textarea id="sSumEn" rows="2" required>${esc(s.summary?.en)}</textarea></div>
        <div class="field"><label for="sBodyEn">Detailed Description (EN)</label>${renderRteToolbar('sBodyEn')}<textarea id="sBodyEn" class="code-area" required>${esc(s.body?.en)}</textarea></div>
      </div>
      <div style="display:flex;gap:10px;margin-top:16px;">
        <button class="btn btn-primary" type="submit">Kaydet</button>
        <button class="btn btn-outline" type="button" id="cancelServiceEdit2">İptal</button>
      </div>
    </form>`;
  }

  return `
  <div class="topbar">
    <div>
      <h1>Danışmanlık Hizmetleri</h1>
      <p>Anasayfa ve Hizmetler sayfasında listelenen danışmanlık alanları.</p>
    </div>
    <div class="topbar-actions">
      <button id="newServiceBtn" class="btn btn-primary">+ Yeni Hizmet</button>
    </div>
  </div>
  <div class="panel-card">
    <div class="table-scroll">
      <table class="cms-table">
        <thead><tr><th>Sıra</th><th>Görsel</th><th>Hizmet (TR / EN)</th><th>Durum</th><th>İşlem</th></tr></thead>
        <tbody>
          ${state.data.services
            .map(
              (s) => `
          <tr>
            <td>${esc(s.order)}</td>
            <td><img class="thumb" src="${esc(s.image)}" alt=""></td>
            <td><strong>${esc(s.title?.tr)}</strong><br><span style="color:var(--muted);font-size:0.82rem;">${esc(s.title?.en)}</span></td>
            <td><span class="pill ${s.published !== false ? 'pill-ok' : 'pill-muted'}">${s.published !== false ? 'Yayında' : 'Taslak'}</span></td>
            <td style="white-space:nowrap;">
              <button class="btn btn-primary btn-sm" data-edit-service="${esc(s.id)}">Düzenle</button>
              <button class="btn btn-danger btn-sm" data-del-service="${esc(s.id)}">Sil</button>
            </td>
          </tr>`
            )
            .join('')}
        </tbody>
      </table>
    </div>
  </div>`;
}

function renderTeamTab() {
  if (state.editingTeam) {
    const m = state.editingTeam;
    const isNew = !m.id;
    return `
    <div class="topbar">
      <div>
        <h1>${isNew ? 'Yeni Danışman Ekle' : 'Danışman Düzenle'}</h1>
        <p>Danışmanlarımız sayfasında görünen ekip üyesi bilgilerini yönetin.</p>
      </div>
      <div class="topbar-actions"><button class="btn btn-outline" id="cancelTeamEdit">&larr; Listeye Dön</button></div>
    </div>
    <form id="teamForm" class="panel-card">
      <div class="form-grid-2">
        <div class="field"><label for="tName">Ad Soyad</label><input id="tName" type="text" value="${esc(m.name)}" required></div>
        <div class="field"><label for="tOrder">Sıra</label><input id="tOrder" type="number" min="1" max="99" value="${esc(m.order || state.data.team.length + 1)}"></div>
      </div>
      <div class="form-grid-2">
        <div class="field"><label for="tEmail">E-posta</label><input id="tEmail" type="email" value="${esc(m.email)}"></div>
        <div class="field"><label for="tLinkedin">LinkedIn URL</label><input id="tLinkedin" type="url" value="${esc(m.linkedin)}"></div>
      </div>
      <div class="field"><label for="tPhoto">Fotoğraf</label>${renderMediaPicker('tPhoto', m.photo || '/img/ekip-selin-akyurek.jpg')}</div>
      <div class="form-grid-2">
        <div class="field"><label for="tRoleTr">Unvan (TR)</label><input id="tRoleTr" type="text" value="${esc(m.role?.tr)}" required></div>
        <div class="field"><label for="tRoleEn">Role / Title (EN)</label><input id="tRoleEn" type="text" value="${esc(m.role?.en)}" required></div>
      </div>
      <div class="form-grid-2">
        <div class="field"><label for="tBioTr">Kısa Özgeçmiş (TR)</label><textarea id="tBioTr" rows="4" required>${esc(m.bio?.tr)}</textarea></div>
        <div class="field"><label for="tBioEn">Short Bio (EN)</label><textarea id="tBioEn" rows="4" required>${esc(m.bio?.en)}</textarea></div>
      </div>
      <div class="field">
        <label style="display:flex;align-items:center;gap:8px;cursor:pointer;">
          <input id="tPublished" type="checkbox" ${m.published !== false ? 'checked' : ''} style="width:auto;"> Sitede görünsün
        </label>
      </div>
      <div style="display:flex;gap:10px;margin-top:16px;">
        <button class="btn btn-primary" type="submit">Kaydet</button>
        <button class="btn btn-outline" type="button" id="cancelTeamEdit2">İptal</button>
      </div>
    </form>`;
  }

  return `
  <div class="topbar">
    <div>
      <h1>Danışmanlarımız (Ekip)</h1>
      <p>Ekip sayfasında yer alan danışman profillerini düzenleyin.</p>
    </div>
    <div class="topbar-actions"><button id="newTeamBtn" class="btn btn-primary">+ Yeni Danışman</button></div>
  </div>
  <div class="panel-card">
    <div class="table-scroll">
      <table class="cms-table">
        <thead><tr><th>Fotoğraf</th><th>Ad Soyad</th><th>Unvan (TR / EN)</th><th>İşlem</th></tr></thead>
        <tbody>
          ${state.data.team
            .map(
              (m) => `
          <tr>
            <td><img class="thumb" style="width:46px;height:46px;border-radius:999px;" src="${esc(m.photo)}" alt=""></td>
            <td><strong>${esc(m.name)}</strong><br><span style="font-size:0.8rem;color:var(--muted);">${esc(m.email)}</span></td>
            <td>${esc(m.role?.tr)}<br><span style="color:var(--muted);font-size:0.82rem;">${esc(m.role?.en)}</span></td>
            <td style="white-space:nowrap;">
              <button class="btn btn-primary btn-sm" data-edit-team="${esc(m.id)}">Düzenle</button>
              <button class="btn btn-danger btn-sm" data-del-team="${esc(m.id)}">Sil</button>
            </td>
          </tr>`
            )
            .join('')}
        </tbody>
      </table>
    </div>
  </div>`;
}

function renderSettingsTab() {
  const s = state.data.settings;
  return `
  <div class="topbar">
    <div>
      <h1>Genel Site Ayarları</h1>
      <p>Marka adı, slogan, iletişim bilgileri, tanıtım videosu ve üst verileri güncelleyin.</p>
    </div>
  </div>
  <form id="settingsForm" class="panel-card">
    <div class="form-grid-2">
      <div class="field"><label for="setSiteName">Firma / Site Adı</label><input id="setSiteName" type="text" value="${esc(s.siteName)}" required></div>
      <div class="field"><label for="setWebsite">Web Sitesi</label><input id="setWebsite" type="text" value="${esc(s.website)}"></div>
    </div>
    <div class="form-grid-2">
      <div class="field"><label for="setSloganTr">Slogan (TR)</label><input id="setSloganTr" type="text" value="${esc(s.slogan?.tr)}" required></div>
      <div class="field"><label for="setSloganEn">Slogan (EN)</label><input id="setSloganEn" type="text" value="${esc(s.slogan?.en)}" required></div>
    </div>
    <div class="form-grid-2">
      <div class="field"><label for="setPhone">Telefon</label><input id="setPhone" type="text" value="${esc(s.phone)}" required></div>
      <div class="field"><label for="setEmail">E-posta</label><input id="setEmail" type="email" value="${esc(s.email)}" required></div>
    </div>
    <div class="form-grid-2">
      <div class="field"><label for="setAddrTr">Adres (TR)</label><textarea id="setAddrTr" rows="2">${esc(s.address?.tr)}</textarea></div>
      <div class="field"><label for="setAddrEn">Address (EN)</label><textarea id="setAddrEn" rows="2">${esc(s.address?.en)}</textarea></div>
    </div>
    <div class="form-grid-2">
      <div class="field"><label for="setHoursTr">Çalışma Saatleri (TR)</label><textarea id="setHoursTr" rows="2">${esc(s.workingHours?.tr)}</textarea></div>
      <div class="field"><label for="setHoursEn">Working Hours (EN)</label><textarea id="setHoursEn" rows="2">${esc(s.workingHours?.en)}</textarea></div>
    </div>
    <div class="form-grid-2">
      <div class="field"><label for="setVidTr">Tanıtım Videosu Başlığı (TR)</label><input id="setVidTr" type="text" value="${esc(s.videoTitle?.tr)}"></div>
      <div class="field"><label for="setVidEn">Promo Video Title (EN)</label><input id="setVidEn" type="text" value="${esc(s.videoTitle?.en)}"></div>
    </div>
    <div class="form-grid-2">
      <div class="field"><label for="setVidTextTr">Video Açıklaması (TR)</label><textarea id="setVidTextTr" rows="2">${esc(s.videoText?.tr)}</textarea></div>
      <div class="field"><label for="setVidTextEn">Video Description (EN)</label><textarea id="setVidTextEn" rows="2">${esc(s.videoText?.en)}</textarea></div>
    </div>
    <div class="form-grid-2">
      <div class="field"><label for="setFooterTr">Alt Bilgi Metni (TR)</label><input id="setFooterTr" type="text" value="${esc(s.footerText?.tr)}"></div>
      <div class="field"><label for="setFooterEn">Footer Text (EN)</label><input id="setFooterEn" type="text" value="${esc(s.footerText?.en)}"></div>
    </div>
    <button class="btn btn-primary" type="submit">Ayarları Kaydet</button>
  </form>`;
}

function renderMessagesTab() {
  return `
  <div class="topbar">
    <div>
      <h1>Gelen İletişim Mesajları</h1>
      <p>İletişim sayfasındaki form üzerinden ziyaretçilerin gönderdiği talepler.</p>
    </div>
  </div>
  <div class="panel-card">
    ${
      state.messages.length === 0
        ? '<p style="color:var(--muted);">Henüz iletişim formu mesajı bulunmuyor.</p>'
        : `
    <div class="table-scroll">
      <table class="cms-table">
        <thead><tr><th>Tarih</th><th>Gönderen</th><th>Konu & Mesaj</th><th>Durum</th><th>İşlem</th></tr></thead>
        <tbody>
          ${state.messages
            .map(
              (m) => `
          <tr>
            <td style="white-space:nowrap;font-size:0.8rem;">${esc(String(m.createdAt || '').slice(0, 16).replace('T', ' '))}</td>
            <td>
              <strong>${esc(m.name)}</strong><br>
              <span style="font-size:0.82rem;color:var(--muted);">${esc(m.email)}${m.company ? ` · ${esc(m.company)}` : ''}</span>
            </td>
            <td>
              <strong>${esc(m.subject)}</strong>
              <div style="font-size:0.85rem;color:var(--muted);margin-top:4px;max-width:420px;">${esc(m.message)}</div>
            </td>
            <td><span class="pill ${m.status === 'new' ? 'pill-new' : 'pill-ok'}">${m.status === 'new' ? 'Yeni' : 'Okundu'}</span></td>
            <td style="white-space:nowrap;">
              ${m.status === 'new' ? `<button class="btn btn-outline btn-sm" data-read-msg="${esc(m.id)}">Okundu</button>` : ''}
              <button class="btn btn-danger btn-sm" data-del-msg="${esc(m.id)}">Sil</button>
            </td>
          </tr>`
            )
            .join('')}
        </tbody>
      </table>
    </div>`
    }
  </div>`;
}

function renderApp() {
  if (!state.data) {
    root.innerHTML = '<div class="login-shell"><p>İçerikler yükleniyor...</p></div>';
    return;
  }

  const tabs = [
    { id: 'dashboard', label: 'Özet' },
    { id: 'pages', label: 'Sayfalar', count: Object.keys(state.data.pages || {}).length },
    { id: 'articles', label: 'Makaleler', count: state.data.articles.length },
    { id: 'gallery', label: 'Galeri', count: state.data.gallery.length },
    { id: 'services', label: 'Hizmetler', count: state.data.services.length },
    { id: 'team', label: 'Danışmanlar', count: state.data.team.length },
    { id: 'settings', label: 'Genel Ayarlar' },
    { id: 'messages', label: 'Mesajlar', count: state.messages.length },
  ];

  let mainHtml = '';
  if (state.tab === 'dashboard') mainHtml = renderDashboard();
  else if (state.tab === 'pages') mainHtml = renderPagesTab();
  else if (state.tab === 'articles') mainHtml = renderArticlesTab();
  else if (state.tab === 'gallery') mainHtml = renderGalleryTab();
  else if (state.tab === 'services') mainHtml = renderServicesTab();
  else if (state.tab === 'team') mainHtml = renderTeamTab();
  else if (state.tab === 'settings') mainHtml = renderSettingsTab();
  else if (state.tab === 'messages') mainHtml = renderMessagesTab();

  root.innerHTML = `
  <div class="admin-layout">
    <aside class="admin-sidebar">
      <div class="sidebar-brand">
        <img src="/img/logo-mark.svg" alt="Aurenis">
        <div>
          <strong>AURENIS</strong>
          <small>İçerik Yönetimi</small>
        </div>
      </div>

      <nav class="sidebar-nav">
        ${tabs
          .map(
            (tb) => `
        <button type="button" class="side-btn ${state.tab === tb.id ? 'active' : ''}" data-tab="${tb.id}">
          <span>${tb.label}</span>
          ${tb.count !== undefined ? `<span class="side-badge">${tb.count}</span>` : ''}
        </button>`
          )
          .join('')}
      </nav>

      <div class="sidebar-footer">
        <div>Yönetici Oturumu (Aktif)</div>
        <a href="/" target="_blank" rel="noopener" style="color:var(--gold-light);">Canlı Siteyi Aç &#8599;</a>
        <button id="logoutBtn" class="btn btn-outline btn-sm" type="button" style="background:transparent;color:#f6efe6;border-color:rgba(223,192,137,0.35);">Çıkış Yap</button>
      </div>
    </aside>

    <main class="admin-main">
      ${mainHtml}
    </main>
  </div>`;

  bindAppEvents();
}

function resetEditors() {
  state.editingPageId = null;
  state.editingArticle = null;
  state.editingGallery = null;
  state.editingService = null;
  state.editingTeam = null;
  state.langTab = 'tr';
}

function bindAppEvents() {
  // Navigation tabs
  root.querySelectorAll('[data-tab], [data-jump]').forEach((el) => {
    el.addEventListener('click', () => {
      resetEditors();
      state.tab = el.getAttribute('data-tab') || el.getAttribute('data-jump');
      renderApp();
    });
  });

  // Language sub-tabs inside editors (preserves unsaved form values by toggling display)
  root.querySelectorAll('[data-lang-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-lang-tab');
      state.langTab = target;
      root.querySelectorAll('[data-lang-tab]').forEach((b) => b.classList.toggle('active', b === btn));
      root.querySelectorAll('[data-lang-panel]').forEach((panel) => {
        panel.style.display = panel.getAttribute('data-lang-panel') === target ? '' : 'none';
      });
    });
  });

  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
      await signOut(auth);
    });
  }

  // Dashboard shortcuts
  const dashNewArticle = document.getElementById('dashNewArticle');
  if (dashNewArticle) {
    dashNewArticle.addEventListener('click', () => {
      resetEditors();
      state.tab = 'articles';
      state.editingArticle = { published: true, title: {}, slug: {}, category: {}, tags: { tr: [], en: [] }, excerpt: {}, body: {} };
      renderApp();
    });
  }
  const dashNewGallery = document.getElementById('dashNewGallery');
  if (dashNewGallery) {
    dashNewGallery.addEventListener('click', () => {
      resetEditors();
      state.tab = 'gallery';
      state.editingGallery = { published: true, type: 'image', title: {}, description: {} };
      renderApp();
    });
  }

  bindMediaPickers();
  bindRteToolbars();

  // PAGES
  root.querySelectorAll('[data-edit-page]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.editingPageId = btn.getAttribute('data-edit-page');
      state.langTab = 'tr';
      renderApp();
    });
  });
  ['cancelPageEdit', 'cancelPageEdit2'].forEach((id) => {
    const b = document.getElementById(id);
    if (b) b.addEventListener('click', () => { state.editingPageId = null; renderApp(); });
  });
  const pageForm = document.getElementById('pageForm');
  if (pageForm) {
    pageForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      try {
        await api(`/api/admin/pages/${encodeURIComponent(state.editingPageId)}`, {
          method: 'PUT',
          body: JSON.stringify({
            menuTitle: { tr: document.getElementById('pMenuTr').value, en: document.getElementById('pMenuEn').value },
            title: { tr: document.getElementById('pTitleTr').value, en: document.getElementById('pTitleEn').value },
            subtitle: { tr: document.getElementById('pSubTr').value, en: document.getElementById('pSubEn').value },
            body: { tr: document.getElementById('pBodyTr').value, en: document.getElementById('pBodyEn').value },
            seoDescription: { tr: document.getElementById('pSeoTr').value, en: document.getElementById('pSeoEn').value },
            image: document.getElementById('pImage').value,
          }),
        });
        await loadAllData();
        showToast('Sayfa başarıyla güncellendi ve canlı sitede yayınlandı.');
        state.editingPageId = null;
        renderApp();
      } catch (err) {
        showToast(err.message, 'err');
      }
    });
  }

  // ARTICLES
  const newArtBtn = document.getElementById('newArticleBtn');
  if (newArtBtn) {
    newArtBtn.addEventListener('click', () => {
      state.editingArticle = { published: true, title: {}, slug: {}, category: {}, tags: { tr: [], en: [] }, excerpt: {}, body: {} };
      state.langTab = 'tr';
      renderApp();
    });
  }
  root.querySelectorAll('[data-edit-article]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-edit-article');
      state.editingArticle = state.data.articles.find((a) => a.id === id) || null;
      state.langTab = 'tr';
      renderApp();
    });
  });
  root.querySelectorAll('[data-del-article]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!confirm('Bu makaleyi silmek istediğinize emin misiniz?')) return;
      try {
        await api(`/api/admin/articles/${encodeURIComponent(btn.getAttribute('data-del-article'))}`, { method: 'DELETE' });
        await loadAllData();
        showToast('Makale silindi.');
        renderApp();
      } catch (err) { showToast(err.message, 'err'); }
    });
  });
  ['cancelArticleEdit', 'cancelArticleEdit2'].forEach((id) => {
    const b = document.getElementById(id);
    if (b) b.addEventListener('click', () => { state.editingArticle = null; renderApp(); });
  });
  const articleForm = document.getElementById('articleForm');
  if (articleForm) {
    articleForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const payload = {
        author: document.getElementById('aAuthor').value,
        date: document.getElementById('aDate').value,
        published: document.getElementById('aPublished').checked,
        image: document.getElementById('aImage').value,
        title: { tr: document.getElementById('aTitleTr').value, en: document.getElementById('aTitleEn').value },
        slug: { tr: document.getElementById('aSlugTr').value, en: document.getElementById('aSlugEn').value },
        category: { tr: document.getElementById('aCatTr').value, en: document.getElementById('aCatEn').value },
        tags: { tr: document.getElementById('aTagsTr').value, en: document.getElementById('aTagsEn').value },
        excerpt: { tr: document.getElementById('aExcTr').value, en: document.getElementById('aExcEn').value },
        body: { tr: document.getElementById('aBodyTr').value, en: document.getElementById('aBodyEn').value },
      };
      try {
        if (state.editingArticle.id) {
          await api(`/api/admin/articles/${encodeURIComponent(state.editingArticle.id)}`, { method: 'PUT', body: JSON.stringify(payload) });
        } else {
          await api('/api/admin/articles', { method: 'POST', body: JSON.stringify(payload) });
        }
        await loadAllData();
        showToast('Makale kaydedildi.');
        state.editingArticle = null;
        renderApp();
      } catch (err) { showToast(err.message, 'err'); }
    });
  }

  // GALLERY
  const newGalBtn = document.getElementById('newGalleryBtn');
  if (newGalBtn) {
    newGalBtn.addEventListener('click', () => {
      state.editingGallery = { published: true, type: 'image', title: {}, description: {} };
      renderApp();
    });
  }
  root.querySelectorAll('[data-edit-gallery]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-edit-gallery');
      state.editingGallery = state.data.gallery.find((g) => g.id === id) || null;
      renderApp();
    });
  });
  root.querySelectorAll('[data-del-gallery]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!confirm('Bu galeri öğesini silmek istediğinize emin misiniz?')) return;
      try {
        await api(`/api/admin/gallery/${encodeURIComponent(btn.getAttribute('data-del-gallery'))}`, { method: 'DELETE' });
        await loadAllData();
        showToast('Galeri öğesi silindi.');
        renderApp();
      } catch (err) { showToast(err.message, 'err'); }
    });
  });
  ['cancelGalleryEdit', 'cancelGalleryEdit2'].forEach((id) => {
    const b = document.getElementById(id);
    if (b) b.addEventListener('click', () => { state.editingGallery = null; renderApp(); });
  });
  const galleryForm = document.getElementById('galleryForm');
  if (galleryForm) {
    galleryForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const payload = {
        type: document.getElementById('gType').value,
        order: Number(document.getElementById('gOrder').value) || 1,
        src: document.getElementById('gSrc').value,
        poster: document.getElementById('gPoster').value,
        published: document.getElementById('gPublished').checked,
        title: { tr: document.getElementById('gTitleTr').value, en: document.getElementById('gTitleEn').value },
        description: { tr: document.getElementById('gDescTr').value, en: document.getElementById('gDescEn').value },
      };
      try {
        if (state.editingGallery.id) {
          await api(`/api/admin/gallery/${encodeURIComponent(state.editingGallery.id)}`, { method: 'PUT', body: JSON.stringify(payload) });
        } else {
          await api('/api/admin/gallery', { method: 'POST', body: JSON.stringify(payload) });
        }
        await loadAllData();
        showToast('Galeri öğesi kaydedildi.');
        state.editingGallery = null;
        renderApp();
      } catch (err) { showToast(err.message, 'err'); }
    });
  }

  // SERVICES
  const newSrvBtn = document.getElementById('newServiceBtn');
  if (newSrvBtn) {
    newSrvBtn.addEventListener('click', () => {
      state.editingService = { published: true, title: {}, summary: {}, body: {} };
      state.langTab = 'tr';
      renderApp();
    });
  }
  root.querySelectorAll('[data-edit-service]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-edit-service');
      state.editingService = state.data.services.find((s) => s.id === id) || null;
      state.langTab = 'tr';
      renderApp();
    });
  });
  root.querySelectorAll('[data-del-service]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!confirm('Bu hizmeti silmek istediğinize emin misiniz?')) return;
      try {
        await api(`/api/admin/services/${encodeURIComponent(btn.getAttribute('data-del-service'))}`, { method: 'DELETE' });
        await loadAllData();
        showToast('Hizmet silindi.');
        renderApp();
      } catch (err) { showToast(err.message, 'err'); }
    });
  });
  ['cancelServiceEdit', 'cancelServiceEdit2'].forEach((id) => {
    const b = document.getElementById(id);
    if (b) b.addEventListener('click', () => { state.editingService = null; renderApp(); });
  });
  const serviceForm = document.getElementById('serviceForm');
  if (serviceForm) {
    serviceForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const payload = {
        order: Number(document.getElementById('sOrder').value) || 1,
        published: document.getElementById('sPublished').checked,
        image: document.getElementById('sImage').value,
        title: { tr: document.getElementById('sTitleTr').value, en: document.getElementById('sTitleEn').value },
        summary: { tr: document.getElementById('sSumTr').value, en: document.getElementById('sSumEn').value },
        body: { tr: document.getElementById('sBodyTr').value, en: document.getElementById('sBodyEn').value },
      };
      try {
        if (state.editingService.id) {
          await api(`/api/admin/services/${encodeURIComponent(state.editingService.id)}`, { method: 'PUT', body: JSON.stringify(payload) });
        } else {
          await api('/api/admin/services', { method: 'POST', body: JSON.stringify(payload) });
        }
        await loadAllData();
        showToast('Hizmet kaydedildi.');
        state.editingService = null;
        renderApp();
      } catch (err) { showToast(err.message, 'err'); }
    });
  }

  // TEAM
  const newTeamBtn = document.getElementById('newTeamBtn');
  if (newTeamBtn) {
    newTeamBtn.addEventListener('click', () => {
      state.editingTeam = { published: true, role: {}, bio: {} };
      renderApp();
    });
  }
  root.querySelectorAll('[data-edit-team]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-edit-team');
      state.editingTeam = state.data.team.find((m) => m.id === id) || null;
      renderApp();
    });
  });
  root.querySelectorAll('[data-del-team]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!confirm('Bu danışmanı silmek istediğinize emin misiniz?')) return;
      try {
        await api(`/api/admin/team/${encodeURIComponent(btn.getAttribute('data-del-team'))}`, { method: 'DELETE' });
        await loadAllData();
        showToast('Danışman silindi.');
        renderApp();
      } catch (err) { showToast(err.message, 'err'); }
    });
  });
  ['cancelTeamEdit', 'cancelTeamEdit2'].forEach((id) => {
    const b = document.getElementById(id);
    if (b) b.addEventListener('click', () => { state.editingTeam = null; renderApp(); });
  });
  const teamForm = document.getElementById('teamForm');
  if (teamForm) {
    teamForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const payload = {
        name: document.getElementById('tName').value,
        order: Number(document.getElementById('tOrder').value) || 1,
        email: document.getElementById('tEmail').value,
        linkedin: document.getElementById('tLinkedin').value,
        photo: document.getElementById('tPhoto').value,
        published: document.getElementById('tPublished').checked,
        role: { tr: document.getElementById('tRoleTr').value, en: document.getElementById('tRoleEn').value },
        bio: { tr: document.getElementById('tBioTr').value, en: document.getElementById('tBioEn').value },
      };
      try {
        if (state.editingTeam.id) {
          await api(`/api/admin/team/${encodeURIComponent(state.editingTeam.id)}`, { method: 'PUT', body: JSON.stringify(payload) });
        } else {
          await api('/api/admin/team', { method: 'POST', body: JSON.stringify(payload) });
        }
        await loadAllData();
        showToast('Danışman profili kaydedildi.');
        state.editingTeam = null;
        renderApp();
      } catch (err) { showToast(err.message, 'err'); }
    });
  }

  // SETTINGS
  const settingsForm = document.getElementById('settingsForm');
  if (settingsForm) {
    settingsForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      try {
        await api('/api/admin/settings', {
          method: 'PUT',
          body: JSON.stringify({
            siteName: document.getElementById('setSiteName').value,
            website: document.getElementById('setWebsite').value,
            phone: document.getElementById('setPhone').value,
            email: document.getElementById('setEmail').value,
            slogan: { tr: document.getElementById('setSloganTr').value, en: document.getElementById('setSloganEn').value },
            address: { tr: document.getElementById('setAddrTr').value, en: document.getElementById('setAddrEn').value },
            workingHours: { tr: document.getElementById('setHoursTr').value, en: document.getElementById('setHoursEn').value },
            videoTitle: { tr: document.getElementById('setVidTr').value, en: document.getElementById('setVidEn').value },
            videoText: { tr: document.getElementById('setVidTextTr').value, en: document.getElementById('setVidTextEn').value },
            footerText: { tr: document.getElementById('setFooterTr').value, en: document.getElementById('setFooterEn').value },
          }),
        });
        await loadAllData();
        showToast('Genel ayarlar güncellendi.');
        renderApp();
      } catch (err) { showToast(err.message, 'err'); }
    });
  }

  // MESSAGES
  root.querySelectorAll('[data-read-msg]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try {
        await api(`/api/admin/messages/${encodeURIComponent(btn.getAttribute('data-read-msg'))}`, {
          method: 'PATCH',
          body: JSON.stringify({ status: 'read' }),
        });
        await loadAllData();
        showToast('Mesaj okundu olarak işaretlendi.');
        renderApp();
      } catch (err) { showToast(err.message, 'err'); }
    });
  });
  root.querySelectorAll('[data-del-msg]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!confirm('Bu mesajı silmek istediğinize emin misiniz?')) return;
      try {
        await api(`/api/admin/messages/${encodeURIComponent(btn.getAttribute('data-del-msg'))}`, { method: 'DELETE' });
        await loadAllData();
        showToast('Mesaj silindi.');
        renderApp();
      } catch (err) { showToast(err.message, 'err'); }
    });
  });
}

onAuthStateChanged(auth, async (user) => {
  state.user = user;
  if (!user) {
    state.data = null;
    renderLogin();
    return;
  }
  root.innerHTML = '<div class="login-shell"><p>Yönetim paneli yükleniyor...</p></div>';
  try {
    await loadAllData();
    renderApp();
  } catch (err) {
    await signOut(auth);
    renderLogin(err.message || 'Yetkisiz kullanıcı.');
  }
});
