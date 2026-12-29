'use strict';
/**
 * Başlangıç (seed) içerikleri.
 * Veritabanı boşsa sunucu ilk açılışta bu içerikleri Firestore'a yazar.
 * Sonrasında tüm içerikler yönetim panelinden düzenlenir; bu dosya yalnızca ilk kurulum içindir.
 */

const settings = {
  siteName: 'Aurenis Danışmanlık',
  slogan: {
    tr: 'Türk güzelliğini dünya markasına dönüştürüyoruz.',
    en: 'Turning Turkish beauty into global brands.',
  },
  phone: '+90 (212) 909 53 53',
  email: 'info@aurenisdanismanlik.com',
  website: 'www.aurenisdanismanlik.com',
  address: {
    tr: 'Levent Mah. Cömert Sok. No: 53, Kat: 12\n34330 Beşiktaş / İstanbul',
    en: 'Levent Mah. Cömert Sok. No: 53, Floor 12\n34330 Beşiktaş / Istanbul, Türkiye',
  },
  workingHours: {
    tr: 'Pazartesi – Cuma: 09:00 – 18:30\nCumartesi: Randevu ile',
    en: 'Monday – Friday: 09:00 – 18:30\nSaturday: By appointment',
  },
  mapQuery: 'Levent, Beşiktaş, İstanbul',
  videoUrl: '/video/aurenis-tanitim.mp4',
  videoPoster: '/img/video-kapak.jpg',
  videoTitle: {
    tr: 'Aurenis ile kozmetikte küresel markalaşma',
    en: 'Global branding in cosmetics with Aurenis',
  },
  videoText: {
    tr: 'Isparta\'nın gül bahçelerinden Avrupa\'nın en seçkin fuarlarına uzanan yolculukta markanızın yanında nasıl yer aldığımızı kısa tanıtım filmimizde izleyin.',
    en: 'Watch our short film to see how we stand by your brand on a journey that stretches from the rose gardens of Isparta to Europe\'s most prestigious trade fairs.',
  },
  stat1Value: '120+',
  stat1Label: { tr: 'Tamamlanan danışmanlık projesi', en: 'Consulting projects completed' },
  stat2Value: '38',
  stat2Label: { tr: 'Markalarımızın ulaştığı ülke', en: 'Countries reached by our clients' },
  stat3Value: '%50–70',
  stat3Label: { tr: 'Devlet destek oranı', en: 'Government co-funding rate' },
  stat4Value: '15 yıl',
  stat4Label: { tr: 'Kozmetik sektörü deneyimi', en: 'Years in the cosmetics industry' },
  linkedin: 'https://www.linkedin.com/',
  instagram: 'https://www.instagram.com/',
  footerText: {
    tr: 'Kozmetik ve kişisel bakım üreticilerine özel Turquality ve Marka Destek Programı danışmanlığı.',
    en: 'Turquality and Brand Support Programme consulting dedicated to cosmetics and personal care manufacturers.',
  },
  projectNote: {
    tr: 'Bu web sitesi, İçerik Yönetim Sistemleri (MBIL 215) dersi final projesi kapsamında Eren Morgil (20251129053) tarafından hazırlanmıştır. Firma ve kişiler kurgusaldır.',
    en: 'This website was prepared by Eren Morgil (20251129053) as the final project of the Content Management Systems (MBIL 215) course. The company and people are fictional.',
  },
};

