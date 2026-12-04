import { initPage } from '../main.js';
import { sectorData } from '../../data/products.js';

document.addEventListener('DOMContentLoaded', () => {
  initPage('products');

  const sectorTabs = document.querySelectorAll('.sector-tab');
  const chamberShutter = document.getElementById('chamber-shutter');
  const consoleStatus = document.getElementById('console-status');
  const sectorImg = document.getElementById('sector-img');
  const sectorBadge = document.getElementById('sector-badge');
  const sectorTol = document.getElementById('sector-tolerance');
  const sectorTitle = document.getElementById('sector-title');
  const sectorDesc = document.getElementById('sector-desc');
  const sectorEquip = document.getElementById('sector-equip');
  const sectorMoq = document.getElementById('sector-moq');
  const sectorQa = document.getElementById('sector-qa');
  const sectorIndustry = document.getElementById('sector-industry');
  const sectorLeadtime = document.getElementById('sector-leadtime');

  const jboxBtns = document.querySelectorAll('[data-jbox-btn]');
  const juncGear1 = document.getElementById('junc-gear-1');
  const juncGear2 = document.getElementById('junc-gear-2');
  const juncGear3 = document.getElementById('junc-gear-3');
  const juncGear4 = document.getElementById('junc-gear-4');
  const pistonRods = [
    document.getElementById('piston-rod-1'),
    document.getElementById('piston-rod-2'),
    document.getElementById('piston-rod-3'),
  ];
  const pistonSparks = [
    document.getElementById('piston-spark-1'),
    document.getElementById('piston-spark-2'),
    document.getElementById('piston-spark-3'),
  ];

  function alignConduitWires() {
    const bay = document.getElementById('conduit-middle-bay');
    const svg = document.getElementById('conduit-wires-svg');
    const jbox = document.getElementById('jbox-panel');
    if (!bay || !svg || !jbox) return;
    const bayRect = bay.getBoundingClientRect();
    if (bayRect.width === 0 || bayRect.height === 0) return;

    const W = bayRect.width;
    const H = bayRect.height;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);

    const jboxRect = jbox.getBoundingClientRect();
    const boxLeft = Math.round((jboxRect.left - bayRect.left) * 10) / 10;
    const btnArray = Array.from(jboxBtns);
    const tabArray = Array.from(sectorTabs);
    const count = Math.min(4, tabArray.length, btnArray.length);
    if (count === 0) return;

    const midX2 = Math.max(18, Math.round(boxLeft * 0.78));

    for (let i = 0; i < count; i++) {
      const tRect = tabArray[i].getBoundingClientRect();
      const bRect = btnArray[i].getBoundingClientRect();
      const tabY = Math.round((tRect.top + tRect.height / 2 - bayRect.top) * 10) / 10;
      const btnY = Math.round((bRect.top + bRect.height / 2 - bayRect.top) * 10) / 10;

      const bendX = Math.max(8, Math.round(boxLeft * (0.22 + i * 0.09)));
      const wire = document.getElementById(`conduit-wire-${i}`);
      const dot = document.getElementById(`conduit-dot-${i}`);
      const socket = document.getElementById(`conduit-socket-${i}`);
      if (wire) {
        wire.setAttribute('d', `M 0 ${tabY} L ${bendX} ${tabY} L ${midX2} ${btnY} L ${boxLeft} ${btnY}`);
      }
      if (dot) {
        dot.setAttribute('cx', '0');
        dot.setAttribute('cy', String(tabY));
      }
      if (socket) {
        socket.setAttribute('cx', String(boxLeft));
        socket.setAttribute('cy', String(btnY));
      }
    }
  }

  alignConduitWires();
  window.addEventListener('load', alignConduitWires);
  window.addEventListener('resize', alignConduitWires);

  let gearAngle = 0;
  let sectorGearTimer = null;
  let sectorPistonTimer = null;
  let pistonStaggerTimers = [];
  let sectorShutterTimer = null;
  let sectorCloseTimer = null;
  let sectorOpenTimer = null;

  Object.values(sectorData).forEach((item) => {
    const preload = new Image();
    preload.src = item.img;
  });

  function applySectorData(info) {
    if (sectorImg) {
      sectorImg.src = info.img;
      sectorImg.alt = info.alt;
    }
    if (sectorBadge) sectorBadge.textContent = info.badge;
    if (sectorTol) sectorTol.textContent = info.tolerance;
    if (sectorTitle) sectorTitle.textContent = info.title;
    if (sectorDesc) sectorDesc.textContent = info.desc;
    if (sectorEquip) sectorEquip.textContent = info.equip;
    if (sectorMoq) sectorMoq.textContent = info.moq;
    if (sectorQa) sectorQa.textContent = info.qa;
    if (sectorIndustry) sectorIndustry.textContent = info.industry;
    if (sectorLeadtime) {
      const spanText = sectorLeadtime.querySelector('span:last-child');
      if (spanText) spanText.textContent = info.leadtime;
    }
  }

  function openChamberAfterImageReady() {
    if (sectorImg) sectorImg.classList.remove('is-zooming-out');
    if (chamberShutter) chamberShutter.classList.remove('is-closed');
    if (consoleStatus) {
      const statusText = consoleStatus.querySelector('span:last-child');
      if (statusText) statusText.textContent = 'ENGAGED';
    }
  }

  sectorTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      if (tab.getAttribute('aria-selected') === 'true') return;
      const key = tab.getAttribute('data-sector');
      const info = sectorData[key];
      if (!info) return;

      sectorTabs.forEach((t) => {
        t.setAttribute('aria-selected', 'false');
        t.classList.remove('bg-graphite', 'text-warm-ivory', 'border-2', 'border-industrial-orange', 'shadow-lg');
        t.classList.add('bg-light-surface-container', 'text-graphite', 'border', 'border-steel-border');

        const code = t.querySelector('.sector-code');
        if (code) {
          code.classList.remove('text-dark-primary');
          code.classList.add('text-light-primary');
        }

        const iconBox = t.querySelector('.sector-icon-box');
        if (iconBox) {
          iconBox.classList.remove('bg-industrial-orange', 'text-graphite');
          iconBox.classList.add('bg-warm-ivory', 'border', 'border-steel-border', 'text-light-primary');
        }

        const led = t.querySelector('.sector-led');
        if (led) {
          led.classList.remove('sector-led-active');
          led.classList.add('bg-steel-border');
        }

        const arrow = t.querySelector('.sector-arrow');
        if (arrow) {
          arrow.classList.remove('text-dark-primary');
          arrow.classList.add('text-steel-gray');
        }
      });

      tab.setAttribute('aria-selected', 'true');
      tab.classList.add('bg-graphite', 'text-warm-ivory', 'border-2', 'border-industrial-orange', 'shadow-lg');
      tab.classList.remove('bg-light-surface-container', 'text-graphite', 'border', 'border-steel-border');

      const activeCode = tab.querySelector('.sector-code');
      if (activeCode) {
        activeCode.classList.add('text-dark-primary');
        activeCode.classList.remove('text-light-primary');
      }

      const activeIconBox = tab.querySelector('.sector-icon-box');
      if (activeIconBox) {
        activeIconBox.classList.add('bg-industrial-orange', 'text-graphite');
        activeIconBox.classList.remove('bg-warm-ivory', 'border', 'border-steel-border', 'text-light-primary');
      }

      const activeLed = tab.querySelector('.sector-led');
      if (activeLed) {
        activeLed.classList.add('sector-led-active');
        activeLed.classList.remove('bg-steel-border');
      }

      const activeArrow = tab.querySelector('.sector-arrow');
      if (activeArrow) {
        activeArrow.classList.add('text-dark-primary');
        activeArrow.classList.remove('text-steel-gray');
      }

      clearTimeout(sectorGearTimer);
      clearTimeout(sectorPistonTimer);
      pistonStaggerTimers.forEach((id) => clearTimeout(id));
      pistonStaggerTimers = [];
      clearTimeout(sectorShutterTimer);
      clearTimeout(sectorCloseTimer);
      clearTimeout(sectorOpenTimer);

      jboxBtns.forEach((btn) => {
        const isMatch = btn.getAttribute('data-jbox-btn') === key;
        btn.classList.toggle('is-lit', isMatch);
        btn.classList.toggle('text-dark-on-surface-variant', !isMatch);
      });

      if (sectorImg) sectorImg.classList.add('is-zooming-out');

      if (consoleStatus) {
        const statusText = consoleStatus.querySelector('span:last-child');
        if (statusText) statusText.textContent = 'SIGNAL...';
      }

      sectorGearTimer = setTimeout(() => {
        gearAngle += 180;
        if (juncGear1) juncGear1.style.transform = `rotate(${gearAngle}deg)`;
        if (juncGear2) juncGear2.style.transform = `rotate(${-gearAngle * 1.25}deg)`;
        if (juncGear3) juncGear3.style.transform = `rotate(${gearAngle * 1.5}deg)`;
        if (juncGear4) juncGear4.style.transform = `rotate(${-gearAngle * 1.65}deg)`;

        if (consoleStatus) {
          const statusText = consoleStatus.querySelector('span:last-child');
          if (statusText) statusText.textContent = 'GEARS...';
        }
      }, 140);

      sectorPistonTimer = setTimeout(() => {
        pistonRods.forEach((rod, idx) => {
          const spark = pistonSparks[idx];
          if (rod) rod.classList.remove('is-firing');
          if (spark) spark.classList.remove('is-firing');
          const tId = setTimeout(() => {
            if (rod) {
              void rod.getBoundingClientRect();
              rod.classList.add('is-firing');
            }
            if (spark) {
              void spark.getBoundingClientRect();
              spark.classList.add('is-firing');
            }
          }, idx * 95);
          pistonStaggerTimers.push(tId);
        });

        if (consoleStatus) {
          const statusText = consoleStatus.querySelector('span:last-child');
          if (statusText) statusText.textContent = 'IGNITION...';
        }
      }, 240);

      sectorShutterTimer = setTimeout(() => {
        if (chamberShutter) {
          chamberShutter.classList.add('is-closed');
          sectorCloseTimer = setTimeout(() => {
            applySectorData(info);
            const finishSwap = () => {
              sectorOpenTimer = setTimeout(openChamberAfterImageReady, 80);
            };
            if (sectorImg && typeof sectorImg.decode === 'function') {
              sectorImg.decode().then(finishSwap).catch(finishSwap);
            } else {
              finishSwap();
            }
          }, 390);
        } else {
          applySectorData(info);
          openChamberAfterImageReady();
        }
      }, 320);
    });
  });

  // Product Category Filter
  const filterBtns = document.querySelectorAll('.prod-filter');
  const prodCards = document.querySelectorAll('.prod-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => {
        b.classList.remove('bg-industrial-orange', 'text-graphite', 'shadow-md');
        b.classList.add('bg-graphite-elevated', 'border', 'border-steel-border-dark', 'text-dark-on-surface-variant');
        const countBadge = b.querySelector('span:last-child');
        if (countBadge) countBadge.classList.remove('text-warm-ivory');
      });
      btn.classList.add('bg-industrial-orange', 'text-graphite', 'shadow-md');
      btn.classList.remove('bg-graphite-elevated', 'border', 'border-steel-border-dark', 'text-dark-on-surface-variant');
      const activeCountBadge = btn.querySelector('span:last-child');
      if (activeCountBadge) activeCountBadge.classList.add('text-warm-ivory');

      prodCards.forEach((card) => {
        const cat = card.getAttribute('data-category');
        card.classList.remove('card-reveal');
        if (filter === 'all' || cat === filter) {
          card.classList.remove('hidden');
          void card.offsetWidth;
          card.classList.add('card-reveal');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // Quote Trigger -> Navigate to Contact Form with prefilled RFQ item
  const quoteTriggers = document.querySelectorAll('.quote-trigger');

  quoteTriggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const prodName = btn.getAttribute('data-quote') || '';
      const query = prodName ? `?rfq=${encodeURIComponent(prodName)}` : '';
      window.location.href = `./contact.html${query}#form-lien-he`;
    });
  });

  // Sync Vertical Material Marquee Track Heights
  function syncMaterialMarquee() {
    document.querySelectorAll('.mat-marquee-track').forEach((track) => {
      const firstGroup = track.firstElementChild;
      if (!firstGroup) return;
      const h = firstGroup.getBoundingClientRect().height;
      if (h > 0) {
        track.style.setProperty('--marquee-shift', `-${Math.round(h)}px`);
      }
    });
  }

  syncMaterialMarquee();
  window.addEventListener('load', syncMaterialMarquee);
  window.addEventListener('resize', syncMaterialMarquee);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncMaterialMarquee);
  }
});
