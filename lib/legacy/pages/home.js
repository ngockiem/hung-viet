import { initCommon, scrambleText } from '../main.js';
import { homeMaterials } from '../data/home.js';
import { initHome3D } from './home-3d.js';

export function init() {
  initCommon();

  const prefersReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Interactive Material Switcher + Crossfade + Scramble
  const matBtns = document.querySelectorAll('.mat-btn');
  const matImg = document.getElementById('mat-preview-img');
  const matImgOut = document.getElementById('mat-preview-img-out');
  const matCode = document.getElementById('mat-preview-code');
  const matFinish = document.getElementById('mat-finish');
  const matTensile = document.getElementById('mat-tensile');
  const matTensileBar = document.getElementById('mat-tensile-bar');
  const matHardness = document.getElementById('mat-hardness');
  const matCorrosion = document.getElementById('mat-corrosion');
  const matApp = document.getElementById('mat-app');

  let currentMatKey = 'anodized';

  Object.values(homeMaterials).forEach((item) => {
    const pre = new Image();
    pre.src = item.img;
  });

  matBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-mat');
      const data = homeMaterials[key];
      if (!data || key === currentMatKey) return;
      currentMatKey = key;

      matBtns.forEach((b) => {
        b.setAttribute('aria-selected', 'false');
        b.classList.remove('bg-graphite-elevated', 'border-2', 'border-industrial-orange');
        b.classList.add('bg-graphite-elevated/60', 'border', 'border-steel-border-dark');
        const tag = b.querySelector('.font-mono');
        if (tag) {
          tag.classList.remove('text-dark-primary');
          tag.classList.add('text-dark-on-surface-variant');
        }
      });

      btn.setAttribute('aria-selected', 'true');
      btn.classList.add('bg-graphite-elevated', 'border-2', 'border-industrial-orange');
      btn.classList.remove('bg-graphite-elevated/60', 'border', 'border-steel-border-dark');
      const activeTag = btn.querySelector('.font-mono');
      if (activeTag) {
        activeTag.classList.add('text-dark-primary');
        activeTag.classList.remove('text-dark-on-surface-variant');
      }

      if (matImg) {
        if (prefersReduced()) {
          if (matImgOut) {
            matImgOut.style.transition = 'none';
            matImgOut.style.opacity = '0';
          }
          matImg.src = data.img;
          matImg.alt = data.alt;
        } else {
          const prevSrc = matImg.src;
          const nextImg = new Image();
          nextImg.onload = () => {
            if (currentMatKey !== key) return;
            if (matImgOut && prevSrc) {
              matImgOut.style.transition = 'none';
              matImgOut.src = prevSrc;
              matImgOut.style.opacity = '1';
              matImgOut.style.transform = 'scale(1)';
              void matImgOut.offsetWidth;
            }
            matImg.src = data.img;
            matImg.alt = data.alt;
            matImg.style.opacity = '1';
            matImg.style.transform = 'scale(1)';
            if (matImgOut && prevSrc) {
              requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                  matImgOut.style.transition =
                    'transform 1150ms cubic-bezier(0.22, 1, 0.36, 1), opacity 1050ms cubic-bezier(0.22, 1, 0.36, 1)';
                  matImgOut.style.transform = 'scale(1.18)';
                  matImgOut.style.opacity = '0';
                });
              });
            }
          };
          nextImg.onerror = () => {
            if (currentMatKey !== key) return;
            matImg.src = data.img;
            matImg.alt = data.alt;
          };
          nextImg.src = data.img;
        }
      }

      scrambleText(matCode, data.code, 420);
      scrambleText(matFinish, data.finish, 480);
      scrambleText(matTensile, data.tensile, 360);
      if (matTensileBar) matTensileBar.style.width = data.tensilePct;
      scrambleText(matHardness, data.hardness, 380);
      scrambleText(matCorrosion, data.corrosion, 340);
      scrambleText(matApp, data.app, 420);
    });
  });

  // Technical Counters
  const counterSection = document.getElementById('tech-counters');
  if (counterSection && !prefersReduced() && 'IntersectionObserver' in window) {
    let counted = false;
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !counted) {
            counted = true;
            document.querySelectorAll('.counter-val').forEach((el) => {
              const target = parseFloat(el.getAttribute('data-target') || '0');
              const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
              const duration = 1200;
              const start = performance.now();
              function step(now) {
                const progress = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                const val = target * eased;
                el.textContent = decimals > 0 ? val.toFixed(decimals) : String(Math.round(val));
                if (progress < 1) requestAnimationFrame(step);
              }
              requestAnimationFrame(step);
            });
            counterObserver.unobserve(counterSection);
          }
        });
      },
      { threshold: 0.3 }
    );
    counterObserver.observe(counterSection);
  }

  // About 4-Slide Carousel + Slant Axis Animation
  const aboutSlides = document.querySelectorAll('.about-slide');
  const steelPills = document.querySelectorAll('.steel-pill');
  let currentSlide = 0;

  function setAboutSlide(index) {
    if (!aboutSlides.length || !steelPills.length) return;
    const prev = currentSlide;
    currentSlide = (index + aboutSlides.length) % aboutSlides.length;

    aboutSlides.forEach((slide, i) => {
      slide.classList.remove('is-active', 'is-exiting');
      if (i === currentSlide) {
        slide.classList.add('is-active');
      } else if (i === prev && prev !== currentSlide) {
        slide.classList.add('is-exiting');
      }
    });

    steelPills.forEach((pill, i) => {
      const active = i === currentSlide;
      pill.setAttribute('aria-selected', String(active));
      const val = pill.querySelector('.font-display');
      const label = pill.querySelector('.font-body');
      const num = pill.querySelector('.font-mono');
      if (active) {
        pill.classList.add('border-2', 'border-industrial-orange', 'shadow-xl', 'lg:-translate-x-2');
        pill.classList.remove('border', 'border-steel-border-dark', 'shadow-lg');
        if (val) {
          val.classList.add('text-dark-primary');
          val.classList.remove('text-warm-ivory');
        }
        if (label) {
          label.classList.add('text-warm-ivory');
          label.classList.remove('text-dark-on-surface-variant');
        }
        if (num) {
          num.classList.add('text-dark-primary');
          num.classList.remove('text-dark-on-surface-variant');
        }
      } else {
        pill.classList.remove('border-2', 'border-industrial-orange', 'shadow-xl', 'lg:-translate-x-2');
        pill.classList.add('border', 'border-steel-border-dark', 'shadow-lg');
        if (val) {
          val.classList.remove('text-dark-primary');
          val.classList.add('text-warm-ivory');
        }
        if (label) {
          label.classList.remove('text-warm-ivory');
          label.classList.add('text-dark-on-surface-variant');
        }
        if (num) {
          num.classList.remove('text-dark-primary');
          num.classList.add('text-dark-on-surface-variant');
        }
      }
    });
  }

  const slantContainer = document.getElementById('about-slant-container');
  const slantStage = document.getElementById('slant-axis-stage');
  const partTop = document.getElementById('slant-part-top');
  const partBottom = document.getElementById('slant-part-bottom');
  const slantSpark = document.getElementById('slant-spark');

  function syncSlantAngle() {
    if (!slantContainer || !slantStage) return;
    const rect = slantContainer.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dx = rect.width * 0.22;
    const dy = rect.height;
    const deg = Math.atan2(dx, dy) * (180 / Math.PI);
    const len = Math.hypot(dx, dy);
    slantStage.style.height = `${Math.round(len)}px`;
    slantStage.style.transform = `translate(-50%, -50%) rotate(${deg.toFixed(2)}deg)`;
  }

  syncSlantAngle();
  window.addEventListener('resize', syncSlantAngle);

  if (!prefersReduced() && partTop && partBottom) {
    let leg = 'converge';
    let legStart = performance.now();
    const legDuration = 3400;
    const strokeDist = 72;

    function animateSlantParts(now) {
      const elapsed = now - legStart;
      const p = Math.min(elapsed / legDuration, 1);
      const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;

      if (leg === 'converge') {
        const offset = strokeDist * (1 - eased);
        partTop.style.transform = `translateY(${(-offset).toFixed(1)}px)`;
        partBottom.style.transform = `translateY(${offset.toFixed(1)}px)`;
      } else {
        const offset = strokeDist * eased;
        partTop.style.transform = `translateY(${(-offset).toFixed(1)}px)`;
        partBottom.style.transform = `translateY(${offset.toFixed(1)}px)`;
      }

      if (p >= 1) {
        if (leg === 'converge' && slantSpark) {
          slantSpark.classList.remove('opacity-0');
          setTimeout(() => slantSpark.classList.add('opacity-0'), 420);
        }
        setAboutSlide(currentSlide + 1);
        leg = leg === 'converge' ? 'diverge' : 'converge';
        legStart = now;
      }
      requestAnimationFrame(animateSlantParts);
    }
    requestAnimationFrame(animateSlantParts);
  }

  steelPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const idx = parseInt(pill.getAttribute('data-slide-target') || '0', 10);
      setAboutSlide(idx);
    });
  });

  // Start Three.js scenes
  initHome3D();
}
