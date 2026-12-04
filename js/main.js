import { renderHeader } from '../components/Header.js';
import { renderFooter } from '../components/Footer.js';
import { renderPageTopButton } from '../components/PageTopButton.js';
import { renderCtaBanner } from '../components/CtaBanner.js';

const SOLID_GEAR_NO_HOLE_PATH =
  'M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z';

function makeSolidGear(cls, color) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('class', `btn-gear-decor ${cls}`);
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', SOLID_GEAR_NO_HOLE_PATH);
  path.setAttribute('fill', color);
  svg.appendChild(path);
  return svg;
}

export function initButtonGears() {
  document.querySelectorAll('.btn-gear-solid').forEach((btn) => {
    if (btn.querySelector('.btn-gear-decor')) return;
    const color = btn.getAttribute('data-gear-color') || '#A43700';
    btn.appendChild(makeSolidGear('btn-gear-lg', color));
    btn.appendChild(makeSolidGear('btn-gear-sm', color));
  });

  document.querySelectorAll('.btn-gear-outline').forEach((btn) => {
    if (btn.querySelector('.btn-gear-decor')) return;
    btn.appendChild(makeSolidGear('btn-gear-corner', '#FFFFFF'));
  });
}

export function initMobileNav() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  if (!menuBtn || !mobileNav) return;

  menuBtn.addEventListener('click', () => {
    const nextOpen = !mobileNav.classList.contains('is-open');
    mobileNav.classList.toggle('is-open', nextOpen);
    menuBtn.classList.toggle('is-open', nextOpen);
    menuBtn.setAttribute('aria-expanded', String(nextOpen));
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('is-open');
      menuBtn.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

export function initPageTop() {
  const topBtn = document.getElementById('page-top-btn');
  const progressRect = document.getElementById('page-top-progress');
  if (!topBtn) return;

  const updateProgress = () => {
    if (!progressRect) return;
    const doc = document.documentElement;
    const maxScroll = doc.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    progressRect.style.strokeDashoffset = String(192 * (1 - ratio));
  };

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  topBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function scrambleText(el, finalText, duration = 420) {
  if (!el) return;
  if (el._scrambleRaf) {
    cancelAnimationFrame(el._scrambleRaf);
    el._scrambleRaf = null;
  }
  if (prefersReducedMotion) {
    el.textContent = finalText;
    return;
  }

  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+-·%';
  const start = performance.now();

  function frame(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 2.4);
    const revealed = Math.floor(eased * finalText.length);
    let out = '';
    for (let i = 0; i < finalText.length; i++) {
      const ch = finalText[i];
      if (ch === ' ' || ch === ',' || ch === '.' || ch === '\u00B7' || ch === '·') {
        out += ch;
      } else if (i < revealed || t >= 1) {
        out += ch;
      } else {
        out += chars[Math.floor(Math.random() * chars.length)];
      }
    }
    el.textContent = out;
    if (t < 1) {
      el._scrambleRaf = requestAnimationFrame(frame);
    } else {
      el.textContent = finalText;
      el._scrambleRaf = null;
    }
  }

  el._scrambleRaf = requestAnimationFrame(frame);
}

export function initPage(activePage = 'home') {
  renderHeader(document.getElementById('site-header'), activePage);
  renderCtaBanner(document.getElementById('site-cta'));
  renderFooter(document.getElementById('site-footer'), activePage);
  renderPageTopButton(document.getElementById('site-page-top'));

  initMobileNav();
  initPageTop();
  initButtonGears();
}
