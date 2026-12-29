# Aurenis Danışmanlık — Özel İçerik Yönetim Sistemi (CMS)

**Ders:** İçerik Yönetim Sistemleri (MBIL 215) — Final Projesi  
**Öğrenci:** Eren Morgil (`20251129053`)  
**Konu:** 2. Turquality Danışmanlığı · **Alt Seçenek (Son Hane 3):** Kozmetik ve Kişisel Bakım  
**Canlı Site:** https://aurenis-cms-126792652085.us-east1.run.app  

---

## Proje Özeti

Hazır bir CMS (WordPress, Joomla, Drupal vb.) kullanılmadan, sıfırdan geliştirilmiş çift dilli (**TR / EN**) içerik yönetim sistemi ve kurumsal web sitesidir. Tüm sayfa, makale, galeri, hizmet, danışman ve genel site ayarları şifreli yönetim paneli (`/admin`) üzerinden Türkçe ve İngilizce olarak ayrı ayrı yönetilebilir; otomatik çeviri eklentisi kullanılmamıştır.

## Özellikler

- **Özel Yönetim Paneli (`/admin`):** Firebase Authentication (e-posta + parola) korumalı, 7 sayfa, makale (kategori & etiketli), galeri (10 fotoğraf + 1 video + görsel yükleme), hizmetler, danışmanlar, genel ayarlar ve iletişim mesajları yönetimi.
- **7 Zorunlu Çift Dilli Sayfa (TR & EN):**
  - Anasayfa (`/`, `/en`)
  - Kurumsal (`/kurumsal`, `/en/about`) — fotoğraf, sıralı/sırasız listeler, hizmet paketleri ve destek kalemleri tabloları
  - Danışmanlık Hizmetlerimiz (`/hizmetler`, `/en/services`) — 6 hizmet
  - Danışmanlarımız (`/danismanlarimiz`, `/en/consultants`) — 3 uzman danışman
  - Galeri (`/galeri`, `/en/gallery`) — 10 fotoğraf, 1 tanıtım videosu, filtreleme ve lightbox
  - Makaleler (`/makaleler`, `/en/articles`) — kategori/etiket filtreli 3 çift dilli blog yazısı ve detay sayfaları
  - İletişim (`/iletisim`, `/en/contact`) — çalışan iletişim formu ve etkileşimli Google Haritası
- **Responsive Tasarım:** Masaüstü, tablet ve mobil uyumlu özel CSS tasarım sistemi ve açılır mobil menü.
- **Kurumsal Kimlik:** Sıfırdan tasarlanan SVG logo (`public/img/logo-mark.svg`, `public/img/logo-full.svg`) hem site başlığında hem favicon olarak kullanılmıştır.
- **Güvenlik:** Firestore `aurenis-db` kuralları istemci erişimine tamamen kapalıdır; tüm veri işlemleri `server.js` üzerinde Firebase Admin SDK, ID Token doğrulaması ve `sanitize-html` ile yürütülür.

## Yerel Çalıştırma

```bash
npm install
npm run build
npm start
```

> Not: `.env` dosyası yerel yapılandırma içindir ve depoya dahil edilmemiştir.
