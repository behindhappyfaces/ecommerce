/* =========================================
   HEART OF TEXAS ORGANICS MAIN JS
   ========================================= */

// --- Holiday closure banner ---
// Takes itself down when deliveries resume: midnight Central, Friday Jan 8, 2027.
(function holidayBanner() {
  if (Date.now() >= Date.parse('2027-01-08T00:00:00-06:00')) return;

  // String lights: one swag every 160px, five bulbs per swag, repeated across the full width
  const colors = ['#E9B44C', '#C4714A', '#F5F0E8', '#8FA876', '#E9B44C'];
  const bulbs = colors.map((c, i) => {
    const t = (i + 0.5) / 5;
    const x = 160 * t;
    const y = 4 + 2 * t * (1 - t) * 34;
    return `<g class="hb-bulb hb-bulb--${i % 3}"><circle cx="${x}" cy="${y + 8}" r="8" fill="${c}" opacity=".18"/>` +
      `<rect x="${x - 1.6}" y="${y - 1}" width="3.2" height="4" fill="#1C1C1C"/>` +
      `<ellipse cx="${x}" cy="${y + 7}" rx="3.2" ry="4.6" fill="${c}"/></g>`;
  }).join('');

  document.head.insertAdjacentHTML('beforeend', `<style>
    .holiday-banner { position: fixed; top: 0; left: 0; right: 0; z-index: 98; overflow: hidden; background: #1F2D20; color: #F5F0E8;
      padding: 44px 24px 22px; font-family: var(--font-sans); }
    .holiday-banner__lights { position: absolute; top: 0; left: 0; width: 100%; height: 40px; }
    .holiday-banner__inner { max-width: 1060px; margin: 0 auto; display: flex; align-items: center;
      justify-content: center; gap: 28px; }
    .holiday-banner__hen { flex: none; width: 92px; height: auto; }
    .holiday-banner__title { font-family: var(--font-serif); font-size: 1.75rem; font-weight: 400;
      line-height: 1.2; margin: 0 0 6px; color: #F5F0E8; }
    .holiday-banner__text { font-size: 1rem; line-height: 1.5; margin: 0; color: #E4DCCB; }
    .holiday-banner__text strong { color: #F0C468; font-weight: 600; }
    .holiday-banner__btn { flex: none; background: #F0C468; color: #1F2D20; font-weight: 600;
      font-size: .95rem; padding: 12px 22px; border-radius: 3px; white-space: nowrap; transition: background .3s ease; }
    .holiday-banner__btn:hover { background: #F5F0E8; }
    .holiday-banner__btn:focus-visible { outline: 2px solid #F5F0E8; outline-offset: 3px; }
    .hb-bulb { animation: hb-twinkle 3.6s ease-in-out infinite; }
    .hb-bulb--1 { animation-delay: -1.2s; }
    .hb-bulb--2 { animation-delay: -2.4s; }
    @keyframes hb-twinkle { 0%, 100% { opacity: 1; } 50% { opacity: .5; } }
    @media (prefers-reduced-motion: reduce) { .hb-bulb { animation: none; } }
    @media (max-width: 768px) {
      .holiday-banner { padding: 40px 18px 18px; }
      .holiday-banner__inner { display: grid; grid-template-columns: 64px 1fr; gap: 12px 14px; }
      .holiday-banner__hen { width: 64px; }
      .holiday-banner__title { font-size: 1.3rem; }
      .holiday-banner__text { font-size: .92rem; }
      .holiday-banner__btn { grid-column: 1 / -1; text-align: center; }
    }
    /* Slim version once the page is scrolled */
    .holiday-banner--slim { padding: 10px 24px; }
    .holiday-banner--slim .holiday-banner__lights,
    .holiday-banner--slim .holiday-banner__title { display: none; }
    .holiday-banner--slim .holiday-banner__hen { width: 40px; }
    .holiday-banner--slim .holiday-banner__btn { padding: 8px 16px; }
    @media (max-width: 768px) {
      .holiday-banner--slim { padding: 8px 14px; }
      .holiday-banner--slim .holiday-banner__inner { grid-template-columns: 34px 1fr auto; gap: 10px; }
      .holiday-banner--slim .holiday-banner__hen { width: 34px; }
      .holiday-banner--slim .holiday-banner__text { font-size: .8rem; line-height: 1.35; }
      .holiday-banner--slim .holiday-banner__btn { grid-column: auto; font-size: .82rem; padding: 8px 12px; }
    }
    @media print { .holiday-banner { display: none; } body { padding-top: 0 !important; } }
  </style>`);

  document.body.insertAdjacentHTML('afterbegin', `
    <aside class="holiday-banner" aria-label="Holiday closure notice">
      <svg class="holiday-banner__lights" aria-hidden="true">
        <defs><pattern id="hb-lights" width="160" height="40" patternUnits="userSpaceOnUse">
          <path d="M0 4 Q80 38 160 4" fill="none" stroke="#6B7F5A" stroke-width="1.5"/>${bulbs}
        </pattern></defs>
        <rect width="100%" height="40" fill="url(#hb-lights)"/>
      </svg>
      <div class="holiday-banner__inner">
        <svg class="holiday-banner__hen" viewBox="0 0 120 104" aria-hidden="true">
          <path d="M4 97 H116" stroke="#B89B6E" stroke-width="6" stroke-linecap="round"/>
          <path d="M52 82 V95 M66 82 V95" stroke="#E9B44C" stroke-width="4" stroke-linecap="round"/>
          <path d="M10 36 C20 40 28 48 38 50 C52 53 62 48 68 34 C72 25 94 24 96 40 C97 50 95 56 94 62 C91 80 76 88 58 88 C32 88 14 68 10 36 Z" fill="#C4714A"/>
          <path d="M34 60 C46 57 60 60 68 66 C60 78 42 78 34 60 Z" fill="#8B4A2F"/>
          <path d="M95 41 L106 46 L95 50 Z" fill="#E9B44C"/>
          <path d="M91 51 C96 53 96 62 91 62 C87 61 87 54 91 51 Z" fill="#B3261E"/>
          <path d="M81 41 Q85 45 89 41" fill="none" stroke="#1C1C1C" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M67 29 C68 14 80 6 98 12 C92 15 93 21 96 28 Z" fill="#B3261E"/>
          <rect x="63" y="25" width="36" height="8" rx="4" fill="#F5F0E8"/>
          <circle cx="100" cy="13" r="5" fill="#F5F0E8"/>
        </svg>
        <div>
          <p class="holiday-banner__title">Gone roosting for the holidays</p>
          <p class="holiday-banner__text">We're closed for the holidays, but still taking orders.
            <strong>Deliveries resume Friday, January&nbsp;8.</strong></p>
        </div>
        <a class="holiday-banner__btn" href="offerings.html">Order Now</a>
      </div>
    </aside>`);

  // Banner stays pinned while scrolling; the page starts below it and the nav sits under it
  const banner = document.querySelector('.holiday-banner');
  const nav = document.querySelector('.nav');
  const menu = document.querySelector('.nav__mobile-menu');
  const tabs = document.querySelector('.pantry-tabs'); // pinned tab bar on the pantry page
  const place = () => {
    banner.classList.toggle('holiday-banner--slim', window.scrollY > 40);
    const height = banner.offsetHeight;
    // The open mobile menu covers the whole screen, banner included
    const menuOpen = menu && menu.classList.contains('open');
    if (nav) nav.style.top = (menuOpen ? 0 : height) + 'px';
    if (tabs) tabs.style.top = height + 'px';
  };
  // Reserve room for the full-size banner, even if the page loads part-way down
  const measure = () => {
    banner.classList.remove('holiday-banner--slim');
    document.body.style.paddingTop = banner.offsetHeight + 'px';
    place();
  };
  measure();
  window.addEventListener('scroll', place, { passive: true });
  window.addEventListener('resize', measure);
  window.addEventListener('load', measure);
  if (menu) new MutationObserver(place).observe(menu, { attributes: true, attributeFilter: ['class'] });
})();

