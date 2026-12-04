export function renderPageTopButton(container) {
  if (!container) return;

  container.innerHTML = `
  <button id="page-top-btn" type="button" aria-label="Lên đầu trang" title="Lên đầu trang" class="page-top-btn group fixed bottom-6 right-6 z-40 w-[52px] h-[52px] bg-graphite/95 backdrop-blur-sm border border-steel-border-dark hover:border-industrial-orange rounded-sm flex flex-col items-center justify-center text-warm-ivory transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-industrial-orange">
    <svg class="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 52 52" aria-hidden="true">
      <rect x="2" y="2" width="48" height="48" fill="none" stroke="#2E3530" stroke-width="1" stroke-dasharray="2 3"></rect>
      <rect id="page-top-progress" x="2" y="2" width="48" height="48" fill="none" stroke="#F26A38" stroke-width="1.5" stroke-dasharray="192" stroke-dashoffset="192" style="transition: stroke-dashoffset 120ms linear;"></rect>
    </svg>
    <span class="page-top-arrow material-symbols-outlined text-title-md text-dark-primary transition-transform duration-200 leading-none" aria-hidden="true">arrow_upward</span>
    <span class="font-mono text-[9px] leading-none tracking-[0.16em] text-dark-on-surface-variant group-hover:text-warm-ivory mt-0.5">TOP</span>
  </button>`;
}