const pages = {
  home: {
    order: 1,
    menuTitle: { tr: 'Anasayfa', en: 'Home' },
    title: {
      tr: 'Kozmetik markanızı Turquality ile dünya sahnesine taşıyın',
      en: 'Take your cosmetics brand to the world stage with Turquality',
    },
    subtitle: {
      tr: 'Kozmetik ve kişisel bakım üreticilerine özel Turquality ve Marka Destek Programı danışmanlığı. Başvurudan hedef pazar stratejisine, mevzuat uyumundan harcama yönetimine kadar her adımda yanınızdayız.',
      en: 'Turquality and Brand Support Programme consulting tailored to cosmetics and personal care manufacturers. From application to target-market strategy, from regulatory compliance to expenditure management, we are with you at every step.',
    },
    body: {
      tr: `<p><strong>Aurenis Danışmanlık</strong>, yalnızca kozmetik ve kişisel bakım sektörüne odaklanan bir markalaşma ve devlet destekleri danışmanlık firmasıdır. Cilt bakımından saç bakımına, parfümden doğal sabunlara kadar geniş bir yelpazede üretim yapan Türk firmalarının kendi markalarıyla uluslararası pazarlarda kalıcı bir yer edinmesini hedefliyoruz.</p>
<p>Ticaret Bakanlığı'nın <strong>Marka ve TURQUALITY® Destek Programları</strong> kapsamında şirketlerin başvuru sürecini planlıyor, kurumsal altyapılarını güçlendiriyor ve hedef pazarlara yönelik harcamalarını mevzuata uygun şekilde yönetiyoruz. Böylece markanız büyürken desteklerden en verimli biçimde yararlanmanızı sağlıyoruz.</p>`,
      en: `<p><strong>Aurenis Consulting</strong> is a branding and government incentives consultancy focused exclusively on the cosmetics and personal care sector. We help Turkish manufacturers — from skincare and haircare to fragrances and natural soaps — build a lasting presence in international markets under their own brands.</p>
<p>Within the Ministry of Trade's <strong>Brand and TURQUALITY® Support Programmes</strong>, we plan our clients' application process, strengthen their corporate infrastructure and manage their target-market expenditures in line with the regulations, so that your brand grows while making the most of every incentive available.</p>`,
    },
    image: '/img/hero-kozmetik.jpg',
    seoDescription: {
      tr: 'Kozmetik ve kişisel bakım sektörüne özel Turquality danışmanlığı. Marka Destek Programı başvurusu, hedef pazar stratejisi, ihracat ve mevzuat uyumu.',
      en: 'Turquality consulting for the cosmetics and personal care sector: Brand Support Programme applications, target-market strategy, export and regulatory compliance.',
    },
  },
  corporate: {
    order: 2,
    menuTitle: { tr: 'Kurumsal', en: 'About Us' },
    title: { tr: 'Kurumsal', en: 'About Us' },
    subtitle: {
      tr: 'Güzellik sektörünü bilen, devlet desteklerini yöneten ve markaları sınır ötesine taşıyan bir ekip.',
      en: 'A team that knows the beauty industry, manages government incentives and takes brands across borders.',
    },
    image: '/img/kurumsal-ofis.jpg',
    body: {
      tr: `<h2>Biz Kimiz?</h2>
<p>Aurenis Danışmanlık, 2011 yılında İstanbul'da kozmetik sektöründe yöneticilik yapmış profesyoneller tarafından kuruldu. Bugün markalaşma stratejistleri, ihracat uzmanları, kozmetik kimyagerleri ve mali müşavirlerden oluşan çok disiplinli ekibimizle yalnızca bir sektöre, <strong>kozmetik ve kişisel bakıma</strong> hizmet veriyoruz.</p>
<p>Sektör odaklı yapımız sayesinde CPNP bildiriminden ISO 22716 iyi üretim uygulamalarına, raf düzeninden distribütör sözleşmelerine kadar sektörün dilini konuşuyor; Turquality sürecini bu bilgiyle birleştirerek müşterilerimize ölçülebilir büyüme sağlıyoruz.</p>
<h2>Misyonumuz</h2>
<p>Türk kozmetik üreticilerinin fason üretimden kendi markalı ihracata geçişini hızlandırmak ve devlet desteklerini sürdürülebilir bir markalaşma yatırımına dönüştürmek.</p>
<h2>Vizyonumuz</h2>
<p>2030 yılına kadar en az 50 Türk kozmetik markasının küresel raflarda tanınan bir isim olmasına katkı sağlayan, sektörün referans danışmanlık firması olmak.</p>
<h2>Çalışma Yöntemimiz</h2>
<ol>
<li><strong>Ön değerlendirme:</strong> Şirketinizin ihracat performansını, marka tescillerini ve kurumsal yapısını program kriterlerine göre analiz ederiz.</li>
<li><strong>Yol haritası:</strong> Marka Destek Programı veya TURQUALITY® için en uygun başvuru zamanlamasını ve hedef pazarları belirleriz.</li>
<li><strong>Başvuru dosyası:</strong> Ön inceleme ve yerinde inceleme süreçleri için gerekli tüm belge ve sunumları hazırlarız.</li>
<li><strong>Uygulama:</strong> Hedef pazarlardaki tanıtım, fuar, mağaza ve dijital pazarlama faaliyetlerinizi planlar ve koordine ederiz.</li>
<li><strong>Harcama yönetimi:</strong> Destek kapsamındaki ödemelerin belgelendirilmesini ve geri ödeme başvurularını takip ederiz.</li>
</ol>
<h2>Uzmanlık Alanlarımız</h2>
<ul>
<li>Cilt bakımı ve dermokozmetik ürünler</li>
<li>Saç bakımı ve profesyonel kuaför ürünleri</li>
<li>Parfüm ve kolonya</li>
<li>Doğal, organik ve vegan kozmetik</li>
<li>Kişisel hijyen ve bebek bakım ürünleri</li>
<li>Helal sertifikalı kozmetik ürünler</li>
</ul>
<h2>Hizmet Paketlerimiz</h2>
<table>
<thead><tr><th>Paket</th><th>Kimler İçin?</th><th>Kapsam</th><th>Süre</th></tr></thead>
<tbody>
<tr><td><strong>Başlangıç</strong></td><td>İlk kez markalı ihracat yapan KOBİ'ler</td><td>Ön değerlendirme, Marka Destek Programı başvurusu, 1 hedef pazar analizi</td><td>6 ay</td></tr>
<tr><td><strong>Büyüme</strong></td><td>Marka Destek Programı kapsamındaki şirketler</td><td>Harcama yönetimi, fuar ve tanıtım planı, 3 hedef pazar stratejisi, mevzuat uyumu</td><td>12 ay</td></tr>
<tr><td><strong>Global</strong></td><td>TURQUALITY® hedefleyen veya kapsamdaki markalar</td><td>Kurumsal gelişim projesi, yurt dışı birim ve mağaza yatırımları, dijital pazarlama, raporlama</td><td>24 ay</td></tr>
</tbody>
</table>
<h2>Destek Kapsamındaki Başlıca Harcama Kalemleri</h2>
<table>
<thead><tr><th>Destek Kalemi</th><th>Örnek Harcamalar</th><th>Aurenis'in Katkısı</th></tr></thead>
<tbody>
<tr><td>Tanıtım ve reklam</td><td>Yurt dışı dijital reklam, influencer iş birlikleri, katalog</td><td>Pazar bazlı medya planı ve belge takibi</td></tr>
<tr><td>Fuar katılımı</td><td>Cosmoprof, In-Cosmetics, Beautyworld stand giderleri</td><td>Fuar seçimi, stand konsepti, ziyaretçi takibi</td></tr>
<tr><td>Yurt dışı birim ve mağaza</td><td>Ofis, depo, showroom ve mağaza kirası</td><td>Lokasyon analizi ve destek uygunluk kontrolü</td></tr>
<tr><td>Tescil ve sertifikasyon</td><td>Marka tescili, CPNP, FDA, Helal ve vegan sertifikaları</td><td>Mevzuat yol haritası ve başvuru yönetimi</td></tr>
<tr><td>Danışmanlık ve pazar araştırması</td><td>Strateji, tasarım, pazar araştırması hizmetleri</td><td>Proje tasarımı ve hizmet sağlayıcı koordinasyonu</td></tr>
</tbody>
</table>
<p><em>Not: Destek oranları, süreleri ve üst limitler ilgili Karar ve Genelge hükümlerine göre her yıl güncellenmektedir. Güncel koşullar için ön görüşme talep edebilirsiniz.</em></p>`,
      en: `<h2>Who We Are</h2>
<p>Aurenis Consulting was founded in Istanbul in 2011 by professionals who had held management positions in the cosmetics industry. Today, with a multidisciplinary team of branding strategists, export specialists, cosmetic chemists and financial advisors, we serve just one sector: <strong>cosmetics and personal care</strong>.</p>
<p>Thanks to this sector focus we speak the industry's language — from CPNP notifications to ISO 22716 good manufacturing practices, from shelf planning to distributor agreements — and combine that knowledge with the Turquality process to deliver measurable growth for our clients.</p>
<h2>Our Mission</h2>
<p>To accelerate Turkish cosmetics manufacturers' transition from private-label production to branded exports, and to turn government incentives into a sustainable branding investment.</p>
<h2>Our Vision</h2>
<p>To be the sector's reference consultancy, helping at least 50 Turkish cosmetics brands become recognised names on global shelves by 2030.</p>
<h2>How We Work</h2>
<ol>
<li><strong>Preliminary assessment:</strong> We analyse your export performance, trademark registrations and corporate structure against the programme criteria.</li>
<li><strong>Roadmap:</strong> We determine the best application timing and target markets for the Brand Support Programme or TURQUALITY®.</li>
<li><strong>Application file:</strong> We prepare all documents and presentations required for the preliminary and on-site reviews.</li>
<li><strong>Implementation:</strong> We plan and coordinate your promotion, trade fair, store and digital marketing activities in target markets.</li>
<li><strong>Expenditure management:</strong> We follow up the documentation of eligible payments and your reimbursement claims.</li>
</ol>
<h2>Areas of Expertise</h2>
<ul>
<li>Skincare and dermocosmetics</li>
<li>Haircare and professional salon products</li>
<li>Fragrances and cologne</li>
<li>Natural, organic and vegan cosmetics</li>
<li>Personal hygiene and baby care products</li>
<li>Halal-certified cosmetics</li>
</ul>
<h2>Our Service Packages</h2>
<table>
<thead><tr><th>Package</th><th>Who Is It For?</th><th>Scope</th><th>Duration</th></tr></thead>
<tbody>
<tr><td><strong>Starter</strong></td><td>SMEs exporting under their own brand for the first time</td><td>Preliminary assessment, Brand Support Programme application, 1 target-market analysis</td><td>6 months</td></tr>
<tr><td><strong>Growth</strong></td><td>Companies already in the Brand Support Programme</td><td>Expenditure management, trade fair and promotion plan, strategy for 3 target markets, regulatory compliance</td><td>12 months</td></tr>
<tr><td><strong>Global</strong></td><td>Brands aiming for or already in TURQUALITY®</td><td>Corporate development project, overseas unit and store investments, digital marketing, reporting</td><td>24 months</td></tr>
</tbody>
</table>
<h2>Main Eligible Expenditure Items</h2>
<table>
<thead><tr><th>Support Item</th><th>Example Expenditures</th><th>Aurenis' Contribution</th></tr></thead>
<tbody>
<tr><td>Promotion and advertising</td><td>Overseas digital ads, influencer partnerships, catalogues</td><td>Market-based media plan and document tracking</td></tr>
<tr><td>Trade fair participation</td><td>Cosmoprof, In-Cosmetics, Beautyworld stand costs</td><td>Fair selection, stand concept, visitor follow-up</td></tr>
<tr><td>Overseas units and stores</td><td>Office, warehouse, showroom and store rent</td><td>Location analysis and eligibility checks</td></tr>
<tr><td>Registration and certification</td><td>Trademark registration, CPNP, FDA, Halal and vegan certificates</td><td>Regulatory roadmap and application management</td></tr>
<tr><td>Consulting and market research</td><td>Strategy, design and market research services</td><td>Project design and service-provider coordination</td></tr>
</tbody>
</table>
<p><em>Note: Support rates, durations and caps are updated every year according to the relevant Decree and Circular. Request a preliminary meeting for current conditions.</em></p>`,
    },
    seoDescription: {
      tr: 'Aurenis Danışmanlık hakkında: kozmetik sektörüne odaklı ekibimiz, çalışma yöntemimiz, hizmet paketlerimiz ve Turquality destek kalemleri.',
      en: 'About Aurenis Consulting: our cosmetics-focused team, how we work, our service packages and Turquality eligible expenditure items.',
    },
  },
  services: {
    order: 3,
    menuTitle: { tr: 'Hizmetler', en: 'Services' },
    title: { tr: 'Danışmanlık Hizmetlerimiz', en: 'Our Consulting Services' },
    subtitle: {
      tr: 'Kozmetik markanızın uluslararası yolculuğunun her aşaması için uçtan uca danışmanlık.',
      en: 'End-to-end consulting for every stage of your cosmetics brand\'s international journey.',
    },
    image: '/img/marka-stratejisi.jpg',
    body: {
      tr: '<p>Her kozmetik markasının hikâyesi, üretim gücü ve hedef pazarı farklıdır. Hizmetlerimizi modüler olarak sunuyor; ihtiyacınıza göre tek bir hizmetle başlayabilir ya da tüm süreci birlikte yönetebiliriz.</p>',
      en: '<p>Every cosmetics brand has a different story, production capacity and target market. Our services are modular: you can start with a single service or let us manage the entire process together with you.</p>',
    },
    seoDescription: {
      tr: 'Turquality başvurusu, marka stratejisi, hedef pazar analizi, kozmetik mevzuatı, dijital ihracat ve sürdürülebilirlik danışmanlığı.',
      en: 'Turquality applications, brand strategy, target-market analysis, cosmetics regulation, digital export and sustainability consulting.',
    },
  },
  team: {
    order: 4,
    menuTitle: { tr: 'Danışmanlarımız', en: 'Consultants' },
    title: { tr: 'Danışmanlarımız', en: 'Our Consultants' },
    subtitle: {
      tr: 'Kozmetik sektöründen gelen, devlet destekleri ve ihracat konusunda uzman danışman kadromuz.',
      en: 'Our consultants come from the cosmetics industry and specialise in government incentives and exports.',
    },
    image: '/img/turquality-seminer.jpg',
    body: {
      tr: '<p>Ekibimizdeki her danışman, kozmetik üretimi, pazarlaması veya mevzuatı alanında en az on yıllık saha deneyimine sahiptir. Her projede size özel bir proje lideri ve uzman ekip atanır.</p>',
      en: '<p>Every consultant on our team has at least ten years of hands-on experience in cosmetics manufacturing, marketing or regulation. Each project is assigned a dedicated project lead and specialist team.</p>',
    },
    seoDescription: {
      tr: 'Aurenis Danışmanlık danışman kadrosu: Turquality, ihracat, kozmetik mevzuatı ve marka stratejisi uzmanları.',
      en: 'Aurenis Consulting team: experts in Turquality, exports, cosmetics regulation and brand strategy.',
    },
  },
  gallery: {
    order: 5,
    menuTitle: { tr: 'Galeri', en: 'Gallery' },
    title: { tr: 'Galeri', en: 'Gallery' },
    subtitle: {
      tr: 'Fuarlardan laboratuvarlara, gül bahçelerinden eğitim salonlarına: sahadaki çalışmalarımızdan kareler.',
      en: 'From trade fairs to laboratories, rose gardens to training rooms: snapshots of our work in the field.',
    },
    image: '/img/uluslararasi-fuar.jpg',
    body: { tr: '', en: '' },
    seoDescription: {
      tr: 'Aurenis Danışmanlık galerisi: uluslararası kozmetik fuarları, üretim tesisi ziyaretleri, eğitimler ve tanıtım filmi.',
      en: 'Aurenis Consulting gallery: international cosmetics fairs, factory visits, trainings and our promotional film.',
    },
  },
  articles: {
    order: 6,
    menuTitle: { tr: 'Makaleler', en: 'Articles' },
    title: { tr: 'Makaleler', en: 'Articles' },
    subtitle: {
      tr: 'Turquality, kozmetik ihracatı ve markalaşma üzerine rehber yazılar ve sektör analizleri.',
      en: 'Guides and industry insights on Turquality, cosmetics exports and branding.',
    },
    image: '/img/dogal-urunler.jpg',
    body: { tr: '', en: '' },
    seoDescription: {
      tr: 'Kozmetik sektörü için Turquality rehberleri, AB kozmetik mevzuatı ve markalaşma üzerine makaleler.',
      en: 'Articles on Turquality guides for the cosmetics sector, EU cosmetics regulation and branding.',
    },
  },
  contact: {
    order: 7,
    menuTitle: { tr: 'İletişim', en: 'Contact' },
    title: { tr: 'İletişim', en: 'Contact' },
    subtitle: {
      tr: 'Markanızın Turquality yolculuğunu konuşmak için ücretsiz ön görüşme talep edin.',
      en: 'Request a free preliminary meeting to discuss your brand\'s Turquality journey.',
    },
    image: '/img/kurumsal-ofis.jpg',
    body: {
      tr: '<p>Formu doldurduğunuzda uzman danışmanlarımız en geç bir iş günü içinde sizinle iletişime geçer. Dilerseniz ofisimizi ziyaret ederek ekibimizle yüz yüze de görüşebilirsiniz.</p>',
      en: '<p>Once you submit the form, one of our consultants will get back to you within one business day. You are also welcome to visit our office and meet the team in person.</p>',
    },
    seoDescription: {
      tr: 'Aurenis Danışmanlık iletişim bilgileri, adres, telefon ve iletişim formu.',
      en: 'Aurenis Consulting contact details, address, phone and contact form.',
    },
  },
};

