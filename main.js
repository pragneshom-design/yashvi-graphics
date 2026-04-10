/* ============================================================
   YASHVI GRAPHICS — MAIN JAVASCRIPT  v3.0
   Clean, complete, mobile-optimised
   ============================================================ */
'use strict';

/* ── SECURITY ────────────────────────────────────────────────── */
document.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('dragstart', e => {
  if (e.target.tagName === 'IMG') e.preventDefault();
});

/* ── STICKY NAV ──────────────────────────────────────────────── */
(function initStickyNav() {
  const nb = document.getElementById('nb');
  if (!nb) return;
  const onScroll = () => nb.classList.toggle('sc', window.scrollY > 10);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();


/* ── ACTIVE NAV ──────────────────────────────────────────────── */
(function setActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  const page = path.replace('.html', '') || 'home';
  document.querySelectorAll('.n-link[data-p], #yg-nav-menu a[data-p]').forEach(a => {
    if (a.dataset.p === page) { a.classList.add('on'); a.classList.add('active'); }
  });
})();

/* ── SCROLL REVEAL ───────────────────────────────────────────── */
(function initReveal() {
  const els = document.querySelectorAll('.reveal, .r-up');
  if (!els.length) return;
  els.forEach(el => {
    if (el.tagName === 'SECTION' || el.classList.contains('sec') ||
        el.classList.contains('hero') || el.classList.contains('cta-sec') ||
        el.classList.contains('lp-hero')) el.classList.add('vis');
  });
  if (!('IntersectionObserver' in window)) { els.forEach(el => el.classList.add('vis')); return; }
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vis'); io.unobserve(e.target); } });
  }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });
  els.forEach(el => { if (!el.classList.contains('vis')) io.observe(el); });
})();

/* ── ANIMATED COUNTERS ───────────────────────────────────────── */
(function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, target = parseInt(el.dataset.count, 10), suffix = el.dataset.suffix || '';
      let start = 0, inc = target / (1600 / 16);
      const run = () => { start += inc; el.textContent = (start >= target ? target : Math.floor(start)) + suffix; if (start < target) requestAnimationFrame(run); };
      requestAnimationFrame(run);
      io.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => io.observe(c));
})();

/* ── PORTFOLIO FILTER ────────────────────────────────────────── */
(function initPortfolioFilter() {
  const btns = document.querySelectorAll('.pf-btn'), items = document.querySelectorAll('.pf-item');
  if (!btns.length) return;
  btns.forEach(btn => btn.addEventListener('click', () => {
    btns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.filter;
    items.forEach(item => item.classList.toggle('hidden', cat !== 'all' && item.dataset.cat !== cat));
  }));
})();

/* ── FAQ ACCORDION ───────────────────────────────────────────── */
(function initFAQ() {
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    if (!q) return;
    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(o => o.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
})();

/* ── YG CONTACT FORM ─────────────────────────────────────────── */
(function initYGForm() {
  document.querySelectorAll('.yg-form').forEach(form => {
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const btn = form.querySelector('.form-submit'), suc = form.closest('.form-wrap')?.querySelector('.form-success');
      if (btn) { btn.disabled = true; btn.textContent = 'Sending\u2026'; }
      try {
        const res = await fetch('https://formsubmit.co/ajax/pragneshom@gmail.com', { method:'POST', body:new FormData(form), headers:{'Accept':'application/json'} });
        const json = await res.json();
        if (json.success === 'true' || json.success === true) { form.style.display = 'none'; if (suc) suc.style.display = 'block'; } else throw new Error();
      } catch { alert('Something went wrong. Please call +91 96621 62800.'); if (btn) { btn.disabled = false; btn.textContent = 'Get Free Consultation \u2192'; } }
    });
  });
})();

/* ── LAZY IMAGES ─────────────────────────────────────────────── */
(function initLazy() {
  if ('loading' in HTMLImageElement.prototype) return;
  const io = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting && e.target.dataset.src) { e.target.src = e.target.dataset.src; io.unobserve(e.target); } }));
  document.querySelectorAll('img[loading="lazy"]').forEach(img => io.observe(img));
})();

