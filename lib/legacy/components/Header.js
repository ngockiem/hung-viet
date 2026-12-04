import { siteConfig } from '../data/site.js';

export function renderHeader(container, activePage = 'home') {
  if (!container) return;

  const logoHref = activePage === 'home' ? '#top' : './index.html';

  const desktopNavHtml = siteConfig.navigation
    .map((item) => {
      const isActive = item.id === activePage;
      const href = isActive ? '#top' : item.href;
      const linkClass = isActive
        ? 'nav-mech-link font-label text-label-lg text-warm-ivory border-b-2 border-industrial-orange pb-1'
        : 'nav-mech-link font-label text-label-lg text-dark-on-surface-variant hover:text-warm-ivory transition-colors duration-state-change pb-1';
      return `<li><a href="${href}" class="${linkClass}"${isActive ? ' aria-current="page"' : ''}><span data-design-text-token="label-lg">${item.label}</span></a></li>`;
    })
    .join('\n          ');

  const mobileNavHtml = siteConfig.navigation
    .map((item) => {
      const isActive = item.id === activePage;
      const href = isActive ? '#top' : item.href;
      const linkClass = isActive
        ? 'block py-2 font-label text-label-lg text-dark-primary'
        : 'block py-2 font-label text-label-lg text-warm-ivory hover:text-dark-primary transition-colors';
      return `<li><a href="${href}" class="${linkClass}"${isActive ? ' aria-current="page"' : ''}>${item.mobileLabel}</a></li>`;
    })
    .join('\n          ');

  const ctaHref = activePage === 'contact' ? '#form-lien-he' : siteConfig.cta.href;

  const noticeHtml = document.querySelector('.demo-notice')
    ? ''
    : `
  <div class="demo-notice" role="note">
    <div class="demo-notice-inner">
      <img class="demo-notice-logo" src="./assets/NK.svg" alt="NK làm web" width="42" height="20">
      <p>Đây là trang web mẫu — nội dung không có thực và là sản phẩm của <strong>NK làm web</strong>.</p>
    </div>
  </div>`;

  const headerHtml = `
  <header id="site-header" class="sticky top-0 z-50 bg-graphite/95 backdrop-blur border-b border-steel-border-dark">
    <div class="max-w-[1360px] mx-auto px-5 md:px-page-margin h-20 flex items-center justify-between gap-gutter-lg">
      <a href="${logoHref}" class="flex items-center gap-gutter-md group focus-visible:outline focus-visible:outline-2 focus-visible:outline-industrial-orange rounded-sm shrink-0">
        <svg width="36" height="28" viewBox="0 0 44 32" fill="none" aria-hidden="true">
          <path d="M2 4H10L8 28H0L2 4Z" fill="#F26A38"></path>
          <path d="M16 4H24L22 28H14L16 4Z" fill="#F26A38"></path>
          <path d="M9 13H17L16 19H8L9 13Z" fill="#F1F0EA"></path>
          <path d="M26 4H34L36 20L42 4H44L37 28H29L26 4Z" fill="#F26A38"></path>
        </svg>
        <div class="flex items-center gap-2.5">
          <span class="font-display font-extrabold text-headline-sm text-warm-ivory tracking-tight leading-none" data-design-text-token="headline-sm">${siteConfig.brandName}</span>
          <span class="w-px h-7 bg-steel-border-dark shrink-0" aria-hidden="true"></span>
          <div class="flex flex-col justify-center font-mono text-[9px] leading-tight tracking-wider text-dark-on-surface-variant uppercase">
            ${siteConfig.subTagline.map((line) => `<span>${line}</span>`).join('')}
          </div>
        </div>
      </a>

      <nav aria-label="Điều hướng chính" class="hidden lg:block">
        <ul data-component-id="list-interactive" data-component-type="list" data-component-variant="interactive" class="flex items-center gap-4">
          ${desktopNavHtml}
        </ul>
      </nav>

      <div class="flex items-center gap-gutter-md shrink-0">
        <a href="${ctaHref}" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" class="btn-gear-solid hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 bg-light-primary text-light-on-primary font-label text-label-lg rounded-sm hover:bg-industrial-orange-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-industrial-orange transition-colors duration-state-change ease-state-change">
          <span data-design-text-token="label-lg">${siteConfig.cta.label}</span>
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
        </a>

        <button id="mobile-menu-btn" data-component-id="button-icon" data-component-type="button" data-component-variant="icon" type="button" aria-label="Mở menu điều hướng" aria-expanded="false" aria-controls="mobile-nav" class="mech-burger lg:hidden inline-flex items-center justify-center w-10 h-10 bg-graphite-elevated/70 border border-steel-border-dark rounded-sm text-warm-ivory hover:border-industrial-orange hover:bg-graphite-elevated focus-visible:outline focus-visible:outline-2 focus-visible:outline-industrial-orange transition-colors duration-state-change">
          <span class="w-5 h-3.5 flex flex-col justify-between items-end" aria-hidden="true">
            <span class="mech-burger-line mech-burger-line-1 block w-5 h-[2px] bg-warm-ivory rounded-none"></span>
            <span class="mech-burger-line mech-burger-line-2 flex items-center gap-1 w-5 h-[2px]">
              <span class="block w-1.5 h-[2px] bg-industrial-orange"></span>
              <span class="block flex-1 h-[2px] bg-warm-ivory"></span>
            </span>
            <span class="mech-burger-line mech-burger-line-3 block w-5 h-[2px] bg-warm-ivory rounded-none"></span>
          </span>
        </button>
      </div>
    </div>

    <div id="mobile-nav" class="mobile-nav-drawer lg:hidden bg-graphite-elevated border-t border-steel-border-dark">
      <div class="mobile-nav-drawer-inner">
        <nav aria-label="Điều hướng di động" class="px-5 py-gutter-lg">
          <ul class="mobile-nav-list flex flex-col gap-gutter-md">
            ${mobileNavHtml}
            <li class="pt-2 border-t border-steel-border-dark">
              <a href="${ctaHref}" class="btn-gear-solid inline-flex w-full items-center justify-center gap-2 px-gutter-lg py-3 bg-light-primary text-light-on-primary font-label text-label-lg rounded-sm hover:bg-industrial-orange-hover transition-colors">
                <span>${siteConfig.cta.label}</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  </header>`;

  if (container.tagName === 'HEADER') {
    container.outerHTML = headerHtml;
  } else {
    container.outerHTML = `${noticeHtml}${headerHtml}`;
  }
}