const services = [
  {
    id: 'turquality-basvuru',
    order: 1,
    published: true,
    image: '/img/turquality-seminer.jpg',
    title: { tr: 'Turquality ve Marka Destek Programı Başvurusu', en: 'Turquality and Brand Support Programme Applications' },
    summary: {
      tr: 'Program kriterlerine uygunluk analizinden ön inceleme ve yerinde inceleme sunumlarına kadar başvuru sürecinizi uçtan uca yönetiyoruz.',
      en: 'We manage your application end to end, from eligibility analysis to preliminary and on-site review presentations.',
    },
    body: {
      tr: `<p>Marka Destek Programı ve TURQUALITY®, Ticaret Bakanlığı'nın kendi markasıyla ihracat yapan şirketlere sunduğu en kapsamlı destek mekanizmalarıdır. Başvuru sürecinde şirketin ihracat performansı, marka tescilleri, kurumsal yapısı ve büyüme stratejisi birlikte değerlendirilir.</p>
<p>Kozmetik sektörüne özgü dinamikleri bilen ekibimiz, şirketinizin güçlü yönlerini öne çıkaran bir başvuru dosyası hazırlar, inceleme kuruluşu ile yapılacak görüşmelere sizi hazırlar ve süreci takvime bağlı olarak yönetir.</p>
<ul><li>Program uygunluk ön analizi</li><li>Başvuru dosyası ve sunumlarının hazırlanması</li><li>Yerinde inceleme hazırlığı ve eşlik</li></ul>`,
      en: `<p>The Brand Support Programme and TURQUALITY® are the most comprehensive incentive mechanisms offered by the Ministry of Trade to companies exporting under their own brand. The application evaluates the company's export performance, trademark registrations, corporate structure and growth strategy together.</p>
<p>Our team, familiar with the dynamics of the cosmetics sector, prepares an application file that highlights your company's strengths, prepares you for meetings with the review body and manages the process on a clear timeline.</p>
<ul><li>Programme eligibility pre-analysis</li><li>Preparation of the application file and presentations</li><li>On-site review preparation and support</li></ul>`,
    },
  },
  {
    id: 'marka-stratejisi',
    order: 2,
    published: true,
    image: '/img/marka-stratejisi.jpg',
    title: { tr: 'Marka Stratejisi ve Konumlandırma', en: 'Brand Strategy and Positioning' },
    summary: {
      tr: 'Kozmetik markanız için hedef tüketiciye uygun konumlandırma, ambalaj dili ve marka mimarisi oluşturuyoruz.',
      en: 'We build positioning, packaging language and brand architecture that fit your target consumers.',
    },
    body: {
      tr: `<p>Uluslararası raflarda başarı, yalnızca iyi bir formülle değil; doğru hikâye, doğru fiyat ve doğru görsel kimlikle gelir. Marka denetimi ile başlayan çalışmamızda rakip analizi, tüketici içgörüsü ve kategori trendlerini bir araya getiriyoruz.</p>
<p>Ortaya çıkan marka platformu; ürün gamı, ambalaj tasarımı, iletişim dili ve fiyat stratejisi için yol gösterici olur. Bu çalışmalar, destek programları kapsamında danışmanlık harcaması olarak da değerlendirilebilir.</p>
<ul><li>Marka denetimi ve rakip analizi</li><li>Konumlandırma ve marka hikâyesi</li><li>Ambalaj ve görsel kimlik yönlendirmesi</li></ul>`,
      en: `<p>Success on international shelves comes not only from a good formula but from the right story, the right price and the right visual identity. Starting with a brand audit, we combine competitor analysis, consumer insight and category trends.</p>
<p>The resulting brand platform guides your product range, packaging design, communication tone and pricing strategy. This work may also qualify as a consulting expenditure under the support programmes.</p>
<ul><li>Brand audit and competitor analysis</li><li>Positioning and brand story</li><li>Packaging and visual identity direction</li></ul>`,
    },
  },
  {
    id: 'hedef-pazar',
    order: 3,
    published: true,
    image: '/img/uluslararasi-fuar.jpg',
    title: { tr: 'Hedef Pazar Analizi ve İhracat Stratejisi', en: 'Target-Market Analysis and Export Strategy' },
    summary: {
      tr: 'Avrupa, Körfez, Orta Asya ve Afrika pazarlarında kozmetik talebini analiz ederek öncelikli pazarlarınızı belirliyoruz.',
      en: 'We analyse cosmetics demand in Europe, the Gulf, Central Asia and Africa to define your priority markets.',
    },
    body: {
      tr: `<p>Turquality kapsamında destek süresi her hedef pazar için ayrı işlediğinden, pazarların açılış sırası stratejik bir karardır. Ticari veriler, dağıtım kanalları, düzenleyici engeller ve tüketici eğilimleri üzerinden her pazar için puanlama yapıyoruz.</p>
<p>Belirlenen pazarlarda distribütör ve zincir mağaza eşleştirmeleri, fuar katılımları ve B2B görüşme programlarıyla markanızın raflara ulaşmasını hızlandırıyoruz.</p>
<ul><li>Pazar puanlama modeli ve önceliklendirme</li><li>Distribütör ve perakende kanal eşleştirmesi</li><li>Fuar ve B2B görüşme programları</li></ul>`,
      en: `<p>Because the Turquality support period runs separately for each target market, the order in which markets are opened is a strategic decision. We score every market on trade data, distribution channels, regulatory barriers and consumer trends.</p>
<p>In the selected markets we accelerate your route to the shelf with distributor and retail-chain matchmaking, trade fair participation and B2B meeting programmes.</p>
<ul><li>Market scoring model and prioritisation</li><li>Distributor and retail channel matchmaking</li><li>Trade fair and B2B meeting programmes</li></ul>`,
    },
  },
  {
    id: 'mevzuat-uyum',
    order: 4,
    published: true,
    image: '/img/arge-laboratuvar.jpg',
    title: { tr: 'Kozmetik Mevzuatı ve Sertifikasyon', en: 'Cosmetics Regulation and Certification' },
    summary: {
      tr: 'AB CPNP bildirimi, ürün bilgi dosyası (PIF), FDA MoCRA, Helal ve vegan sertifikasyonlarında yol gösteriyoruz.',
      en: 'We guide you through EU CPNP notification, the Product Information File (PIF), FDA MoCRA, Halal and vegan certification.',
    },
    body: {
      tr: `<p>Kozmetik ürünlerin ihracatında en sık karşılaşılan engel, ülkeden ülkeye değişen mevzuat gereklilikleridir. Uzman kimyager ve mevzuat danışmanlarımız, ürünlerinizin hedef pazarlarda yasal olarak satışa sunulabilmesi için gerekli dosyaları hazırlar.</p>
<p>İyi Üretim Uygulamaları (ISO 22716) denetimlerine hazırlık, etiket ve iddia kontrolleri ile sertifikasyon süreçlerini de tek elden yönetiyoruz.</p>
<ul><li>CPNP bildirimi ve AB Sorumlu Kişi koordinasyonu</li><li>Ürün bilgi dosyası ve güvenlik değerlendirmesi</li><li>Etiket, iddia ve sertifikasyon kontrolleri</li></ul>`,
      en: `<p>The most common barrier in cosmetics exports is regulation that changes from country to country. Our expert chemists and regulatory consultants prepare the files your products need to be legally placed on the market in your target countries.</p>
<p>We also handle preparation for Good Manufacturing Practice (ISO 22716) audits, label and claim checks and certification processes from a single point.</p>
<ul><li>CPNP notification and EU Responsible Person coordination</li><li>Product Information File and safety assessment</li><li>Label, claim and certification checks</li></ul>`,
    },
  },
  {
    id: 'dijital-ihracat',
    order: 5,
    published: true,
    image: '/img/dijital-pazarlama.jpg',
    title: { tr: 'Dijital Pazarlama ve E-İhracat', en: 'Digital Marketing and E-Export' },
    summary: {
      tr: 'Uluslararası pazaryerleri, sosyal medya ve influencer iş birlikleriyle markanızı dijitalde büyütüyoruz.',
      en: 'We grow your brand online through international marketplaces, social media and influencer partnerships.',
    },
    body: {
      tr: `<p>Güzellik tüketicisinin satın alma kararı artık büyük oranda sosyal medyada şekilleniyor. Hedef pazar diline ve kültürüne uygun içerik stratejisi, performans reklamları ve influencer iş birlikleriyle markanızın görünürlüğünü artırıyoruz.</p>
<p>Amazon, Noon, Trendyol Global gibi pazaryerlerinde mağaza kurulumu ve optimizasyonu ile e-ihracat kanalınızı açıyor, tüm harcamaları destek mevzuatına uygun biçimde belgeliyoruz.</p>
<ul><li>Pazar bazlı içerik ve sosyal medya stratejisi</li><li>Influencer ve performans pazarlaması</li><li>Pazaryeri mağaza kurulumu ve yönetimi</li></ul>`,
      en: `<p>Beauty consumers' purchasing decisions are now largely shaped on social media. We increase your brand's visibility with content strategies tailored to each market's language and culture, performance advertising and influencer partnerships.</p>
<p>We open your e-export channel by setting up and optimising stores on marketplaces such as Amazon, Noon and Trendyol Global, documenting every expenditure in line with the incentive regulations.</p>
<ul><li>Market-specific content and social media strategy</li><li>Influencer and performance marketing</li><li>Marketplace store setup and management</li></ul>`,
    },
  },
  {
    id: 'surdurulebilirlik',
    order: 6,
    published: true,
    image: '/img/uretim-tesisi.jpg',
    title: { tr: 'Sürdürülebilirlik ve Kurumsal Gelişim', en: 'Sustainability and Corporate Development' },
    summary: {
      tr: 'Yeşil dönüşüm, karbon ayak izi ve kurumsal altyapı projeleriyle markanızı geleceğe hazırlıyoruz.',
      en: 'We prepare your brand for the future with green transformation, carbon footprint and corporate infrastructure projects.',
    },
    body: {
      tr: `<p>Avrupa Yeşil Mutabakatı ve bilinçli tüketici talepleri, kozmetik markalarından şeffaf ve sürdürülebilir bir üretim bekliyor. Ambalaj azaltımı, geri dönüştürülebilir malzeme seçimi ve karbon ayak izi hesaplamasıyla markanızı bu beklentilere hazırlıyoruz.</p>
<p>Turquality kapsamındaki kurumsal gelişim projeleriyle insan kaynakları, dijitalleşme ve bilgi teknolojileri altyapınızı da uluslararası bir markanın ihtiyaçlarına göre yeniden yapılandırıyoruz.</p>
<ul><li>Karbon ayak izi ve sürdürülebilirlik raporlaması</li><li>Sürdürülebilir ambalaj dönüşümü</li><li>Kurumsal gelişim ve dijitalleşme projeleri</li></ul>`,
      en: `<p>The European Green Deal and conscious consumers expect cosmetics brands to produce transparently and sustainably. With packaging reduction, recyclable material choices and carbon footprint calculation, we prepare your brand for these expectations.</p>
<p>Through corporate development projects within Turquality, we also restructure your human resources, digitalisation and IT infrastructure to meet the needs of an international brand.</p>
<ul><li>Carbon footprint and sustainability reporting</li><li>Sustainable packaging transformation</li><li>Corporate development and digitalisation projects</li></ul>`,
    },
  },
];

