import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import SEO from '../components/SEO';

export default function About() {
  useEffect(() => {
    AOS.init({ duration: 600, once: true });
  }, []);

  return (
    <>
      <SEO
        title="About Us — Certified Device Repair Laboratory | Robuzta Techlabs"
        description="Learn about Robuzta Techlabs, Ahmedabad's leading multi-brand device repair laboratory. Certified technicians, transparent pricing, state-of-the-art lab equipment."
        canonical="https://robuzta.com/about.html"
      />

      <main id="main-content">
        <section className="page-hero" aria-labelledby="page-title">
          <div className="page-hero-bg" style={{ backgroundImage: "url('/assets/images/about-hero.png')" }}></div>
          <div className="page-hero-overlay"></div>
          <div className="container">
            <nav aria-label="Breadcrumb">
              <ol className="breadcrumb">
                <li><Link to="/">Home</Link></li>
                <span className="breadcrumb-sep">/</span>
                <li aria-current="page">About Us</li>
              </ol>
            </nav>
            <h1 className="display-2" id="page-title" style={{ marginBottom: '1rem' }}>Engineered for Precision Repair</h1>
            <p className="body-lg text-muted" style={{ maxWidth: '60ch' }}>
              Founded to end overpriced board swaps and unreliable repairs in Ahmedabad with transparent, lab-certified micro-soldering solutions.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="form-wrap" style={{ alignItems: 'center' }}>
              <div data-aos="fade-right">
                <span className="section-tag">OUR MISSION</span>
                <h2 className="heading-1" style={{ marginBottom: '1.5rem' }}>Fixing Gadgets Others Declare Unrepairable</h2>
                <p className="text-muted" style={{ marginBottom: '1rem', lineHeight: '1.7' }}>
                  At Robuzta Techlabs, we believe hardware should be repaired, not needlessly discarded. When manufacturer service centers refuse chip-level work and demand complete logic board replacements, our engineers step in.
                </p>
                <p className="text-muted" style={{ lineHeight: '1.7' }}>
                  Our facility features ISO-compliant ESD workbenches, stereo microscopes, infrared thermal diagnostic cameras, and automated BGA reballing stations. Every repair is backed by genuine parts and an ironclad 90-day lab warranty.
                </p>
              </div>

              <div className="card card--glass" data-aos="fade-left" style={{ padding: '2.5rem' }}>
                <h3 className="heading-3" style={{ marginBottom: '1.5rem', color: 'var(--c-blue)' }}>The Robuzta Promise</h3>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                    <i className="fa-solid fa-check text-green"></i> 100% Free Transparent Diagnosis
                  </li>
                  <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                    <i className="fa-solid fa-check text-green"></i> Strict No-Data-Wipe Security
                  </li>
                  <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                    <i className="fa-solid fa-check text-green"></i> Genuine OEM Serial-Verified Parts
                  </li>
                  <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                    <i className="fa-solid fa-check text-green"></i> 90-Day Parts & Labor Warranty
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
