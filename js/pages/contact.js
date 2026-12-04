import { initPage } from '../main.js';
import { contactBranches } from '../../data/contact.js';

document.addEventListener('DOMContentLoaded', () => {
  initPage('contact');

  const rfqParam = new URLSearchParams(window.location.search).get('rfq');
  const messageNotes = document.getElementById('message-notes');
  if (rfqParam && messageNotes && !messageNotes.value) {
    messageNotes.value = `Yêu cầu RFQ: ${rfqParam}`;
  }

  // Branch Dropdown
  const branchBtn = document.getElementById('branch-dropdown-btn');
  const branchMenu = document.getElementById('branch-dropdown-menu');
  const branchArrow = document.getElementById('branch-dropdown-arrow');
  const branchText = document.getElementById('branch-dropdown-text');
  const branchInput = document.getElementById('branch-select');
  const branchOpts = document.querySelectorAll('.branch-opt');

  function closeBranchMenu() {
    if (!branchMenu || !branchBtn) return;
    branchMenu.classList.add('opacity-0', '-translate-y-1.5', 'scale-[0.99]');
    branchBtn.setAttribute('aria-expanded', 'false');
    if (branchArrow) branchArrow.classList.remove('rotate-180');
    setTimeout(() => {
      if (branchBtn.getAttribute('aria-expanded') === 'false') {
        branchMenu.classList.add('hidden');
      }
    }, 180);
  }

  function openBranchMenu() {
    if (!branchMenu || !branchBtn) return;
    branchMenu.classList.remove('hidden');
    branchBtn.setAttribute('aria-expanded', 'true');
    if (branchArrow) branchArrow.classList.add('rotate-180');
    requestAnimationFrame(() => {
      branchMenu.classList.remove('opacity-0', '-translate-y-1.5', 'scale-[0.99]');
    });
  }

  if (branchBtn && branchMenu) {
    branchBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = branchBtn.getAttribute('aria-expanded') === 'true';
      if (isOpen) closeBranchMenu();
      else openBranchMenu();
    });

    branchOpts.forEach((opt) => {
      opt.addEventListener('click', () => {
        const val = opt.getAttribute('data-value') || contactBranches[0].shortLabel;
        const lbl = opt.getAttribute('data-label') || opt.textContent.trim();
        if (branchInput) branchInput.value = val;
        if (branchText) branchText.textContent = lbl;
        branchOpts.forEach((o) => {
          o.setAttribute('aria-selected', 'false');
          o.classList.remove('bg-warm-ivory', 'font-medium');
          const chk = o.querySelector('.branch-check');
          if (chk) chk.classList.add('hidden');
        });
        opt.setAttribute('aria-selected', 'true');
        opt.classList.add('bg-warm-ivory', 'font-medium');
        const activeChk = opt.querySelector('.branch-check');
        if (activeChk) activeChk.classList.remove('hidden');
        closeBranchMenu();
      });
    });

    document.addEventListener('click', (e) => {
      if (!branchMenu.contains(e.target) && !branchBtn.contains(e.target)) {
        closeBranchMenu();
      }
    });
  }

  // Contact Form Submit Confirmation
  const contactForm = document.getElementById('contact-form');
  const contactConfirm = document.getElementById('contact-confirmation');
  const contactConfirmDesc = document.getElementById('contact-confirm-desc');
  const submitLabel = document.getElementById('contact-submit-label');

  if (contactForm && contactConfirm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const selectedBranch = branchInput ? branchInput.value : 'Hà Nội';
      if (contactConfirmDesc) {
        contactConfirmDesc.textContent = `Yêu cầu của bạn đã được chuyển tới chi nhánh ${selectedBranch}. Đội ngũ kỹ sư Hưng Việt sẽ liên hệ phản hồi trong thời gian sớm nhất.`;
      }
      contactConfirm.classList.remove('hidden');
      if (submitLabel) submitLabel.textContent = 'ĐÃ GỬI THÀNH CÔNG';
      contactConfirm.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  // Interactive Vietnam 2D Map Zoom
  const camera = document.getElementById('vn-map-camera');
  const zoomStatus = document.getElementById('map-zoom-status');
  const resetBtn = document.getElementById('map-reset-btn');
  const locButtons = document.querySelectorAll('.loc-item');
  const mapPins = document.querySelectorAll('.vn-pin');

  function resetMapZoom() {
    if (camera) camera.style.transform = 'translate(0%, 0%) scale(1)';
    if (zoomStatus) zoomStatus.textContent = 'TOÀN QUỐC (1.0x)';
    locButtons.forEach((btn) => {
      btn.classList.remove('border-industrial-orange', 'bg-graphite');
      btn.classList.add('border-steel-border-dark', 'bg-graphite-elevated');
    });
  }

  function zoomToLocation(locId) {
    const branch = contactBranches.find((b) => b.id === locId);
    const targetBtn = Array.from(locButtons).find((b) => b.getAttribute('data-loc') === locId);
    if (!targetBtn || !camera) return;

    const x = branch ? branch.x : parseFloat(targetBtn.getAttribute('data-x') || '50');
    const y = branch ? branch.y : parseFloat(targetBtn.getAttribute('data-y') || '50');
    const scale = branch ? branch.zoom : parseFloat(targetBtn.getAttribute('data-zoom') || '2.2');
    const label = branch ? branch.mapLabel : targetBtn.getAttribute('data-label') || 'ZOOM';

    const minT = 100 - 100 * scale;
    const tx = Math.max(minT, Math.min(0, 50 - x * scale));
    const ty = Math.max(minT, Math.min(0, 50 - y * scale));
    camera.style.transform = `translate(${tx}%, ${ty}%) scale(${scale})`;

    if (zoomStatus) zoomStatus.textContent = label;

    locButtons.forEach((btn) => {
      const isActive = btn.getAttribute('data-loc') === locId;
      btn.classList.toggle('border-industrial-orange', isActive);
      btn.classList.toggle('bg-graphite', isActive);
      btn.classList.toggle('border-steel-border-dark', !isActive);
      btn.classList.toggle('bg-graphite-elevated', !isActive);
    });
  }

  locButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const locId = btn.getAttribute('data-loc');
      if (locId) zoomToLocation(locId);
    });
  });

  mapPins.forEach((pin) => {
    pin.addEventListener('click', () => {
      const locId = pin.getAttribute('data-loc');
      if (locId) zoomToLocation(locId);
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', resetMapZoom);
  }
});