const team = [
  {
    id: 'selin-akyurek',
    order: 1,
    published: true,
    name: 'Dr. Selin Akyürek',
    photo: '/img/ekip-selin-akyurek.jpg',
    role: { tr: 'Kurucu Ortak · Kıdemli Turquality Danışmanı', en: 'Founding Partner · Senior Turquality Consultant' },
    bio: {
      tr: 'Uluslararası bir kozmetik grubunda 12 yıl pazarlama direktörlüğü yaptı. İşletme doktorasını markalaşma ve devlet destekleri üzerine tamamladı. Bugüne kadar 40\'tan fazla markanın Turquality sürecini yönetti.',
      en: 'Spent 12 years as marketing director at an international cosmetics group. Holds a doctorate in business administration focused on branding and government incentives. Has led the Turquality process for more than 40 brands.',
    },
    email: 'selin.akyurek@aurenisdanismanlik.com',
    linkedin: 'https://www.linkedin.com/',
  },
  {
    id: 'murat-erdem',
    order: 2,
    published: true,
    name: 'Murat Erdem',
    photo: '/img/ekip-murat-erdem.jpg',
    role: { tr: 'İhracat ve Uluslararası Pazarlar Direktörü', en: 'Director of Exports and International Markets' },
    bio: {
      tr: 'Körfez ülkeleri, Orta Asya ve Doğu Avrupa\'da 20 yılı aşkın kozmetik ihracatı deneyimine sahip. Distribütör ağı kurulumu, fuar stratejisi ve yurt dışı mağaza yatırımları konusunda uzman.',
      en: 'Has over 20 years of cosmetics export experience across the Gulf, Central Asia and Eastern Europe. Specialises in building distributor networks, trade fair strategy and overseas store investments.',
    },
    email: 'murat.erdem@aurenisdanismanlik.com',
    linkedin: 'https://www.linkedin.com/',
  },
  {
    id: 'ecem-yildiz',
    order: 3,
    published: true,
    name: 'Ecem Yıldız',
    photo: '/img/ekip-ecem-yildiz.jpg',
    role: { tr: 'Kozmetik Mevzuat ve Ar-Ge Uzmanı', en: 'Cosmetics Regulatory and R&D Specialist' },
    bio: {
      tr: 'Kimya mühendisi. Kozmetik ürün güvenlik değerlendirmesi, AB CPNP bildirimleri ve ISO 22716 iyi üretim uygulamaları konularında 10 yıllık deneyime sahip. Helal ve vegan sertifikasyon süreçlerini yönetiyor.',
      en: 'Chemical engineer with 10 years of experience in cosmetic product safety assessment, EU CPNP notifications and ISO 22716 good manufacturing practices. Manages Halal and vegan certification processes.',
    },
    email: 'ecem.yildiz@aurenisdanismanlik.com',
    linkedin: 'https://www.linkedin.com/',
  },
];

