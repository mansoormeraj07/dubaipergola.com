// Small, dependency-free site behaviour: header, menus, reveals, louvre toggle, conversion events.

declare global { interface Window { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void; clarity?: (...a: unknown[]) => void } }

export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window.gtag === 'function') window.gtag('event', event, params);
  else if (Array.isArray(window.dataLayer)) window.dataLayer.push({ event, ...params });
  if (typeof window.clarity === 'function') window.clarity('event', event);
}

// Header shadow on scroll
const header = document.querySelector<HTMLElement>('[data-header]');
const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 8);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Desktop dropdowns
const triggers = Array.from(document.querySelectorAll<HTMLButtonElement>('.nav-trigger'));
const closeAll = (except?: HTMLButtonElement) => triggers.forEach((t) => {
  if (t === except) return;
  t.setAttribute('aria-expanded', 'false');
  const m = document.getElementById(t.getAttribute('aria-controls')!); if (m) m.hidden = true;
});
triggers.forEach((t) => t.addEventListener('click', () => {
  const open = t.getAttribute('aria-expanded') === 'true';
  closeAll(t);
  t.setAttribute('aria-expanded', String(!open));
  const m = document.getElementById(t.getAttribute('aria-controls')!); if (m) m.hidden = open;
}));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeAll(); toggleMobile(false); } });
document.addEventListener('click', (e) => { if (!(e.target as Element).closest('.has-menu')) closeAll(); });

// Mobile menu
const mBtn = document.querySelector<HTMLButtonElement>('[data-menu-btn]');
const mNav = document.querySelector<HTMLElement>('[data-mobile-nav]');
function toggleMobile(force?: boolean) {
  if (!mBtn || !mNav) return;
  const open = force ?? mBtn.getAttribute('aria-expanded') !== 'true';
  mBtn.setAttribute('aria-expanded', String(open));
  mNav.hidden = !open;
  document.body.style.overflow = open ? 'hidden' : '';
}
mBtn?.addEventListener('click', () => toggleMobile());

// Reveal on scroll
const reveals = document.querySelectorAll('[data-reveal]');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  reveals.forEach((el) => io.observe(el));
} else reveals.forEach((el) => el.classList.add('is-in'));

// Louvre toggle (hero + anywhere with data-louvre-toggle)
document.querySelectorAll<HTMLButtonElement>('[data-louvre-toggle]').forEach((btn) => {
  const svg = document.getElementById(btn.getAttribute('aria-controls')!)?.querySelector('svg');
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-pressed') !== 'true';
    btn.setAttribute('aria-pressed', String(open));
    svg?.setAttribute('data-open', String(open));
    const label = btn.querySelector('[data-label]'); if (label) label.textContent = open ? 'Close the roof' : 'Open the roof';
    track('louvre_toggle', { state: open ? 'open' : 'closed' });
  });
});

// Conversion events on contact links
document.addEventListener('click', (e) => {
  const a = (e.target as Element).closest<HTMLElement>('[data-track]');
  if (a) track(a.dataset.track!, { link_url: (a as HTMLAnchorElement).href || '', page_path: location.pathname });
});

export {};

// Cursor-lit glass: a soft light follows the pointer across cards (fine pointers only)
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const glowSel = '.sys, .card, .rel-card, .g, .why > div, .process li, .cta-inner, .app-art, .faq-item, .parent-grid, .quick, .result, .ral-preview';
  document.querySelectorAll<HTMLElement>(glowSel).forEach((el) => {
    el.setAttribute('data-glow', '');
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });
}
