import { initCommon, scrambleText } from '../main.js';
import { aboutMilestones } from '../data/about.js';

export function init() {
  initCommon();

  const prefersReducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const msBtns = document.querySelectorAll('.ms-btn');
  const msStageCard = document.getElementById('ms-stage-card');
  const msImg = document.getElementById('ms-img');
  const msImgOut = document.getElementById('ms-img-out');
  const msShutterWrap = document.getElementById('ms-shutter-wrap');
  const msCode = document.getElementById('ms-code');
  const msSlideTag = document.getElementById('ms-slide-tag');
  const msTitle = document.getElementById('ms-title');
  const msDesc = document.getElementById('ms-desc');
  const msArea = document.getElementById('ms-area');
  const msStaff = document.getElementById('ms-staff');
  const msFocus = document.getElementById('ms-focus');
  const msSlideCounter = document.getElementById('ms-slide-counter');
  const msSlideDots = document.getElementById('ms-slide-dots');
  const msSlidePrev = document.getElementById('ms-slide-prev');
  const msSlideNext = document.getElementById('ms-slide-next');
  const gearA = document.getElementById('timeline-gear-a');
  const gearB = document.getElementById('timeline-gear-b');
  const gearReadout = document.getElementById('ms-gear-readout');

  let currentYear = '2011-2014';
  let currentSlideIdx = 0;
  let shutterTimer = null;
  let autoSlideTimer = null;
  let isStageHovered = false;

  // Preload milestone images
  Object.values(aboutMilestones).forEach((ms) => {
    ms.slides.forEach((sl) => {
      const pre = new Image();
      pre.src = sl.img;
    });
  });

  function updateSlideDots(idx, total) {
    if (msSlideCounter) {
      msSlideCounter.textContent = `0${idx + 1} / 0${total}`;
    }
    if (msSlideDots) {
      const dots = msSlideDots.children;
      for (let i = 0; i < dots.length; i++) {
        if (i === idx) {
          dots[i].className = 'w-4 h-1.5 bg-industrial-orange rounded-full transition-all';
        } else {
          dots[i].className = 'w-1.5 h-1.5 bg-steel-gray/60 rounded-full transition-all';
        }
      }
    }
  }

  function applySlideContent(year, slideIdx, useShutter) {
    const data = aboutMilestones[year];
    if (!data) return;
    const slide = data.slides[slideIdx];
    if (!slide) return;

    updateSlideDots(slideIdx, data.slides.length);

    if (msImg) {
      if (prefersReducedMotion()) {
        if (msImgOut) {
          msImgOut.style.transition = 'none';
          msImgOut.style.opacity = '0';
        }
        msImg.src = slide.img;
        msImg.alt = slide.alt;
      } else if (!msShutterWrap || !useShutter) {
        const prevSrc = msImg.src;
        const quickImg = new Image();
        quickImg.onload = () => {
          if (currentYear !== year || currentSlideIdx !== slideIdx) return;
          if (msImgOut && prevSrc) {
            msImgOut.style.transition = 'none';
            msImgOut.src = prevSrc;
            msImgOut.style.opacity = '1';
            msImgOut.style.transform = 'scale(1)';
            void msImgOut.offsetWidth;
          }
          msImg.src = slide.img;
          msImg.alt = slide.alt;
          msImg.style.opacity = '1';
          msImg.style.transform = 'scale(1)';
          if (msImgOut && prevSrc) {
            requestAnimationFrame(() => {
              requestAnimationFrame(() => {
                msImgOut.style.transition =
                  'transform 1150ms cubic-bezier(0.22, 1, 0.36, 1), opacity 1050ms cubic-bezier(0.22, 1, 0.36, 1)';
                msImgOut.style.transform = 'scale(1.18)';
                msImgOut.style.opacity = '0';
              });
            });
          }
        };
        quickImg.onerror = () => {
          if (currentYear !== year || currentSlideIdx !== slideIdx) return;
          msImg.src = slide.img;
          msImg.alt = slide.alt;
        };
        quickImg.src = slide.img;
      } else {
        if (msImgOut) {
          msImgOut.style.transition = 'none';
          msImgOut.style.opacity = '0';
        }
        if (shutterTimer) {
          clearTimeout(shutterTimer);
          shutterTimer = null;
        }
        let imageReady = false;
        let shutterClosed = false;

        const revealNewScene = () => {
          if (currentYear !== year || currentSlideIdx !== slideIdx || !imageReady || !shutterClosed) return;
          msImg.src = slide.img;
          msImg.alt = slide.alt;
          msImg.style.transform = 'scale(1.03)';
          shutterTimer = setTimeout(() => {
            if (currentYear !== year) return;
            msShutterWrap.classList.remove('is-closed');
            requestAnimationFrame(() => {
              msImg.style.transform = 'scale(1)';
            });
          }, 110);
        };

        const nextImg = new Image();
        nextImg.onload = () => {
          imageReady = true;
          revealNewScene();
        };
        nextImg.onerror = () => {
          imageReady = true;
          revealNewScene();
        };
        nextImg.src = slide.img;

        msShutterWrap.classList.add('is-closed');
        shutterTimer = setTimeout(() => {
          shutterClosed = true;
          revealNewScene();
        }, 580);
      }
    }

    scrambleText(msSlideTag, slide.tag, 380);
    if (msTitle) msTitle.textContent = slide.title;
    if (msDesc) msDesc.textContent = slide.desc;
  }

  function restartAutoSlide() {
    if (autoSlideTimer) {
      clearInterval(autoSlideTimer);
      autoSlideTimer = null;
    }
    if (prefersReducedMotion()) return;
    autoSlideTimer = setInterval(() => {
      if (isStageHovered) return;
      const data = aboutMilestones[currentYear];
      if (!data) return;
      currentSlideIdx = (currentSlideIdx + 1) % data.slides.length;
      applySlideContent(currentYear, currentSlideIdx, false);
    }, 3000);
  }

  if (msStageCard) {
    msStageCard.addEventListener('mouseenter', () => {
      isStageHovered = true;
    });
    msStageCard.addEventListener('mouseleave', () => {
      isStageHovered = false;
    });
    msStageCard.addEventListener('focusin', () => {
      isStageHovered = true;
    });
    msStageCard.addEventListener('focusout', () => {
      isStageHovered = false;
    });
  }

  if (msSlidePrev) {
    msSlidePrev.addEventListener('click', () => {
      const data = aboutMilestones[currentYear];
      if (!data) return;
      currentSlideIdx = (currentSlideIdx - 1 + data.slides.length) % data.slides.length;
      applySlideContent(currentYear, currentSlideIdx, false);
      restartAutoSlide();
    });
  }

  if (msSlideNext) {
    msSlideNext.addEventListener('click', () => {
      const data = aboutMilestones[currentYear];
      if (!data) return;
      currentSlideIdx = (currentSlideIdx + 1) % data.slides.length;
      applySlideContent(currentYear, currentSlideIdx, false);
      restartAutoSlide();
    });
  }

  msBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const year = btn.getAttribute('data-year');
      const angle = parseFloat(btn.getAttribute('data-angle') || '0');
      const stage = btn.getAttribute('data-stage') || '01';
      const data = aboutMilestones[year];
      if (!data || year === currentYear) return;
      currentYear = year;
      currentSlideIdx = 0;

      if (gearA) gearA.style.transform = `rotate(${angle}deg)`;
      if (gearB) gearB.style.transform = `rotate(${-angle * 1.25}deg)`;
      if (gearReadout) {
        gearReadout.textContent = `STAGE ${stage} // ${
          year === '2025-nay' ? '2025 – NAY' : year.replace('-', ' – ')
        }`;
      }

      msBtns.forEach((b) => {
        b.setAttribute('aria-selected', 'false');
        b.classList.remove('bg-graphite-elevated', 'border-2', 'border-industrial-orange');
        b.classList.add('bg-graphite-elevated/75', 'border', 'border-steel-border-dark');
        const tag = b.querySelector('.font-mono');
        if (tag) {
          tag.classList.remove('text-dark-primary');
          tag.classList.add('text-dark-on-surface-variant');
        }
      });

      btn.setAttribute('aria-selected', 'true');
      btn.classList.add('bg-graphite-elevated', 'border-2', 'border-industrial-orange');
      btn.classList.remove('bg-graphite-elevated/75', 'border', 'border-steel-border-dark');
      const activeTag = btn.querySelector('.font-mono');
      if (activeTag) {
        activeTag.classList.add('text-dark-primary');
        activeTag.classList.remove('text-dark-on-surface-variant');
      }

      applySlideContent(year, 0, true);
      scrambleText(msCode, data.code, 420);
      scrambleText(msArea, data.area, 340);
      scrambleText(msStaff, data.staff, 360);
      scrambleText(msFocus, data.focus, 400);
      restartAutoSlide();
    });
  });

  restartAutoSlide();
}
