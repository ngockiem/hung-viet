import { initPage } from '../main.js';
import { procSteps } from '../../data/process.js';

document.addEventListener('DOMContentLoaded', () => {
  initPage('process');

  Object.values(procSteps).forEach((step) => {
    const preloadImg = new Image();
    preloadImg.src = step.img;
  });

  let currentProcStep = 1;
  const flowSvgNodes = document.querySelectorAll('.flow-svg-node');
  const flowMobileBtns = document.querySelectorAll('.flow-mobile-btn');
  const procDetailInner = document.getElementById('proc-detail-inner');
  const procStepImg = document.getElementById('proc-step-img');
  const procImgSkeleton = document.getElementById('proc-img-skeleton');
  const procStepTag = document.getElementById('proc-step-tag');
  const procStepTitle = document.getElementById('proc-step-title');
  const procStepDesc = document.getElementById('proc-step-desc');
  const procStepDoc = document.getElementById('proc-step-doc');
  const procStepGate = document.getElementById('proc-step-gate');

  function hideSkeletonAndShowImg() {
    if (procStepImg) procStepImg.classList.remove('opacity-0');
    if (procImgSkeleton) {
      procImgSkeleton.classList.add('opacity-0', 'pointer-events-none');
    }
  }

  if (procStepImg) {
    procStepImg.addEventListener('load', hideSkeletonAndShowImg);
    procStepImg.addEventListener('error', hideSkeletonAndShowImg);
  }

  function selectProcessStep(stepId) {
    const nextStep = Number(stepId);
    const s = procSteps[nextStep];
    if (!s) return;

    const slideClass = nextStep >= currentProcStep ? 'step-slide-right' : 'step-slide-left';
    currentProcStep = nextStep;

    flowSvgNodes.forEach((node) => {
      const isActive = node.getAttribute('data-step-node') === String(nextStep);
      const circle = node.querySelector('.flow-circle');
      const num = node.querySelector('.flow-num');
      const pulse = node.querySelector('.flow-pulse');
      const connector = node.querySelector('.flow-connector');
      const connectorDot = node.querySelector('.flow-connector-dot');
      if (circle) {
        circle.setAttribute('fill', isActive ? '#171C1A' : '#FFFFFF');
        circle.setAttribute('stroke', isActive ? '#F26A38' : '#87918A');
        circle.setAttribute('stroke-width', isActive ? '2.5' : '2');
      }
      if (num) {
        num.setAttribute('fill', isActive ? '#F1F0EA' : '#171C1A');
      }
      if (pulse) pulse.classList.toggle('hidden', !isActive);
      if (connector) connector.classList.toggle('hidden', !isActive);
      if (connectorDot) connectorDot.classList.toggle('hidden', !isActive);
    });

    flowMobileBtns.forEach((btn) => {
      const isActive = btn.getAttribute('data-step') === String(nextStep);
      const circleEl = btn.querySelector('.flow-mobile-circle');
      if (isActive) {
        btn.classList.remove('border-steel-border', 'bg-white');
        btn.classList.add('border-industrial-orange', 'bg-warm-ivory/60');
        if (circleEl) {
          circleEl.classList.remove('bg-white', 'text-graphite', 'border-steel-border');
          circleEl.classList.add('bg-graphite', 'text-warm-ivory', 'border-2', 'border-industrial-orange');
        }
      } else {
        btn.classList.remove('border-industrial-orange', 'bg-warm-ivory/60');
        btn.classList.add('border-steel-border', 'bg-white');
        if (circleEl) {
          circleEl.classList.remove('bg-graphite', 'text-warm-ivory', 'border-2', 'border-industrial-orange');
          circleEl.classList.add('bg-white', 'text-graphite', 'border', 'border-steel-border');
        }
      }
    });

    if (procStepImg) {
      if (procImgSkeleton) procImgSkeleton.classList.remove('opacity-0');
      procStepImg.classList.add('opacity-0');
      procStepImg.src = s.img;
      procStepImg.alt = s.imgAlt;
      if (procStepImg.complete && procStepImg.naturalWidth > 0) {
        requestAnimationFrame(() => {
          setTimeout(hideSkeletonAndShowImg, 140);
        });
      }
    }

    if (procStepTag) procStepTag.textContent = s.tag;
    if (procStepTitle) procStepTitle.textContent = s.title;
    if (procStepDesc) procStepDesc.textContent = s.desc;
    if (procStepDoc) procStepDoc.textContent = s.doc;
    if (procStepGate) procStepGate.textContent = s.gate;

    if (procDetailInner) {
      procDetailInner.classList.remove('step-slide-right', 'step-slide-left');
      void procDetailInner.offsetWidth;
      procDetailInner.classList.add(slideClass);
    }
  }

  flowSvgNodes.forEach((node) => {
    node.addEventListener('click', () => selectProcessStep(node.getAttribute('data-step-node')));
  });
  flowMobileBtns.forEach((btn) => {
    btn.addEventListener('click', () => selectProcessStep(btn.getAttribute('data-step')));
  });
});
