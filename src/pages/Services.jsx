import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import SEO from '../components/SEO';

export default function Services() {
  useEffect(() => {
    AOS.init({ duration: 600, once: true });
  }, []);

  return (
    <>
      <SEO
        title="Device Repair Services in Ahmedabad — Laptop, MacBook, Phone, Surface, Gaming PC | Robuzta Techlabs"
        description="Comprehensive repair services for laptops, MacBooks, iPhones, Android phones, tablets, Microsoft Surface, and gaming PCs in Ahmedabad. Genuine OEM parts, warranty, ~3-hour turnaround."
        canonical="https://robuzta.com/services.html"
      />

      <main id="main-content">
        {/* Page Hero */}
        <section className="page-hero" aria-labelledby="page-title">
          <div className="page-hero-bg" style={{ backgroundImage: "url('/assets/images/services-hero.png')" }}></div>
          <div className="page-hero-overlay"></div>
          <div className="container">
            <nav aria-label="Breadcrumb">
              <ol className="breadcrumb">
                <li><Link to="/">Home</Link></li>
                <span className="breadcrumb-sep">/</span>
                <li aria-current="page">Services</li>
              </ol>
            </nav>
            <h1 className="display-2" id="page-title" style={{ marginBottom: '1rem' }}>Device Repair Services</h1>
            <p className="body-lg text-muted" style={{ maxWidth: '60ch' }}>
              From a single cracked phone screen to enterprise laptop fleet servicing — we handle every repair with genuine parts and a guaranteed warranty.
            </p>
          </div>
        </section>

        {/* Services Overview List */}
        <section id="phone" className="section" aria-labelledby="phone-heading">
          <div className="container">
            <div className="service-detail" data-aos="fade-up">
              <div className="service-detail-content">
                <p className="section-tag">Phone & Tablet Repair</p>
                <h2 className="heading-1" id="phone-heading">Fixed Same-Day. Back in Your Hands.</h2>
                <p style={{ color: 'var(--c-text-muted)', marginBlock: 'var(--s-4)', lineHeight: '1.7' }}>
                  Smartphones and tablets are essential to daily life. Whether you've dropped your iPhone on concrete, your Samsung display has gone black, or your iPad won't take a charge — our certified technicians diagnose and repair most mobile issues in under 3 hours.
                </p>
                <div className="service-repair-list">
                  <div className="service-repair-item">Screen &amp; Glass Replacement</div>
                  <div className="service-repair-item">Battery Replacement</div>
                  <div className="service-repair-item">Charging Port Repair</div>
                  <div className="service-repair-item">Water &amp; Liquid Damage Recovery</div>
                  <div className="service-repair-item">Camera &amp; Lens Fix</div>
                  <div className="service-repair-item">Speaker &amp; Microphone</div>
                  <div className="service-repair-item">Back Glass Repair</div>
                  <div className="service-repair-item">Software &amp; Bootloop Resolution</div>
                </div>
                <Link to="/contact" className="btn btn-primary" style={{ marginTop: 'var(--s-6)' }}>
                  Book a Phone Repair <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                </Link>
              </div>
              <div className="service-detail-visual" data-aos="fade-left" data-aos-delay="100">
                <img src="/assets/images/service-phone.png" alt="Smartphone screen replacement at Robuzta Techlabs" />
              </div>
            </div>
          </div>
        </section>

        <section id="macbook" className="section section--alt" aria-labelledby="macbook-heading">
          <div className="container">
            <div className="service-detail" data-aos="fade-up">
              <div className="service-detail-content">
                <p className="section-tag">MacBook Repair</p>
                <h2 className="heading-1" id="macbook-heading">Apple Quality. Without Apple Prices.</h2>
                <p style={{ color: 'var(--c-text-muted)', marginBlock: 'var(--s-4)', lineHeight: '1.7' }}>
                  MacBook repairs require precise knowledge of Apple's proprietary hardware. Our technicians are trained on the full MacBook Pro and Air lineup — including M-series chips — and carry genuine Apple-quality parts at significantly lower prices than authorised service centres.
                </p>
                <div className="service-repair-list">
                  <div className="service-repair-item">Retina &amp; Liquid Retina Display</div>
                  <div className="service-repair-item">Battery Replacement</div>
                  <div className="service-repair-item">Butterfly &amp; Magic Keyboard</div>
                  <div className="service-repair-item">Liquid Damage Recovery</div>
                  <div className="service-repair-item">Logic Board Repair</div>
                  <div className="service-repair-item">MagSafe / USB-C Port</div>
                  <div className="service-repair-item">SSD Upgrade</div>
                  <div className="service-repair-item">macOS Reinstallation</div>
                </div>
                <Link to="/contact" className="btn btn-primary" style={{ marginTop: 'var(--s-6)' }}>
                  Book a MacBook Repair <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                </Link>
              </div>
              <div className="service-detail-visual" data-aos="fade-left" data-aos-delay="100">
                <img src="/assets/images/service-macbook.png" alt="MacBook logic board repair at Robuzta Techlabs" />
              </div>
            </div>
          </div>
        </section>

        <section id="surface" className="section" aria-labelledby="surface-heading">
          <div className="container">
            <div className="service-detail" data-aos="fade-up">
              <div className="service-detail-content">
                <p className="section-tag">Microsoft Surface Repair</p>
                <h2 className="heading-1" id="surface-heading">Surface Specialist. Not a Generalist.</h2>
                <p style={{ color: 'var(--c-text-muted)', marginBlock: 'var(--s-4)', lineHeight: '1.7' }}>
                  Microsoft Surface devices are notoriously difficult to service — the adhesive-sealed construction and proprietary connectors mean most shops turn them away. We've invested in the specialist tooling and training to handle the full Surface family: Pro, Go, Laptop, Book, and Studio.
                </p>
                <div className="service-repair-list">
                  <div className="service-repair-item">PixelSense Display Replacement</div>
                  <div className="service-repair-item">Battery Replacement</div>
                  <div className="service-repair-item">Surface Connector Repair</div>
                  <div className="service-repair-item">Type Cover Port</div>
                  <div className="service-repair-item">Motherboard Repair</div>
                  <div className="service-repair-item">Water Damage Recovery</div>
                </div>
                <Link to="/contact" className="btn btn-primary" style={{ marginTop: 'var(--s-6)' }}>
                  Book a Surface Repair <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                </Link>
              </div>
              <div className="service-detail-visual" data-aos="fade-left" data-aos-delay="100">
                <img src="/assets/images/service-surface.png" alt="Microsoft Surface screen repair at Robuzta Techlabs" />
              </div>
            </div>
          </div>
        </section>

        <section id="desktop" className="section section--alt" aria-labelledby="desktop-heading">
          <div className="container">
            <div className="service-detail" data-aos="fade-up">
              <div className="service-detail-content">
                <p className="section-tag">Desktop &amp; Gaming PC</p>
                <h2 className="heading-1" id="desktop-heading">Custom Builds. Max Performance.</h2>
                <p style={{ color: 'var(--c-text-muted)', marginBlock: 'var(--s-4)', lineHeight: '1.7' }}>
                  Whether you want us to build your dream gaming rig from scratch, diagnose a GPU crash, or tune your existing system for peak performance — our PC specialists have you covered.
                </p>
                <div className="service-repair-list">
                  <div className="service-repair-item">Custom Gaming PC Build</div>
                  <div className="service-repair-item">GPU Diagnosis &amp; Repair</div>
                  <div className="service-repair-item">PSU Replacement</div>
                  <div className="service-repair-item">Motherboard Repair</div>
                  <div className="service-repair-item">Cooling System Upgrade</div>
                  <div className="service-repair-item">Virus &amp; Malware Cleanup</div>
                </div>
                <Link to="/contact" className="btn btn-primary" style={{ marginTop: 'var(--s-6)' }}>
                  Book a PC Repair <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                </Link>
              </div>
              <div className="service-detail-visual" data-aos="fade-left" data-aos-delay="100">
                <img src="/assets/images/service-desktop.png" alt="Gaming PC build and repair at Robuzta Techlabs" />
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
