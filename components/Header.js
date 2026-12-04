import { siteConfig } from '../data/site.js';

export function renderHeader(container) {
  if (!container) return;

  const navItemsHtml = siteConfig.navigation
    .map(
      (item) =>
        `<a href="${item.href}" class="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors">${item.label}</a>`
    )
    .join('');

  const mobileNavItemsHtml = siteConfig.navigation
    .map(
      (item) =>
        `<a href="${item.href}" class="block py-2 text-base font-medium text-gray-700 hover:text-gray-900">${item.label}</a>`
    )
    .join('');

  container.innerHTML = `
    <header class="sticky top-0 z-40 w-full border-b border-gray-200 bg-white/95 backdrop-blur">
      <div class="container flex h-16 items-center justify-between">
        <a href="${siteConfig.brand.href}" class="text-lg font-bold tracking-tight text-brand-primary">
          ${siteConfig.brand.name}
        </a>
        <nav class="hidden md:flex items-center gap-6" aria-label="Main navigation">
          ${navItemsHtml}
        </nav>
        <button
          type="button"
          id="mobile-menu-toggle"
          class="md:hidden inline-flex items-center justify-center rounded-md p-2 text-gray-700 hover:bg-gray-100"
          aria-expanded="false"
          aria-controls="mobile-menu"
          aria-label="Mở menu"
        >
          <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
      <div id="mobile-menu" class="hidden md:hidden border-t border-gray-200 bg-white px-4 py-3">
        ${mobileNavItemsHtml}
      </div>
    </header>
  `;

  const toggleBtn = container.querySelector('#mobile-menu-toggle');
  const mobileMenu = container.querySelector('#mobile-menu');
  if (toggleBtn && mobileMenu) {
    toggleBtn.addEventListener('click', () => {
      const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      toggleBtn.setAttribute('aria-expanded', String(!isExpanded));
      mobileMenu.classList.toggle('hidden');
    });
  }
}