/* ── SMOOTH ANCHOR SCROLL ────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    const el = id ? document.getElementById(id) : null;
    if (el) { e.preventDefault(); const top = el.getBoundingClientRect().top + window.pageYOffset - 80; window.scrollTo({ top, behavior: 'smooth' }); }
  });
});

/* ── MODAL ───────────────────────────────────────────────────── */
function oM() {
  const m = document.getElementById('mO');
  if (!m) return;
  m.classList.add('open');
  document.body.style.overflow = 'hidden';
  setTimeout(() => { const f = m.querySelector('input, select, textarea'); if (f) f.focus(); }, 300);
}
function cM() {
  const m = document.getElementById('mO');
  if (!m) return;
  m.classList.remove('open');
  document.body.style.overflow = '';
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') cM(); });

/* ── INQUIRY FORM (modal) ────────────────────────────────────── */
function hIQ(e) {
  e.preventDefault();
  const form = e.target, btn = form.querySelector('button[type="submit"]');
  if (btn) { btn.disabled = true; btn.textContent = 'Sending\u2026'; }
  fetch('https://formsubmit.co/ajax/pragneshom@gmail.com', { method:'POST', body:new FormData(form), headers:{'Accept':'application/json'} })
  .then(r => r.json()).then(json => {
    if (json.success === 'true' || json.success === true) {
      form.innerHTML = '<div style="text-align:center;padding:2rem 1rem"><div style="font-size:3rem;margin-bottom:.75rem">\u2705</div><h3 style="color:#4ade80;margin-bottom:.5rem">Message Sent!</h3><p style="color:var(--txt3);font-size:.9rem;line-height:1.6">We\'ll reply within 2 hours.<br><a href="tel:+919662162800" style="color:var(--acc)">+91 96621 62800</a></p><button onclick="cM()" class="btn btn-acc btn-sm" style="margin-top:1.25rem">Close \u2715</button></div>';
    } else throw new Error();
  }).catch(() => { if (btn) { btn.disabled = false; btn.textContent = 'Submit Inquiry \u2192'; } alert('Something went wrong. Please WhatsApp us at +91 96621 62800'); });
}

/* ── CONTACT PAGE FORM ───────────────────────────────────────── */
function hCF(e) {
  e.preventDefault();
  const form = e.target, btn = form.querySelector('button[type="submit"]');
  if (btn) { btn.disabled = true; btn.textContent = 'Sending\u2026'; }
  fetch('https://formsubmit.co/ajax/pragneshom@gmail.com', { method:'POST', body:new FormData(form), headers:{'Accept':'application/json'} })
  .then(r => r.json()).then(json => {
    if (json.success === 'true' || json.success === true) { form.style.display = 'none'; const s = document.getElementById('contactSuccess') || document.getElementById('cSuccess'); if (s) s.style.display = 'block'; } else throw new Error();
  }).catch(() => { if (btn) { btn.disabled = false; btn.textContent = 'Send Message \u2192'; } alert('Something went wrong. Please WhatsApp us at +91 96621 62800'); });
}

/* ── WEBSITE DESIGN FORM ─────────────────────────────────────── */
function hWD(e) {
  e.preventDefault();
  const form = e.target, btn = form.querySelector('button[type="submit"]');
  if (btn) { btn.disabled = true; btn.textContent = 'Sending\u2026'; }
  fetch('https://formsubmit.co/ajax/pragneshom@gmail.com', { method:'POST', body:new FormData(form), headers:{'Accept':'application/json'} })
  .then(r => r.json()).then(json => {
    if (json.success === 'true' || json.success === true) { form.style.display = 'none'; const s = document.getElementById('wdSuccess'); if (s) s.style.display = 'block'; } else throw new Error();
  }).catch(() => { if (btn) { btn.disabled = false; btn.textContent = 'Get My Free Quote \u2192'; } alert('Something went wrong. Please WhatsApp us at +91 96621 62800'); });
}

/* ── SERVICE CARDS DRAG SCROLL (mobile) ─────────────────────── */
(function initSvcScroll() {
  const grid = document.querySelector('.h-svc__grid');
  if (!grid) return;
  let isDown = false, startX, scrollLeft;
  grid.addEventListener('mousedown', e => {
    isDown = true; grid.classList.add('dragging');
    startX = e.pageX - grid.offsetLeft;
    scrollLeft = grid.scrollLeft;
  });
  grid.addEventListener('mouseleave', () => { isDown = false; grid.classList.remove('dragging'); });
  grid.addEventListener('mouseup', () => { isDown = false; grid.classList.remove('dragging'); });
  grid.addEventListener('mousemove', e => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - grid.offsetLeft;
    grid.scrollLeft = scrollLeft - (x - startX) * 1.2;
  });
})();
