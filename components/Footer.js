import { siteConfig } from '../data/site.js';

export function renderFooter(container) {
  if (!container) return;

  container.innerHTML = `
    <footer class="border-t border-gray-200 bg-white py-8">
      <div class="container flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
        <span class="font-semibold text-gray-800">${siteConfig.brand.name}</span>
        <span>${siteConfig.footer.copyright}</span>
      </div>
    </footer>
  `;
}
