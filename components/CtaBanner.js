import { siteConfig } from '../data/site.js';

export function renderCtaBanner(container) {
  if (!container) return;

  container.innerHTML = `
    <section id="lien-he" class="relative bg-industrial-orange text-graphite overflow-hidden">
      <div class="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div class="lg:col-span-7 px-5 md:px-page-margin py-12 lg:py-14 flex flex-col justify-center gap-gutter-md relative z-10">
          <h2 class="font-display font-extrabold italic text-display-md-mobile md:text-display-md text-graphite uppercase tracking-tight" data-design-text-token="display-md">
            ${siteConfig.cta.headline}
          </h2>
          <p class="font-body text-body-md text-graphite font-medium max-w-xl" data-design-text-token="body-md">
            ${siteConfig.cta.description}
          </p>
          <div class="pt-2 flex flex-wrap items-center gap-gutter-md">
            <a href="${siteConfig.cta.href}" data-gear-color="#171C1A" class="btn-gear-solid inline-flex items-center gap-2 px-6 py-3 bg-graphite text-warm-ivory font-label text-label-lg rounded-sm hover:bg-graphite-elevated transition-colors duration-state-change">
              <span data-design-text-token="label-lg">LIÊN HỆ TƯ VẤN</span>
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
            </a>
            <span class="font-mono text-label-sm text-graphite font-semibold tabular-nums">HOTLINE: ${siteConfig.hotline} • ${siteConfig.email}</span>
          </div>
        </div>

        <div class="lg:col-span-5 relative min-h-[220px]">
          <img src="${siteConfig.cta.bannerImage}" alt="${siteConfig.cta.bannerAlt}" class="w-full h-full object-cover clip-diagonal-cta-img">
        </div>
      </div>
    </section>`;
}
