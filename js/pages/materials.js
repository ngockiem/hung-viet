import { initPage } from '../main.js';
import { surfData } from '../../data/materials.js';

document.addEventListener('DOMContentLoaded', () => {
  initPage('materials');

  // Material Catalog Filter Tabs
  const matFilters = document.querySelectorAll('.mat-filter');
  const matCards = document.querySelectorAll('.mat-card');
  matFilters.forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.getAttribute('data-matfilter');
      matFilters.forEach((b) => {
        b.classList.remove('bg-industrial-orange', 'text-graphite', 'font-semibold');
        b.classList.add('bg-white', 'border', 'border-steel-border', 'text-light-on-surface-variant');
      });
      btn.classList.add('bg-industrial-orange', 'text-graphite', 'font-semibold');
      btn.classList.remove('bg-white', 'border', 'border-steel-border', 'text-light-on-surface-variant');

      matCards.forEach((card) => {
        const grp = card.getAttribute('data-mgroup');
        card.classList.remove('card-reveal');
        if (f === 'all' || grp === f) {
          card.classList.remove('hidden');
          void card.offsetWidth;
          card.classList.add('card-reveal');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // Surface Treatment Interactive Switcher
  const surfTabs = document.querySelectorAll('.surf-tab');
  const cadDwgs = document.querySelectorAll('.cad-dwg');
  const surfDwgNo = document.getElementById('surf-dwg-no');
  const surfCode = document.getElementById('surf-code');
  const surfTitle = document.getElementById('surf-title');
  const surfStd = document.getElementById('surf-std');
  const surfStageImg = document.getElementById('surf-stage-img');
  const surfPhotoMat = document.getElementById('surf-photo-mat');
  const surfDwgKey = document.getElementById('surf-dwg-key');
  const surfDesc = document.getElementById('surf-desc');
  const surfM1 = document.getElementById('surf-m1');
  const surfM2 = document.getElementById('surf-m2');
  const surfM3 = document.getElementById('surf-m3');
  const surfM4 = document.getElementById('surf-m4');
  const surfPanelContent = document.getElementById('surf-panel-content');
  const surfSkeleton = document.getElementById('surf-skeleton');

  Object.values(surfData).forEach((item) => {
    const pre = new Image();
    pre.src = item.img;
  });

  let activeSurfKey = 'anodize';
  let surfTransitionToken = 0;

  surfTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-surf');
      const d = surfData[key];
      if (!d || key === activeSurfKey) return;
      activeSurfKey = key;
      const token = ++surfTransitionToken;

      surfTabs.forEach((t) => {
        t.classList.remove('bg-warm-ivory/70', 'border-l-industrial-orange');
        t.classList.add('bg-white', 'hover:bg-warm-ivory/40', 'border-l-transparent');
        const codeEl = t.querySelector('.surf-tab-code');
        if (codeEl) {
          codeEl.classList.remove('text-light-primary');
          codeEl.classList.add('text-light-on-surface-variant');
        }
        const arrowEl = t.querySelector('.surf-tab-arrow');
        if (arrowEl) {
          arrowEl.classList.remove('text-light-primary');
          arrowEl.classList.add('text-light-on-surface-variant');
        }
      });

      tab.classList.remove('bg-white', 'hover:bg-warm-ivory/40', 'border-l-transparent');
      tab.classList.add('bg-warm-ivory/70', 'border-l-industrial-orange');
      const activeCodeEl = tab.querySelector('.surf-tab-code');
      if (activeCodeEl) {
        activeCodeEl.classList.remove('text-light-on-surface-variant');
        activeCodeEl.classList.add('text-light-primary');
      }
      const activeArrowEl = tab.querySelector('.surf-tab-arrow');
      if (activeArrowEl) {
        activeArrowEl.classList.remove('text-light-on-surface-variant');
        activeArrowEl.classList.add('text-light-primary');
      }

      if (surfPanelContent) {
        surfPanelContent.classList.remove('surf-reveal-active');
        surfPanelContent.classList.add('surf-panel-exit');
      }

      setTimeout(() => {
        if (token !== surfTransitionToken) return;

        if (surfSkeleton) {
          surfSkeleton.classList.remove('hidden', 'surf-skeleton-active');
          void surfSkeleton.offsetWidth;
          surfSkeleton.classList.add('surf-skeleton-active');
        }

        cadDwgs.forEach((svg) => {
          svg.classList.toggle('hidden', svg.id !== `cad-dwg-${key}`);
        });

        if (surfDwgNo) surfDwgNo.textContent = d.dwg;
        if (surfCode) surfCode.textContent = d.code;
        if (surfTitle) surfTitle.textContent = d.title;
        if (surfStd) surfStd.textContent = d.std;
        if (surfPhotoMat) surfPhotoMat.textContent = d.photoMat;
        if (surfDwgKey) surfDwgKey.textContent = d.dwgKey;
        if (surfDesc) surfDesc.textContent = d.desc;
        if (surfM1) surfM1.textContent = d.m1;
        if (surfM2) surfM2.textContent = d.m2;
        if (surfM3) surfM3.textContent = d.m3;
        if (surfM4) surfM4.textContent = d.m4;

        const finishReveal = () => {
          if (token !== surfTransitionToken) return;
          if (surfSkeleton) {
            surfSkeleton.classList.add('hidden');
            surfSkeleton.classList.remove('surf-skeleton-active');
          }
          if (surfPanelContent) {
            surfPanelContent.classList.remove('surf-panel-exit');
            void surfPanelContent.offsetWidth;
            surfPanelContent.classList.add('surf-reveal-active');
          }
        };

        const minSweepDelay = new Promise((res) => setTimeout(res, 290));
        const imgReady = new Promise((res) => {
          if (!surfStageImg) {
            res();
            return;
          }
          surfStageImg.alt = d.alt;
          if (surfStageImg.getAttribute('src') === d.img && surfStageImg.complete) {
            res();
            return;
          }
          const onDone = () => {
            surfStageImg.removeEventListener('load', onDone);
            surfStageImg.removeEventListener('error', onDone);
            res();
          };
          surfStageImg.addEventListener('load', onDone);
          surfStageImg.addEventListener('error', onDone);
          surfStageImg.src = d.img;
          if (surfStageImg.complete) onDone();
        });

        Promise.all([minSweepDelay, imgReady]).then(finishReveal);
      }, 200);
    });
  });
});
