/**
 * components.js
 * Loads header and footer HTML partials into pages via fetch().
 * Sets the active nav link based on the current page.
 */

(function () {
  'use strict';

  /**
   * Load an HTML partial into a target element
   * @param {string} url - path to the HTML partial
   * @param {string} targetId - ID of the element to inject into
   * @param {Function} [callback] - optional callback after load
   */
  async function loadComponent(url, targetId, callback) {
    const el = document.getElementById(targetId);
    if (!el) return;
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      el.innerHTML = await res.text();
      if (callback) callback();
    } catch (err) {
      console.warn(`Could not load component: ${url}`, err);
    }
  }

  /**
   * Mark the current page's nav link as active
   */
  function setActiveNav() {
    const path = window.location.pathname;
    const pageRaw = path.split('/').pop() || 'index.html';
    const pageClean = pageRaw.replace(/\.html$/, '') || 'index';

    document.querySelectorAll('.nav-link, .nav-mobile-link').forEach((link) => {
      const href = link.getAttribute('href') || '';
      const linkPageRaw = href.split('/').pop() || '';
      const linkPageClean = linkPageRaw.replace(/\.html$/, '') || 'index';

      // Remove existing active
      link.classList.remove('active');
      link.removeAttribute('aria-current');

      // Match index or exact page regardless of .html extension
      const isHome = (pageClean === 'index' || pageRaw === '') && (linkPageClean === 'index' || href === './' || href === '/' || href === '');
      const isMatch = !isHome && linkPageClean === pageClean && pageClean !== '';

      if (isHome || isMatch) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      }
    });
  }

  /**
   * Initialize and position the liquid capsule active indicator on desktop nav
   */
  function initLiquidIndicator() {
    const navLinksList = document.getElementById('desktop-nav-links');
    const indicator = document.getElementById('nav-liquid-indicator');
    const capsule = document.getElementById('nav-liquid-capsule');
    if (!navLinksList || !indicator || !capsule) return;

    let currentLeft = 0;

    function positionToLink(targetLink, animate = true) {
      if (!targetLink) return;
      const targetLeft = targetLink.offsetLeft;
      const targetWidth = targetLink.offsetWidth;

      if (animate && Math.abs(targetLeft - currentLeft) > 4 && currentLeft > 0) {
        const directionClass = targetLeft > currentLeft ? 'moving-right' : 'moving-left';
        capsule.classList.remove('moving-right', 'moving-left');
        // Trigger reflow to restart CSS stretch animation
        void capsule.offsetWidth;
        capsule.classList.add(directionClass);

        setTimeout(() => {
          capsule.classList.remove('moving-right', 'moving-left');
        }, 600);
      }

      indicator.style.left = `${targetLeft}px`;
      indicator.style.width = `${targetWidth}px`;
      indicator.classList.add('visible');
      currentLeft = targetLeft;
    }

    function syncActiveIndicator(animate = false) {
      const activeLink = navLinksList.querySelector('.nav-link.active') || navLinksList.querySelector('.nav-link');
      if (activeLink) positionToLink(activeLink, animate);
    }

    window._positionLiquidIndicatorToLink = (link, animate = true) => {
      positionToLink(link, animate);
    };
    window._syncLiquidIndicator = (animate = true) => {
      syncActiveIndicator(animate);
    };

    // Initial syncs after DOM / fonts settle
    setTimeout(() => syncActiveIndicator(false), 20);
    setTimeout(() => syncActiveIndicator(false), 150);
    setTimeout(() => syncActiveIndicator(false), 400);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => syncActiveIndicator(false));
    }

    // Update on window resize with debounce for high performance
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => syncActiveIndicator(false), 80);
    }, { passive: true });

    // Add click delegation for smooth liquid transition
    navLinksList.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        navLinksList.querySelectorAll('.nav-link').forEach((l) => l.classList.remove('active'));
        link.classList.add('active');
        positionToLink(link, true);
      });
    });
  }

  /**
   * Initialize the sticky header scroll behavior
   */
  function initStickyHeader() {
    const header = document.getElementById('site-header');
    if (!header) return;

    let isScrolled = window.scrollY > 20;
    if (isScrolled) header.classList.add('scrolled');

    const onScroll = () => {
      const currentScrolled = window.scrollY > 20;
      if (currentScrolled !== isScrolled) {
        isScrolled = currentScrolled;
        if (isScrolled) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /**
   * Initialize mobile nav toggle
   */
  function initMobileNav() {
    const toggle = document.getElementById('nav-toggle');
    const mobileNav = document.getElementById('nav-mobile');
    const overlay = document.getElementById('nav-overlay');

    if (!toggle || !mobileNav) return;

    // Move overlay and mobile drawer to document.body directly so #site-header backdrop-filter/stacking context never traps or breaks them during scroll
    if (overlay && overlay.parentElement !== document.body) {
      document.body.appendChild(overlay);
    }
    if (mobileNav.parentElement !== document.body) {
      document.body.appendChild(mobileNav);
    }

    function openMenu() {
      toggle.classList.add('open');
      mobileNav.classList.add('open');
      overlay && overlay.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
      toggle.classList.remove('open');
      mobileNav.classList.remove('open');
      overlay && overlay.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    toggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.contains('open');
      isOpen ? closeMenu() : openMenu();
    });

    overlay && overlay.addEventListener('click', closeMenu);

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
        closeMenu();
        toggle.focus();
      }
    });

    // Close when a link is clicked
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });
  }

  /**
   * Initialize Smooth Client-Side Router (SPA transitions without full page reload)
   */
  function initPageRouter() {
    let isTransitioning = false;

    async function navigateToPage(url, pushHistory = true) {
      if (isTransitioning) return;
      isTransitioning = true;

      const mainContent = document.getElementById('main-content');
      if (!mainContent) {
        window.location.href = url;
        return;
      }

      // 1. If pushing to history, update URL right away so setActiveNav matches the new path
      if (pushHistory) {
        window.history.pushState({}, '', url);
      }

      // Update navbar state and trigger liquid indicator transition immediately
      setActiveNav();
      if (typeof window._syncLiquidIndicator === 'function') {
        window._syncLiquidIndicator(true);
      }

      // 2. Smoothly transition out current page content
      mainContent.classList.add('page-transitioning');
      mainContent.style.opacity = '0';
      mainContent.style.transform = 'translateY(12px)';

      try {
        // 3. Fetch target page HTML asynchronously
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const htmlText = await res.text();
        const parser = new DOMParser();
        const newDoc = parser.parseFromString(htmlText, 'text/html');

        // Update document title
        if (newDoc.title) {
          document.title = newDoc.title;
        }

        // Extract new main content
        const newMain = newDoc.getElementById('main-content');
        if (!newMain) {
          window.location.href = url;
          return;
        }

        // Wait just enough for fade-out to complete smoothly
        await new Promise((r) => setTimeout(r, 220));

        // 4. Swap innerHTML and scroll smoothly to top
        mainContent.innerHTML = newMain.innerHTML;
        mainContent.className = newMain.className;
        mainContent.classList.add('page-transitioning');
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Re-verify active nav after content injection
        setActiveNav();
        if (typeof window._syncLiquidIndicator === 'function') {
          window._syncLiquidIndicator(false);
        }
        if (typeof window._reinitMainComponents === 'function') {
          window._reinitMainComponents();
        }

        // 5. Smoothly transition new page content in
        mainContent.style.transform = 'translateY(-12px)';
        void mainContent.offsetWidth; // Force reflow
        mainContent.style.opacity = '1';
        mainContent.style.transform = 'translateY(0)';

        setTimeout(() => {
          mainContent.style.opacity = '';
          mainContent.style.transform = '';
          mainContent.classList.remove('page-transitioning');
          isTransitioning = false;
          if (typeof AOS !== 'undefined') {
            AOS.refreshHard();
            setTimeout(() => AOS.refresh(), 150);
          }
        }, 260);

      } catch (err) {
        console.warn('Router navigation failed, falling back to full reload:', err);
        window.location.href = url;
      }
    }

    // Intercept clicks across all navigation and internal links
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a');
      if (!link) return;

      const href = link.getAttribute('href');
      if (
        !href ||
        href.startsWith('#') ||
        href.startsWith('http') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        link.getAttribute('target') === '_blank' ||
        link.hasAttribute('download')
      ) {
        return;
      }

      try {
        const targetUrl = new URL(link.href, window.location.origin);
        if (targetUrl.origin === window.location.origin) {
          e.preventDefault();

          // Close mobile menu if open
          const mobileNav = document.getElementById('nav-mobile');
          const toggle = document.getElementById('nav-toggle');
          if (mobileNav && mobileNav.classList.contains('open')) {
            toggle && toggle.click();
          }

          navigateToPage(targetUrl.pathname + targetUrl.search);
        }
      } catch (err) {
        // Ignore invalid URLs
      }
    });

    // Handle browser back and forward buttons (popstate)
    window.addEventListener('popstate', () => {
      navigateToPage(window.location.pathname + window.location.search, false);
    });
  }

  // Initialize everything after components load
  async function init() {
    const baseUrl = document.currentScript
      ? document.currentScript.getAttribute('data-base') || ''
      : '';

    await Promise.all([
      loadComponent(`${baseUrl}assets/components/header.html`, 'header-placeholder'),
      loadComponent(`${baseUrl}assets/components/footer.html`, 'footer-placeholder'),
    ]);

    setActiveNav();
    initLiquidIndicator();
    initStickyHeader();
    initMobileNav();
    initPageRouter();

    if (typeof AOS !== 'undefined') {
      setTimeout(() => AOS.refreshHard(), 50);
      setTimeout(() => AOS.refresh(), 200);
      setTimeout(() => AOS.refresh(), 500);
    }
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