document.addEventListener('DOMContentLoaded', () => {

  // --- Nav: scroll state ---
  // Only restore nav--transparent on scroll-up if this page started with it (homepage only)
  const nav = document.querySelector('.nav');
  if (nav) {
    const startsTransparent = nav.classList.contains('nav--transparent');
    const updateNav = () => {
      if (window.scrollY > 40) {
        nav.classList.add('scrolled');
        nav.classList.remove('nav--transparent');
      } else {
        nav.classList.remove('scrolled');
        if (startsTransparent) {
          nav.classList.add('nav--transparent');
        }
      }
    };
    updateNav();
    window.addEventListener('scroll', updateNav, { passive: true });
  }

  // --- Mobile menu toggle ---
  const toggle = document.querySelector('.nav__toggle');
  const mobileMenu = document.querySelector('.nav__mobile-menu');
  if (toggle && mobileMenu) {
    toggle.addEventListener('click', () => {
      const isOpen = toggle.classList.toggle('open');
      mobileMenu.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // --- Active nav link based on current page ---
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link, .nav__mobile-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // --- Fade-in on scroll ---
  const fadeEls = document.querySelectorAll('[data-fade]');
  if ('IntersectionObserver' in window && fadeEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    fadeEls.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
      observer.observe(el);
    });

    document.head.insertAdjacentHTML('beforeend', `
      <style>
        [data-fade].visible { opacity: 1 !important; transform: none !important; }
      </style>
    `);
  }

});