const gallery = [
  {
    id: 'g01', order: 1, published: true, type: 'image', src: '/img/uluslararasi-fuar.jpg',
    title: { tr: 'Uluslararası kozmetik fuarı', en: 'International cosmetics fair' },
    description: { tr: 'Müşterimizin Avrupa\'nın önde gelen güzellik fuarındaki standı; 3 gün içinde 140\'tan fazla distribütörle görüşme gerçekleştirildi.', en: 'Our client\'s stand at one of Europe\'s leading beauty fairs, where more than 140 distributor meetings were held in three days.' },
  },
  {
    id: 'g02', order: 2, published: true, type: 'image', src: '/img/turquality-seminer.jpg',
    title: { tr: 'Turquality bilgilendirme semineri', en: 'Turquality information seminar' },
    description: { tr: 'İstanbul\'da kozmetik üreticilerine yönelik düzenlediğimiz "Markalaşmada Devlet Destekleri" semineri.', en: 'Our "Government Incentives in Branding" seminar for cosmetics manufacturers in Istanbul.' },
  },
  {
    id: 'g03', order: 3, published: true, type: 'image', src: '/img/arge-laboratuvar.jpg',
    title: { tr: 'Ar-Ge laboratuvarı ziyareti', en: 'R&D laboratory visit' },
    description: { tr: 'Doğal içerikli yeni cilt bakım serisinin formülasyon aşamasında mevzuat uygunluk incelemesi.', en: 'Regulatory compliance review during the formulation of a new natural skincare line.' },
  },
  {
    id: 'g04', order: 4, published: true, type: 'image', src: '/img/uretim-tesisi.jpg',
    title: { tr: 'Üretim tesisi denetimi', en: 'Manufacturing facility audit' },
    description: { tr: 'ISO 22716 iyi üretim uygulamaları denetimine hazırlık kapsamında dolum hattı incelemesi.', en: 'Filling line inspection as part of preparation for an ISO 22716 GMP audit.' },
  },
  {
    id: 'g05', order: 5, published: true, type: 'image', src: '/img/marka-stratejisi.jpg',
    title: { tr: 'Marka kimliği atölyesi', en: 'Brand identity workshop' },
    description: { tr: 'Ambalaj, renk paleti ve tipografi seçimlerinin hedef pazara göre belirlendiği marka atölyesi.', en: 'A brand workshop where packaging, colour palette and typography were defined for the target market.' },
  },
  {
    id: 'g06', order: 6, published: true, type: 'image', src: '/img/dijital-pazarlama.jpg',
    title: { tr: 'Dijital içerik prodüksiyonu', en: 'Digital content production' },
    description: { tr: 'Körfez pazarına yönelik sosyal medya kampanyası için ürün fotoğraf ve video çekimi.', en: 'Product photo and video shoot for a social media campaign targeting the Gulf market.' },
  },
  {
    id: 'g07', order: 7, published: true, type: 'image', src: '/img/isparta-gul-hasadi.jpg',
    title: { tr: 'Isparta gül hasadı', en: 'Rose harvest in Isparta' },
    description: { tr: 'Gül yağı tedarik zincirini yerinde incelediğimiz saha ziyareti; marka hikâyesinin çıkış noktası.', en: 'A field visit to examine the rose oil supply chain on site — the starting point of a brand story.' },
  },
  {
    id: 'g08', order: 8, published: true, type: 'image', src: '/img/dogal-urunler.jpg',
    title: { tr: 'Doğal kişisel bakım koleksiyonu', en: 'Natural personal care collection' },
    description: { tr: 'Zeytinyağlı sabun, gül suyu ve argan yağından oluşan ihracat koleksiyonu için katalog çekimi.', en: 'Catalogue shoot for an export collection of olive oil soap, rose water and argan oil.' },
  },
  {
    id: 'g09', order: 9, published: true, type: 'image', src: '/img/kurumsal-ofis.jpg',
    title: { tr: 'Strateji toplantısı', en: 'Strategy meeting' },
    description: { tr: 'Ofisimizde müşterimizle hedef pazar önceliklendirmesi ve ambalaj prototiplerinin değerlendirilmesi.', en: 'Prioritising target markets and reviewing packaging prototypes with a client at our office.' },
  },
  {
    id: 'g10', order: 10, published: true, type: 'image', src: '/img/hero-kozmetik.jpg',
    title: { tr: 'Kampanya görseli', en: 'Campaign visual' },
    description: { tr: 'Boğaz manzaralı stüdyomuzda hazırlanan premium cilt bakım serisi kampanya çekimi.', en: 'Campaign shoot for a premium skincare line in our studio overlooking the Bosphorus.' },
  },
  {
    id: 'g11', order: 11, published: true, type: 'video', src: '/video/aurenis-tanitim.mp4', poster: '/img/video-kapak.jpg',
    title: { tr: 'Aurenis tanıtım filmi', en: 'Aurenis promotional film' },
    description: { tr: 'Kozmetik markalarının ihracat yolculuğunda Aurenis\'in rolünü anlatan kısa tanıtım filmimiz.', en: 'Our short film about Aurenis\' role in cosmetics brands\' export journeys.' },
  },
];

