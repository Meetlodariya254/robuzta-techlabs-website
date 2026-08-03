import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const navLinksRef = useRef(null);
  const indicatorRef = useRef(null);
  const capsuleRef = useRef(null);
  const currentLeftRef = useRef(0);

  // Scroll header effect
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Sync liquid indicator function
  const syncLiquidIndicator = (animate = false) => {
    if (!navLinksRef.current || !indicatorRef.current || !capsuleRef.current) return;
    const activeLink = navLinksRef.current.querySelector('.nav-link.active') || navLinksRef.current.querySelector('.nav-link');
    if (!activeLink) return;

    const targetLeft = activeLink.offsetLeft;
    const targetWidth = activeLink.offsetWidth;

    if (animate && Math.abs(targetLeft - currentLeftRef.current) > 4 && currentLeftRef.current > 0) {
      const directionClass = targetLeft > currentLeftRef.current ? 'moving-right' : 'moving-left';
      capsuleRef.current.classList.remove('moving-right', 'moving-left');
      void capsuleRef.current.offsetWidth;
      capsuleRef.current.classList.add(directionClass);

      setTimeout(() => {
        if (capsuleRef.current) {
          capsuleRef.current.classList.remove('moving-right', 'moving-left');
        }
      }, 600);
    }

    indicatorRef.current.style.left = `${targetLeft}px`;
    indicatorRef.current.style.width = `${targetWidth}px`;
    indicatorRef.current.classList.add('visible');
    currentLeftRef.current = targetLeft;
  };

  useEffect(() => {
    syncLiquidIndicator(false);
    const timer1 = setTimeout(() => syncLiquidIndicator(false), 50);
    const timer2 = setTimeout(() => syncLiquidIndicator(false), 200);

    const onResize = () => syncLiquidIndicator(false);
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      window.removeEventListener('resize', onResize);
    };
  }, [location.pathname]);

  // Handle escape key to close mobile menu
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  // Prevent scroll when mobile menu open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileOpen]);

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Services', path: '/services' },
    { label: 'About', path: '/about' },
    { label: 'Blog', path: '/blog' },
    { label: 'Contact', path: '/contact' },
  ];

  const isCurrent = (path) => {
    if (path === '/') return location.pathname === '/' || location.pathname === '/index.html';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <header id="site-header" className={isScrolled ? 'scrolled' : ''}>
        <div className="container">
          <div className="nav-inner">
            {/* Logo */}
            <Link to="/" className="nav-logo" aria-label="Robuzta Techlabs Homepage">
              <div className="nav-logo-mark">R</div>
              <div className="nav-logo-text">
                <span className="nav-logo-name">ROBUZTA</span>
                <span className="nav-logo-sub">TECHLABS</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="nav-links" id="desktop-nav-links" ref={navLinksRef} aria-label="Main Navigation">
              <div className="nav-liquid-indicator" ref={indicatorRef} id="nav-liquid-indicator">
                <div className="nav-liquid-capsule" ref={capsuleRef} id="nav-liquid-capsule">
                  <div className="nav-liquid-gloss"></div>
                </div>
              </div>
              {navItems.map((item) => {
                const active = isCurrent(item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`nav-link ${active ? 'active' : ''}`}
                    aria-current={active ? 'page' : undefined}
                    onClick={() => setTimeout(() => syncLiquidIndicator(true), 10)}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Header CTA */}
            <div className="nav-cta">
              <a href="tel:+919876543210" className="nav-phone" aria-label="Call Robuzta Support">
                <i className="fa-solid fa-phone" style={{ marginRight: '6px' }}></i> +91 98765 43210
              </a>
              <Link to="/contact" className="btn btn-primary btn-sm">
                Get Quote <i className="fa-solid fa-arrow-right"></i>
              </Link>
            </div>

            {/* Mobile Nav Toggle */}
            <button
              className={`nav-toggle ${mobileOpen ? 'open' : ''}`}
              id="nav-toggle"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <div
        className={`nav-mobile-overlay ${mobileOpen ? 'open' : ''}`}
        id="nav-overlay"
        onClick={() => setMobileOpen(false)}
      ></div>

      {/* Mobile Drawer */}
      <div className={`nav-mobile ${mobileOpen ? 'open' : ''}`} id="nav-mobile">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`nav-mobile-link ${isCurrent(item.path) ? 'active' : ''}`}
            onClick={() => setMobileOpen(false)}
          >
            {item.label}
          </Link>
        ))}
        <div className="nav-mobile-divider"></div>
        <Link to="/contact" className="btn btn-primary" onClick={() => setMobileOpen(false)}>
          Get Free Diagnosis
        </Link>
        <div className="nav-mobile-contact">
          <p><i className="fa-solid fa-phone"></i> +91 98765 43210</p>
          <p style={{ marginTop: '4px' }}><i className="fa-solid fa-envelope"></i> support@robuzta.com</p>
        </div>
      </div>
    </>
  );
}
