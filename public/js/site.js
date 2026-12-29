'use strict';

(function () {
  // 1. Accessible Mobile Hamburger Navigation
  const navToggle = document.getElementById('navToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (navToggle && mobileDrawer) {
    navToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Gallery Filter & Lightbox Modal
  const filterBtns = document.querySelectorAll('[data-gallery-filter]');
  const galleryItems = document.querySelectorAll('[data-gallery-item]');
  if (filterBtns.length && galleryItems.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-gallery-filter');
        filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
        galleryItems.forEach((item) => {
          const type = item.getAttribute('data-gallery-type');
          item.style.display = mode === 'all' || mode === type ? '' : 'none';
        });
      });
    });
  }

  const lightbox = document.getElementById('galleryLightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbTitle = document.getElementById('lightboxTitle');
  const lbDesc = document.getElementById('lightboxDesc');
  const lbClose = document.getElementById('lightboxClose');

  if (lightbox && lbImg && lbTitle && lbDesc) {
    document.querySelectorAll('[data-lightbox-src]').forEach((card) => {
      card.addEventListener('click', () => {
        lbImg.src = card.getAttribute('data-lightbox-src') || '';
        lbImg.alt = card.getAttribute('data-lightbox-title') || '';
        lbTitle.textContent = card.getAttribute('data-lightbox-title') || '';
        lbDesc.textContent = card.getAttribute('data-lightbox-desc') || '';
        lightbox.classList.add('open');
        lightbox.setAttribute('aria-hidden', 'false');
      });
    });

    const closeLb = () => {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
    };
    if (lbClose) lbClose.addEventListener('click', closeLb);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLb();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLb();
    });
  }

  // 3. Contact Form AJAX Submission
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const feedback = document.getElementById('contactFeedback');
    const submitBtn = document.getElementById('contactSubmit');
    const lang = contactForm.getAttribute('data-lang') === 'en' ? 'en' : 'tr';

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!submitBtn || !feedback) return;

      const formData = new FormData(contactForm);
      const payload = {
        name: String(formData.get('name') || '').trim(),
        email: String(formData.get('email') || '').trim(),
        company: String(formData.get('company') || '').trim(),
        phone: String(formData.get('phone') || '').trim(),
        subject: String(formData.get('subject') || '').trim(),
        message: String(formData.get('message') || '').trim(),
        lang,
      };

      submitBtn.disabled = true;
      const originalText = submitBtn.textContent;
      submitBtn.textContent = lang === 'en' ? 'Sending...' : 'Gönderiliyor...';
      feedback.className = 'form-feedback';
      feedback.textContent = '';

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(data.error || (lang === 'en' ? 'Message could not be sent.' : 'Mesaj gönderilemedi.'));
        }
        feedback.className = 'form-feedback show ok';
        feedback.textContent =
          lang === 'en'
            ? 'Thank you! Your message has been received. Our consultants will contact you within one business day.'
            : 'Teşekkürler! Mesajınız başarıyla iletildi. Danışmanlarımız en geç bir iş günü içinde sizinle iletişime geçecektir.';
        contactForm.reset();
      } catch (err) {
        feedback.className = 'form-feedback show err';
        feedback.textContent = err.message;
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    });
  }
})();
