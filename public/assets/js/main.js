/**
 * main.js
 * Core JavaScript: counters, FAQ accordion, form validation, AOS init, misc enhancements
 */

(function () {
  'use strict';

  /* ── AOS Init ─────────────────────────────────────────── */
  function initAOS() {
    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 600,
        once: true,
        offset: 30,
        easing: 'ease-out-cubic',
        disable: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      });
      setTimeout(() => AOS.refreshHard(), 100);
      window.addEventListener('load', () => {
        if (typeof AOS !== 'undefined') AOS.refreshHard();
      });
    }
  }

  /* ── Stats Counter ────────────────────────────────────── */
  function animateCounter(el, target, duration, suffix, decimals) {
    const start    = performance.now();
    const isFloat  = decimals > 0;

    function step(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out quad
      const ease     = 1 - Math.pow(1 - progress, 3);
      const value    = target * ease;

      el.textContent = isFloat
        ? value.toFixed(decimals) + suffix
        : Math.round(value) + suffix;

      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function initCounters() {
    const counters = document.querySelectorAll('[data-counter]');
    if (!counters.length) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function startCounting(el) {
      if (el.dataset.counted === 'true') return;
      el.dataset.counted = 'true';

      const target   = parseFloat(el.dataset.counter);
      const duration = parseInt(el.dataset.duration || '2000', 10);
      const suffix   = el.dataset.suffix || '';
      const decimals = parseInt(el.dataset.decimals || '0', 10);

      if (reduced) {
        el.textContent = decimals > 0
          ? target.toFixed(decimals) + suffix
          : Math.round(target) + suffix;
      } else {
        animateCounter(el, target, duration, suffix, decimals);
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          startCounting(entry.target);
        });
      },
      { threshold: 0.01, rootMargin: '200px 0px 200px 0px' }
    );

    counters.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 200 && rect.bottom >= -200) {
        startCounting(el);
      } else {
        observer.observe(el);
      }
    });

    // Also check after AOS reveals elements
    setTimeout(() => {
      counters.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight + 200 && rect.bottom >= -200) {
          startCounting(el);
        }
      });
    }, 450);
  }

  /* ── FAQ Accordion ────────────────────────────────────── */
  function initFAQ() {
    const items = document.querySelectorAll('.faq-item');
    if (!items.length) return;

    items.forEach((item) => {
      const btn    = item.querySelector('.faq-question');
      const answer = item.querySelector('.faq-answer');
      if (!btn || !answer) return;

      // Keyboard accessible toggle
      btn.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');

        // Close all others
        items.forEach((other) => {
          if (other !== item) {
            other.classList.remove('open');
            const otherAnswer = other.querySelector('.faq-answer');
            const otherBtn    = other.querySelector('.faq-question');
            if (otherAnswer) otherAnswer.style.maxHeight = null;
            if (otherBtn)    otherBtn.setAttribute('aria-expanded', 'false');
          }
        });

        if (isOpen) {
          item.classList.remove('open');
          answer.style.maxHeight = null;
          btn.setAttribute('aria-expanded', 'false');
        } else {
          item.classList.add('open');
          answer.style.maxHeight = answer.scrollHeight + 'px';
          btn.setAttribute('aria-expanded', 'true');
        }
      });

      // Initialize ARIA
      btn.setAttribute('aria-expanded', 'false');
      const answerId = `faq-answer-${Math.random().toString(36).slice(2, 7)}`;
      answer.id = answerId;
      btn.setAttribute('aria-controls', answerId);
    });
  }

  /* ── Hero Background Swiper Carousel ────────────────────── */
  function initHeroCarousel(retries = 0) {
    const el = document.querySelector('.swiper-hero-bg');
    if (!el) return;

    if (typeof Swiper === 'undefined') {
      if (retries < 15) setTimeout(() => initHeroCarousel(retries + 1), 120);
      return;
    }

    if (window.heroSwiperInstance) {
      try { window.heroSwiperInstance.destroy(true, true); } catch (e) {}
    }

    window.heroSwiperInstance = new Swiper('.swiper-hero-bg', {
      slidesPerView: 1,
      effect: 'fade',
      fadeEffect: { crossFade: true },
      loop: true,
      speed: 950,
      autoplay: {
        delay: 2600,
        disableOnInteraction: false,
      },
      allowTouchMove: false,
      observer: true,
      observeParents: true,
    });
  }

  /* ── Swiper Testimonials ──────────────────────────────── */
  function initSwiper() {
    if (typeof Swiper === 'undefined') return;
    const el = document.querySelector('.swiper-testimonials');
    if (!el) return;

    let isManuallyPaused = false;

    const swiperInstance = new Swiper('.swiper-testimonials', {
      slidesPerView: 1,
      spaceBetween: 32,
      loop: true,
      speed: 800,
      autoplay: {
        delay: 2800,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },
      navigation: {
        nextEl: '.testimonials-button-next',
        prevEl: '.testimonials-button-prev',
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
      breakpoints: {
        640: { slidesPerView: 2, spaceBetween: 28 },
        1024: { slidesPerView: 3, spaceBetween: 32 },
      },
      a11y: {
        prevSlideMessage: 'Previous testimonial',
        nextSlideMessage: 'Next testimonial',
      },
    });

    // Play / Pause Button Logic
    const playPauseBtn = document.getElementById('testimonials-playpause');
    const playPauseIcon = document.getElementById('testimonials-playpause-icon');

    if (playPauseBtn && playPauseIcon) {
      playPauseBtn.addEventListener('click', () => {
        if (!swiperInstance || !swiperInstance.autoplay) return;

        if (!isManuallyPaused) {
          // Pause rotation
          isManuallyPaused = true;
          swiperInstance.autoplay.stop();
          playPauseBtn.classList.add('is-paused');
          playPauseBtn.setAttribute('aria-label', 'Play testimonials rotation');
          playPauseBtn.setAttribute('title', 'Play rotation');
          playPauseIcon.className = 'fa-solid fa-play';
        } else {
          // Play rotation
          isManuallyPaused = false;
          swiperInstance.autoplay.start();
          playPauseBtn.classList.remove('is-paused');
          playPauseBtn.setAttribute('aria-label', 'Pause testimonials rotation');
          playPauseBtn.setAttribute('title', 'Pause rotation');
          playPauseIcon.className = 'fa-solid fa-pause';
        }
      });
    }

    // Hover pauses rotation only if not already manually paused by button
    el.addEventListener('mouseenter', () => {
      if (swiperInstance && swiperInstance.autoplay && !isManuallyPaused) {
        swiperInstance.autoplay.stop();
      }
    });
    el.addEventListener('mouseleave', () => {
      if (swiperInstance && swiperInstance.autoplay && !isManuallyPaused) {
        swiperInstance.autoplay.start();
      }
    });
  }

  /* ── Form Validation & Submission ────────────────────────*/
  function initForms() {
    document.querySelectorAll('form[data-form]').forEach((form) => {
      form.addEventListener('submit', handleFormSubmit);

      // Clear errors on input
      form.querySelectorAll('.form-input, .form-textarea, .form-select').forEach((field) => {
        field.addEventListener('input', () => clearFieldError(field));
        field.addEventListener('change', () => clearFieldError(field));
      });
    });
  }

  function clearFieldError(field) {
    field.classList.remove('error');
    const errEl = field.parentElement.querySelector('.form-error-msg');
    if (errEl) errEl.classList.remove('visible');
  }

  function showFieldError(field, message) {
    field.classList.add('error');
    const errEl = field.parentElement.querySelector('.form-error-msg');
    if (errEl) {
      errEl.textContent = message;
      errEl.classList.add('visible');
    }
    field.focus();
  }

  function validateForm(form) {
    let valid = true;
    let firstError = null;

    form.querySelectorAll('[required]').forEach((field) => {
      const val = field.value.trim();
      if (!val) {
        showFieldError(field, 'This field is required.');
        valid = false;
        if (!firstError) firstError = field;
      }
    });

    // Email validation
    const emailField = form.querySelector('[type="email"]');
    if (emailField && emailField.value.trim()) {
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRe.test(emailField.value.trim())) {
        showFieldError(emailField, 'Please enter a valid email address.');
        valid = false;
        if (!firstError) firstError = emailField;
      }
    }

    // Phone validation (optional but if filled, check format)
    const phoneField = form.querySelector('[type="tel"]');
    if (phoneField && phoneField.value.trim()) {
      const phoneRe = /^[\d\s\+\-\(\)]{8,15}$/;
      if (!phoneRe.test(phoneField.value.trim())) {
        showFieldError(phoneField, 'Please enter a valid phone number.');
        valid = false;
        if (!firstError) firstError = phoneField;
      }
    }

    if (firstError) firstError.focus();
    return valid;
  }

  async function handleFormSubmit(e) {
    e.preventDefault();
    const form   = e.currentTarget;
    const status = form.querySelector('.form-status');
    const submitBtn = form.querySelector('[type="submit"]');

    if (!validateForm(form)) return;

    // Show loading state
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.dataset.originalText = submitBtn.textContent;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Sending…';
    }

    const action = form.getAttribute('action');

    /* ── If no real endpoint configured, simulate success ── */
    if (!action || action.includes('YOUR_FORM_ID')) {
      await new Promise((r) => setTimeout(r, 1200)); // simulate network
      showFormSuccess(form, status, submitBtn);
      return;
    }

    /* ── Real Formspree submission ─────────────────────── */
    try {
      const data = new FormData(form);
      const res  = await fetch(action, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });

      if (res.ok) {
        showFormSuccess(form, status, submitBtn);
      } else {
        throw new Error(`HTTP ${res.status}`);
      }
    } catch (err) {
      if (status) {
        status.textContent = 'Something went wrong. Please try calling us at +91 999 245 2459.';
        status.className = 'form-status error';
      }
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = submitBtn.dataset.originalText;
      }
    }
  }

  function showFormSuccess(form, status, submitBtn) {
    if (status) {
      status.innerHTML = '<i class="fa-solid fa-circle-check" aria-hidden="true"></i> Thank you! We\'ll be in touch within a few hours.';
      status.className = 'form-status success';
      status.focus();
    }
    form.reset();
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = submitBtn.dataset.originalText || 'Submit';
    }
  }

  /* ── Smooth scroll for anchor links ──────────────────── */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('href').slice(1);
        const target   = document.getElementById(targetId);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  /* ── Service Tab Navigation (services.html) ──────────── */
  function initServiceTabs() {
    const tabs = document.querySelectorAll('.service-tab-btn');
    if (!tabs.length) return;

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t) => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');

        const target = document.getElementById(tab.dataset.target);
        if (target) {
          const navH = document.getElementById('site-header')?.offsetHeight || 72;
          const top  = target.getBoundingClientRect().top + window.scrollY - navH - 24;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      });
    });
  }

  /* ── Real-time Store Status (Open / Closed) ───────────── */
  function initRealTimeStatus() {
    const heroTag = document.querySelector('.hero-tag');
    if (!heroTag) return;

    const dotEl = heroTag.querySelector('.hero-tag-dot');
    const textEl = heroTag.querySelector('.hero-tag-text');
    if (!dotEl || !textEl) return;

    function updateStatus() {
      const nowIST = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
      const hour = nowIST.getHours();
      const isOpen = hour >= 11 && hour < 19;

      if (isOpen) {
        heroTag.classList.remove('closed');
        dotEl.classList.remove('closed');
        textEl.classList.remove('closed');
        textEl.textContent = 'Open · 11 AM – 7 PM · South Bopal, Ahmedabad';
        heroTag.setAttribute('aria-label', 'Currently open for repairs');
      } else {
        heroTag.classList.add('closed');
        dotEl.classList.add('closed');
        textEl.classList.add('closed');
        textEl.textContent = 'Closed';
        heroTag.setAttribute('aria-label', 'Currently closed for repairs');
      }
    }

    updateStatus();
    setInterval(updateStatus, 30000);
  }

  /* ── Entry Point ──────────────────────────────────────── */
  function init() {
    initAOS();
    initHeroCarousel();
    initCounters();
    initFAQ();
    initSwiper();
    initForms();
    initSmoothScroll();
    initServiceTabs();
    initRealTimeStatus();
  }

  window._reinitMainComponents = init;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
