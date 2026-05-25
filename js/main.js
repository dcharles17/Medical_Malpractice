/* ============================================
   CRAGUN MEDICAL LAW — main.js
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initFAQ();
  initForms();
  initScrollAnimations();
  initRatingPopup();
});

/* ===== Navigation ===== */
function initNav() {
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    }
  });

  // Active page highlighting
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === current || (current === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

/* ===== FAQ Accordion ===== */
function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');

      // Close all others in the same parent
      const parent = item.parentElement;
      parent.querySelectorAll('.faq-item.open').forEach(open => {
        open.classList.remove('open');
      });

      if (!isOpen) item.classList.add('open');
    });
  });
}

/* ===== Contact Forms ===== */
function initForms() {
  document.querySelectorAll('.consultation-form').forEach(form => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const success = form.querySelector('.form-success');
      const error   = form.querySelector('.form-error');

      btn.disabled = true;
      btn.textContent = 'Sending…';
      success && (success.style.display = 'none');
      error   && (error.style.display   = 'none');

      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(Object.fromEntries(new FormData(form))),
        });

        const data = await res.json();
        if (data.success) {
          if (success) {
            success.style.display = 'block';
            success.textContent = 'Thank you! We will contact you within 24 hours.';
          }
          form.reset();
        } else {
          throw new Error(data.message || 'Submission failed');
        }
      } catch (err) {
        if (error) {
          error.style.display = 'block';
          error.textContent = 'Something went wrong. Please call us directly at [PHONE NUMBER].';
        }
      } finally {
        btn.disabled = false;
        btn.textContent = btn.dataset.label || 'Get Free Case Review';
      }
    });
  });
}

/* ===== Scroll Animations ===== */
function initScrollAnimations() {
  const targets = document.querySelectorAll('.fade-in');
  if (!targets.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  targets.forEach(el => observer.observe(el));
}

/* ===== Rating / Review Popup ===== */
function initRatingPopup() {
  const GOOGLE_REVIEW_URL = 'YOUR_GOOGLE_REVIEW_URL_HERE';

  if (sessionStorage.getItem('ratingShown')) return;

  setTimeout(() => {
    const popup = buildRatingPopup();
    document.body.appendChild(popup);
    sessionStorage.setItem('ratingShown', '1');
  }, 35000);

  function buildRatingPopup() {
    const overlay = document.createElement('div');
    overlay.style.cssText = `
      position:fixed;inset:0;background:rgba(15,39,68,.6);z-index:9999;
      display:flex;align-items:center;justify-content:center;padding:1rem;
    `;

    overlay.innerHTML = `
      <div style="background:#fff;border-radius:12px;padding:2.2rem;max-width:400px;width:100%;box-shadow:0 20px 60px rgba(0,0,0,.3);text-align:center;position:relative;">
        <button id="ratingClose" style="position:absolute;top:12px;right:14px;background:none;border:none;font-size:1.4rem;cursor:pointer;color:#6c757d;">×</button>
        <div style="font-size:2.5rem;margin-bottom:.5rem;">⭐</div>
        <h3 style="font-family:'Playfair Display',serif;color:#0f2744;margin-bottom:.5rem;">How was your experience?</h3>
        <p style="font-size:.9rem;color:#6c757d;margin-bottom:1.4rem;">Your feedback helps us serve Utah families better.</p>
        <div id="starRow" style="display:flex;justify-content:center;gap:.5rem;margin-bottom:1.5rem;">
          ${[1,2,3,4,5].map(n => `<button data-rating="${n}" style="background:none;border:none;font-size:2rem;cursor:pointer;transition:transform .1s;">☆</button>`).join('')}
        </div>
        <div id="feedbackForm" style="display:none;">
          <textarea id="feedbackText" placeholder="Tell us what could be better…" style="width:100%;border:1.5px solid #dee2e6;border-radius:6px;padding:.7rem;font-size:.9rem;resize:vertical;min-height:80px;font-family:inherit;margin-bottom:.8rem;"></textarea>
          <button id="feedbackSubmit" style="background:#0f2744;color:#fff;border:none;padding:.7rem 1.8rem;border-radius:6px;font-weight:700;cursor:pointer;">Send Feedback</button>
        </div>
      </div>`;

    const stars = overlay.querySelectorAll('#starRow button');
    let selected = 0;

    stars.forEach((btn, i) => {
      btn.addEventListener('mouseenter', () => highlightStars(i + 1));
      btn.addEventListener('mouseleave', () => highlightStars(selected));
      btn.addEventListener('click', () => {
        selected = i + 1;
        highlightStars(selected);
        if (selected >= 4) {
          window.open(GOOGLE_REVIEW_URL, '_blank');
          overlay.remove();
        } else {
          overlay.querySelector('#feedbackForm').style.display = 'block';
        }
      });
    });

    function highlightStars(count) {
      stars.forEach((s, i) => {
        s.textContent = i < count ? '★' : '☆';
        s.style.color = i < count ? '#e07b39' : '#ccc';
      });
    }

    overlay.querySelector('#ratingClose').addEventListener('click', () => overlay.remove());

    overlay.querySelector('#feedbackSubmit')?.addEventListener('click', async () => {
      const text = overlay.querySelector('#feedbackText').value.trim();
      if (!text) return;
      await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: 'TODO_WEB3FORMS_KEY',
          subject: `Cragun Medical Law — ${selected}-Star Feedback`,
          message: text,
        }),
      }).catch(() => {});
      overlay.remove();
    });

    overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
    return overlay;
  }
}