const articles = [
  {
    id: 'turquality-basvuru-rehberi',
    published: true,
    date: '2026-12-20',
    author: 'Dr. Selin Akyürek',
    image: '/img/turquality-seminer.jpg',
    slug: { tr: 'kozmetik-markalari-icin-turquality-basvuru-rehberi', en: 'turquality-application-guide-for-cosmetics-brands' },
    title: { tr: 'Kozmetik Markaları İçin Turquality Başvuru Rehberi', en: 'A Turquality Application Guide for Cosmetics Brands' },
    category: { tr: 'Turquality ve Devlet Destekleri', en: 'Turquality and Government Incentives' },
    tags: { tr: ['turquality', 'marka destek programı', 'devlet desteği', 'ihracat'], en: ['turquality', 'brand support programme', 'government incentives', 'export'] },
    excerpt: {
      tr: 'Marka Destek Programı ile TURQUALITY® arasındaki farklar, başvuru öncesi hazırlık adımları ve kozmetik firmalarının en sık yaptığı hatalar.',
      en: 'The differences between the Brand Support Programme and TURQUALITY®, preparation steps before applying, and the most common mistakes cosmetics companies make.',
    },
    body: {
      tr: `<p>Türk kozmetik sektörü son yıllarda yüzden fazla ülkeye ihracat yapan, hızla büyüyen bir sanayi haline geldi. Ancak ihracatın önemli bir bölümü hâlâ fason üretim veya markasız ürünler üzerinden gerçekleşiyor. Ticaret Bakanlığı'nın <strong>Marka ve TURQUALITY® Destek Programları</strong>, tam da bu noktada kendi markasıyla büyümek isteyen üreticiler için güçlü bir kaldıraç sunuyor.</p>
<h2>Marka Destek Programı mı, TURQUALITY® mı?</h2>
<p>Her iki program da aynı Karar ve Genelge hükümlerine dayanır; başvuru şartları ve ön inceleme süreci benzerdir. Temel fark kapsam ve süredir: Marka Destek Programı'nda destek süresi toplam 4 yıl, TURQUALITY®'de ise onaylanan her hedef pazar için 5 yıldır. Yıllık destek üst limiti de TURQUALITY®'de yaklaşık iki katına çıkar. Temel destek oranı her iki programda %50'dir; hedef ülkelerde yapılan harcamalarda bu oran artırılabilir.</p>
<h2>Başvuru öncesi hazırlık adımları</h2>
<ol>
<li><strong>Marka tescillerinizi kontrol edin:</strong> Markanızın Türkiye'de ve hedef pazarlarda tescilli olması gerekir.</li>
<li><strong>İhracat verilerinizi düzenleyin:</strong> Son yıllara ait markalı ihracat tutarlarınızı ülke bazında raporlayın.</li>
<li><strong>Kurumsal yapınızı gözden geçirin:</strong> Pazarlama, Ar-Ge ve dış ticaret fonksiyonlarınızın organizasyon şemasında net olarak yer alması önemlidir.</li>
<li><strong>Hedef pazar stratejinizi yazılı hale getirin:</strong> Hangi pazara, hangi ürünlerle, hangi kanaldan gireceğinizi gösteren bir plan hazırlayın.</li>
</ol>
<h2>Kozmetik firmalarının en sık yaptığı hatalar</h2>
<ul>
<li>Hedef pazarda mevzuat uyumu (ör. AB CPNP bildirimi) tamamlanmadan tanıtım harcaması yapmak</li>
<li>Destek süresini erken başlatacak küçük harcamaları plansız şekilde yapmak</li>
<li>Fatura ve ödeme belgelerini destek mevzuatına uygun düzenlememek</li>
</ul>
<p>Doğru planlandığında Turquality, yalnızca bir finansman kaynağı değil; şirketinizi uluslararası bir marka gibi düşünmeye ve örgütlenmeye zorlayan bir dönüşüm programıdır. Aurenis olarak başvurudan harcama yönetimine kadar bu yolculukta yanınızdayız.</p>`,
      en: `<p>In recent years the Turkish cosmetics sector has become a fast-growing industry exporting to more than a hundred countries. However, a significant share of exports is still made through private-label production or unbranded products. The Ministry of Trade's <strong>Brand and TURQUALITY® Support Programmes</strong> provide powerful leverage precisely for manufacturers who want to grow under their own brand.</p>
<h2>Brand Support Programme or TURQUALITY®?</h2>
<p>Both programmes are based on the same Decree and Circular, and their application requirements and preliminary review process are similar. The main difference is scope and duration: the support period is 4 years in total in the Brand Support Programme, while in TURQUALITY® it is 5 years for each approved target market. The annual support cap is also roughly doubled in TURQUALITY®. The base support rate is 50% in both programmes and can be increased for expenditures in target countries.</p>
<h2>Preparation steps before applying</h2>
<ol>
<li><strong>Check your trademark registrations:</strong> Your brand must be registered in Türkiye and in your target markets.</li>
<li><strong>Organise your export data:</strong> Report your branded export figures for recent years on a country basis.</li>
<li><strong>Review your corporate structure:</strong> Marketing, R&amp;D and foreign trade functions should be clearly defined in your organisation chart.</li>
<li><strong>Put your target-market strategy in writing:</strong> Prepare a plan showing which market you will enter, with which products and through which channels.</li>
</ol>
<h2>The most common mistakes cosmetics companies make</h2>
<ul>
<li>Spending on promotion before regulatory compliance (e.g. EU CPNP notification) is completed in the target market</li>
<li>Making small, unplanned expenditures that start the support period early</li>
<li>Not issuing invoices and payment documents in line with the incentive regulations</li>
</ul>
<p>When planned correctly, Turquality is not just a source of funding but a transformation programme that makes your company think and organise itself like an international brand. At Aurenis we are with you on this journey, from application to expenditure management.</p>`,
    },
  },
  {
    id: 'ab-kozmetik-mevzuati',
    published: true,
    date: '2026-12-08',
    author: 'Ecem Yıldız',
    image: '/img/arge-laboratuvar.jpg',
    slug: { tr: 'kozmetik-ihracatinda-ab-mevzuati-cpnp-ve-pif', en: 'eu-cosmetics-regulation-for-exporters-cpnp-and-pif' },
    title: { tr: 'Kozmetik İhracatında AB Mevzuatı: CPNP, Sorumlu Kişi ve PIF', en: 'EU Regulation in Cosmetics Exports: CPNP, Responsible Person and PIF' },
    category: { tr: 'Mevzuat ve Uyum', en: 'Regulation and Compliance' },
    tags: { tr: ['kozmetik', 'AB mevzuatı', 'CPNP', 'ihracat'], en: ['cosmetics', 'EU regulation', 'CPNP', 'export'] },
    excerpt: {
      tr: 'Avrupa Birliği pazarına kozmetik ürün ihraç etmek isteyen üreticilerin bilmesi gereken temel yükümlülükler ve doğru sıralama.',
      en: 'The key obligations — and the right order to tackle them — for manufacturers who want to export cosmetic products to the European Union.',
    },
    body: {
      tr: `<p>Avrupa Birliği, dünyanın en büyük ve en sıkı düzenlenen kozmetik pazarlarından biridir. AB'de satışa sunulan her kozmetik ürün, <strong>1223/2009 sayılı Kozmetik Ürünler Tüzüğü</strong> hükümlerine uymak zorundadır. Bu yazıda Türk üreticilerin dikkat etmesi gereken üç temel kavramı özetliyoruz.</p>
<h2>1. AB Sorumlu Kişi</h2>
<p>AB dışındaki bir üreticinin ürünlerini Birlik pazarına sunabilmesi için AB sınırları içinde yerleşik bir <strong>Sorumlu Kişi</strong> ataması gerekir. Sorumlu Kişi, ürünün mevzuata uygunluğundan yetkili makamlara karşı sorumludur. Bu rol bir ithalatçı, distribütör veya bu alanda hizmet veren bir danışmanlık şirketi tarafından üstlenilebilir.</p>
<h2>2. Ürün Bilgi Dosyası (PIF)</h2>
<p>Her ürün için formül, üretim yöntemi, iyi üretim uygulamaları beyanı, ürün güvenlik raporu ve iddiaların kanıtlarını içeren bir Ürün Bilgi Dosyası hazırlanmalı ve Sorumlu Kişi tarafından erişilebilir tutulmalıdır. Güvenlik raporu, yetkin bir güvenlik değerlendiricisi tarafından imzalanır.</p>
<h2>3. CPNP Bildirimi</h2>
<p>Ürün piyasaya sunulmadan önce Avrupa Komisyonu'nun <strong>Kozmetik Ürün Bildirim Portalı (CPNP)</strong> üzerinden bildirilmelidir. Bildirimde ürün kategorisi, etiket görselleri ve özel durumlar için formülasyon bilgileri yer alır.</p>
<h2>Doğru sıralama neden önemli?</h2>
<p>Turquality kapsamında yapılacak tanıtım ve fuar harcamalarının verimli olabilmesi için ürünlerin hedef pazarda yasal olarak satılabilir durumda olması gerekir. Bu nedenle önerimiz şu sıralamayı izlemenizdir:</p>
<ol>
<li>Etiket ve iddia uyum kontrolü</li>
<li>Ürün güvenlik raporu ve PIF hazırlığı</li>
<li>Sorumlu Kişi ataması ve CPNP bildirimi</li>
<li>Tanıtım, fuar ve distribütör görüşmeleri</li>
</ol>
<p>Mevzuat uyumunu bir maliyet değil, rafa giden yolun ilk adımı olarak görmek; hem zaman kazandırır hem de alıcıların güvenini artırır.</p>`,
      en: `<p>The European Union is one of the largest and most strictly regulated cosmetics markets in the world. Every cosmetic product placed on the EU market must comply with <strong>Regulation (EC) No 1223/2009 on cosmetic products</strong>. In this article we summarise three key concepts Turkish manufacturers need to know.</p>
<h2>1. The EU Responsible Person</h2>
<p>For a manufacturer outside the EU to place its products on the Union market, it must appoint a <strong>Responsible Person</strong> established within the EU. The Responsible Person is accountable to the authorities for the product's compliance. This role can be taken on by an importer, a distributor or a specialised service provider.</p>
<h2>2. The Product Information File (PIF)</h2>
<p>For each product, a Product Information File containing the formula, manufacturing method, GMP statement, cosmetic product safety report and evidence for claims must be prepared and kept accessible by the Responsible Person. The safety report is signed by a qualified safety assessor.</p>
<h2>3. CPNP Notification</h2>
<p>Before being placed on the market, the product must be notified through the European Commission's <strong>Cosmetic Products Notification Portal (CPNP)</strong>. The notification includes the product category, label images and, in specific cases, formulation information.</p>
<h2>Why does the order matter?</h2>
<p>For promotion and trade fair expenditures under Turquality to be effective, products must be legally sellable in the target market. We therefore recommend following this sequence:</p>
<ol>
<li>Label and claim compliance check</li>
<li>Safety report and PIF preparation</li>
<li>Appointment of the Responsible Person and CPNP notification</li>
<li>Promotion, trade fairs and distributor meetings</li>
</ol>
<p>Treating regulatory compliance not as a cost but as the first step towards the shelf saves time and builds buyers' trust.</p>`,
    },
  },
  {
    id: 'isparta-gulu-marka-hikayesi',
    published: true,
    date: '2026-11-24',
    author: 'Murat Erdem',
    image: '/img/isparta-gul-hasadi.jpg',
    slug: { tr: 'isparta-gulunden-dunya-markasina-dogal-kozmetikte-hikaye', en: 'from-isparta-rose-to-global-brand-storytelling-in-natural-cosmetics' },
    title: { tr: 'Isparta Gülünden Dünya Markasına: Doğal Kozmetikte Hikâye Anlatımı', en: 'From Isparta Rose to Global Brand: Storytelling in Natural Cosmetics' },
    category: { tr: 'Marka Stratejisi', en: 'Brand Strategy' },
    tags: { tr: ['markalaşma', 'doğal kozmetik', 'gül yağı', 'hikâye anlatımı'], en: ['branding', 'natural cosmetics', 'rose oil', 'storytelling'] },
    excerpt: {
      tr: 'Coğrafi kökeni güçlü hammaddeler, doğru anlatıldığında kozmetik markaları için eşsiz bir rekabet avantajına dönüşür.',
      en: 'When told well, raw materials with a strong geographical origin become a unique competitive advantage for cosmetics brands.',
    },
    body: {
      tr: `<p>Türkiye, dünyanın en değerli gül yağı üreticilerinden biridir. Isparta'nın gül bahçelerinde mayıs ve haziran aylarında şafak vakti toplanan Damask gülleri, parfümeriden cilt bakımına kadar pek çok premium ürünün kalbinde yer alır. Peki bu eşsiz hammadde, neden her zaman Türk markalarının değerine dönüşmüyor?</p>
<h2>Hammadde ihracatından marka ihracatına</h2>
<p>Gül yağı gibi değerli hammaddelerin önemli bir kısmı uluslararası markalara dökme olarak satılıyor ve katma değer yurt dışında oluşuyor. Oysa tüketiciler, ürünün nereden geldiğini, kimin elinden geçtiğini ve nasıl üretildiğini her zamankinden fazla merak ediyor.</p>
<h2>Güçlü bir köken hikâyesinin bileşenleri</h2>
<ul>
<li><strong>Yer:</strong> Coğrafi işaretler ve bölgenin iklimi, ürüne özgünlük kazandırır.</li>
<li><strong>İnsan:</strong> Hasadı yapan üreticiler ve kuşaklar boyu aktarılan bilgi, markaya duygusal derinlik katar.</li>
<li><strong>Süreç:</strong> Damıtma yöntemleri ve kalite kontrol, premium konumlandırmayı destekler.</li>
<li><strong>Kanıt:</strong> Sertifikalar ve izlenebilirlik, hikâyeyi güvenilir kılar.</li>
</ul>
<h2>Hikâyeyi pazara uyarlamak</h2>
<p>Aynı köken hikâyesi Avrupa'da sürdürülebilirlik ve izlenebilirlik vurgusuyla, Körfez ülkelerinde lüks ve gelenek vurgusuyla, Uzak Doğu'da ise bilimsel etkinlik vurgusuyla anlatılmalıdır. Turquality kapsamındaki tanıtım ve dijital pazarlama destekleri, bu pazar bazlı anlatımın hayata geçirilmesinde önemli bir finansman kaynağı sunar.</p>
<p>Doğru kurgulanmış bir marka hikâyesi, bir şişe gül suyunu yalnızca bir ürün olmaktan çıkarır ve tüketicinin her kullanımda yeniden yaşadığı bir deneyime dönüştürür.</p>`,
      en: `<p>Türkiye is one of the world's most valuable producers of rose oil. Damask roses, picked at dawn in May and June in the rose gardens of Isparta, are at the heart of many premium products, from perfumery to skincare. So why doesn't this unique raw material always translate into value for Turkish brands?</p>
<h2>From raw-material exports to brand exports</h2>
<p>A large share of valuable raw materials such as rose oil is sold in bulk to international brands, and the added value is created abroad. Yet consumers are more curious than ever about where a product comes from, whose hands it passed through and how it was made.</p>
<h2>The ingredients of a strong origin story</h2>
<ul>
<li><strong>Place:</strong> Geographical indications and the region's climate give the product authenticity.</li>
<li><strong>People:</strong> The growers who harvest and the knowledge passed down for generations add emotional depth.</li>
<li><strong>Process:</strong> Distillation methods and quality control support premium positioning.</li>
<li><strong>Proof:</strong> Certificates and traceability make the story credible.</li>
</ul>
<h2>Adapting the story to each market</h2>
<p>The same origin story should be told with an emphasis on sustainability and traceability in Europe, on luxury and tradition in the Gulf, and on scientific efficacy in East Asia. Promotion and digital marketing incentives under Turquality offer an important source of funding for bringing these market-specific narratives to life.</p>
<p>A well-crafted brand story turns a bottle of rose water from a mere product into an experience the consumer relives with every use.</p>`,
    },
  },
];

module.exports = { settings, pages, services, team, gallery, articles };
