import { initPage } from '../main.js';
import { plantData } from '../../data/capabilities.js';

document.addEventListener('DOMContentLoaded', () => {
  initPage('capabilities');

  // Interactive Family-Tree Network & Technical Blueprint Live Flow Switcher
  const plantTabs = document.querySelectorAll('.plant-tab');
  const treeBranches = document.querySelectorAll('.tree-branch');
  const plantFlowSvgs = document.querySelectorAll('.plant-flow-svg');
  const plantTag = document.getElementById('plant-blueprint-tag');
  const plantTitle = document.getElementById('plant-blueprint-title');
  const plantCert = document.getElementById('plant-cert');
  const plantScale = document.getElementById('plant-scale');
  const plantScope = document.getElementById('plant-scope');
  const plantStd = document.getElementById('plant-std');
  const plantOutput = document.getElementById('plant-output');

  plantTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-plant');
      const info = plantData[key];
      if (!info) return;

      plantTabs.forEach((t) => {
        const isMatch = t === tab;
        t.setAttribute('aria-selected', String(isMatch));
        const dot = t.querySelector('.plant-dot');
        const icon = t.querySelector('.plant-icon');
        if (isMatch) {
          t.classList.add('bg-white', 'border-2', 'border-industrial-orange', 'shadow-lg');
          t.classList.remove('bg-light-surface-container', 'border', 'border-steel-border');
          if (dot) {
            dot.classList.add('bg-industrial-orange');
            dot.classList.remove('bg-steel-gray');
          }
          if (icon) {
            icon.classList.add('text-light-primary');
            icon.classList.remove('text-steel-gray');
          }
        } else {
          t.classList.remove('bg-white', 'border-2', 'border-industrial-orange', 'shadow-lg');
          t.classList.add('bg-light-surface-container', 'border', 'border-steel-border');
          if (dot) {
            dot.classList.remove('bg-industrial-orange');
            dot.classList.add('bg-steel-gray');
          }
          if (icon) {
            icon.classList.remove('text-light-primary');
            icon.classList.add('text-steel-gray');
          }
        }
      });

      treeBranches.forEach((br) => {
        br.classList.toggle('hidden', br.getAttribute('data-branch') !== key);
      });

      plantFlowSvgs.forEach((svg) => {
        svg.classList.toggle('hidden', svg.id !== `flow-svg-${key}`);
      });

      if (plantTag) plantTag.textContent = info.tag;
      if (plantTitle) plantTitle.textContent = info.title;
      if (plantCert) plantCert.textContent = info.cert;
      if (plantScale) plantScale.textContent = info.scale;
      if (plantScope) plantScope.textContent = info.scope;
      if (plantStd) plantStd.textContent = info.std;
      if (plantOutput) plantOutput.textContent = info.output;
    });
  });

  // Machine Park Filter
  const machFilters = document.querySelectorAll('.mach-filter');
  const machCards = document.querySelectorAll('.mach-card');

  machFilters.forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.getAttribute('data-mfilter');
      machFilters.forEach((b) => {
        b.classList.remove('bg-industrial-orange', 'text-graphite', 'font-semibold');
        b.classList.add('bg-graphite-elevated', 'border', 'border-steel-border-dark', 'text-dark-on-surface-variant');
      });
      btn.classList.add('bg-industrial-orange', 'text-graphite', 'font-semibold');
      btn.classList.remove('bg-graphite-elevated', 'border', 'border-steel-border-dark', 'text-dark-on-surface-variant');

      machCards.forEach((card) => {
        const cat = card.getAttribute('data-mcat');
        card.classList.remove('card-reveal');
        if (f === 'all' || cat === f) {
          card.classList.remove('hidden');
          void card.offsetWidth;
          card.classList.add('card-reveal');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
});
