import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import SEO from '../components/SEO';
import Hero3D from '../components/Hero3D';
import StatsCounter from '../components/StatsCounter';
import FAQAccordion from '../components/FAQAccordion';
import TestimonialsSwiper from '../components/TestimonialsSwiper';
import QuoteForm from '../components/QuoteForm';

export default function Home() {
  useEffect(() => {
    AOS.init({ duration: 600, once: true, easing: 'ease-out-cubic' });
  }, []);

  const faqData = [
    {
      question: 'How long does a typical repair take?',
      answer: 'Most screen, battery, and charging-port repairs are completed in approximately 3 hours or less. Complex motherboard or data-recovery jobs may require 24–48 hours; we give you an exact timeline upfront.',
    },
    {
      question: 'Do you use genuine OEM parts?',
      answer: 'Yes. We source genuine OEM and certified-equivalent parts. Before any part is installed, we show you the serial number so you can independently verify its authenticity.',
    },
    {
      question: 'Is there a warranty on repairs?',
      answer: 'All repairs carry a parts-and-labour warranty. Warranty period varies by repair type (screen replacements typically 90 days; battery replacements 6 months). Your digital invoice includes the warranty terms.',
    },
    {
      question: 'Is my data safe during repair?',
      answer: 'Completely. Our strict no-password, no-OTP policy means we never ask for your login credentials. Hardware repairs do not require access to your data. If a repair does require OS access, we will ask you to be present or create a temporary guest account.',
    },
  ];

  const testimonialData = [
    {
      name: 'Dr. Mihir Patel',
      device: 'MacBook Pro M1 (Water Damage)',
      quote: 'Official service center told me my motherboard was unrepairable and quoted ₹75,000 for replacement. Robuzta fixed the board at chip-level for less than a quarter of that cost, saving all my research data!',
      avatar: 'MP',
      stars: 5,
    },
    {
      name: 'Ananya Sharma',
      device: 'iPhone 13 Pro (Screen & Battery)',
      quote: 'Doorstep pickup in South Bopal at 11 AM and got my iPhone back by 3 PM sparkling new with genuine OLED screen. The liquid nav website made booking effortless!',
      avatar: 'AS',
      stars: 5,
    },
    {
      name: 'Rohan Shah',
      device: 'Asus ROG Strix (GPU Overheating)',
      quote: 'Thermal repasting and BGA VRM repair fixed my random shut downs while gaming. Genuine liquid metal application, super professional lab setup.',
      avatar: 'RS',
      stars: 5,
    },
  ];

  const jsonLdData = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Robuzta Techlabs',
    description: 'Multi-brand device repair laboratory in Ahmedabad',
    url: 'https://robuzta.com',
    telephone: '+91-98765-43210',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Shop 12, Tech Square, CG Road, Navrangpura',
      addressLocality: 'Ahmedabad',
      addressRegion: 'Gujarat',
      postalCode: '380009',
      addressCountry: 'IN',
    },
  };

  return (
    <>
      <SEO
        title="Laptop, Phone & MacBook Repair in Ahmedabad | Robuzta Techlabs"
        description="Ahmedabad's highest-rated device repair centre. ~3-hour turnaround, genuine OEM parts, warranty on every repair, free doorstep pickup."
        canonical="https://robuzta.com/"
        jsonLd={jsonLdData}
      />

      <main id="main-content">
        {/* HERO SECTION */}
        <section id="hero" aria-label="Hero — Robuzta Techlabs device repair">
          <div className="swiper swiper-hero-bg" aria-hidden="true">
            <div className="swiper-wrapper">
              <div className="swiper-slide">
                <img src="/assets/images/hero-slide-1.png" alt="" className="hero-slide-img" />
              </div>
            </div>
          </div>

          <Hero3D />

          <div className="hero-overlay" aria-hidden="true"></div>

          <div className="container" style={{ paddingTop: 'var(--nav-height)' }}>
            <div className="hero-content" data-aos="fade-up">
              <div className="hero-tag" role="status">
                <span className="hero-tag-dot" aria-hidden="true"></span>
                <span className="hero-tag-text">Open Today · 10 AM – 8 PM · Navrangpura, Ahmedabad</span>
              </div>

              <h1 className="display-1 hero-title">
                <span className="line-1">Your Device.<br />Back to Life.</span>
                <span className="line-accent">Fast & Guaranteed.</span>
              </h1>

              <p className="hero-sub">
                Ahmedabad's most trusted multi-brand repair laboratory. Laptops, MacBooks, phones, tablets & chip-level BGA — fixed in ~3 hours with genuine OEM parts and warranty.
              </p>

              <div className="hero-cta">
                <Link to="/contact" className="btn btn-primary btn-lg">
                  <i className="fa-solid fa-wrench"></i> Book a Repair
                </Link>
                <Link to="/services" className="btn btn-secondary btn-lg">
                  See All Services <i className="fa-solid fa-arrow-right"></i>
                </Link>
              </div>

              <div className="hero-trust-bar">
                <div className="hero-trust-item">
                  <i className="fa-solid fa-circle-check"></i> ~3-Hr Turnaround
                </div>
                <div className="hero-trust-item">
                  <i className="fa-solid fa-circle-check"></i> Genuine OEM Parts
                </div>
                <div className="hero-trust-item">
                  <i className="fa-solid fa-circle-check"></i> Free Doorstep Pickup
                </div>
                <div className="hero-trust-item">
                  <i className="fa-solid fa-star"></i> 4.8★ Rated (500+ Reviews)
                </div>
              </div>
            </div>
          </div>

          <div className="hero-scroll-hint" aria-hidden="true">
            <span className="hero-scroll-line"></span>
            <span>scroll</span>
          </div>
        </section>

        {/* SERVICES OVERVIEW */}
        <section id="services" className="section">
          <div className="container">
            <div className="section-header section-header--center" data-aos="fade-up">
              <span className="section-tag">Repair Services</span>
              <h2 className="display-2">Multi-Brand Repair Solutions</h2>
              <p>Certified hardware technicians for all major brand smartphones, laptops, tablets & custom PCs.</p>
            </div>

            <div className="services-grid">
              <div className="card service-card" data-aos="fade-up" data-aos-delay="100">
                <div className="service-icon-wrap">
                  <img src="/assets/images/service-phone.png" alt="Smartphone Repair" />
                </div>
                <h3 className="service-card-title">Smartphone & iPhone</h3>
                <p className="service-card-desc">OLED screen replacement, battery health restoration, charging port repair, camera replacement, and speaker fix.</p>
                <div className="service-tags">
                  <span className="service-tag">Apple</span>
                  <span className="service-tag">Samsung</span>
                  <span className="service-tag">OnePlus</span>
                  <span className="service-tag">Google Pixel</span>
                </div>
                <Link to="/services" className="service-card-link">View Details <i className="fa-solid fa-arrow-right"></i></Link>
              </div>

              <div className="card service-card" data-aos="fade-up" data-aos-delay="200">
                <div className="service-icon-wrap">
                  <img src="/assets/images/service-laptop.png" alt="Laptop Repair" />
                </div>
                <h3 className="service-card-title">Laptop & MacBook</h3>
                <p className="service-card-desc">Keyboard replacement, cracked display fix, hinge repair, SSD upgrade, liquid spill treatment, and thermal repasting.</p>
                <div className="service-tags">
                  <span className="service-tag">MacBook Pro/Air</span>
                  <span className="service-tag">Dell</span>
                  <span className="service-tag">HP</span>
                  <span className="service-tag">Lenovo</span>
                </div>
                <Link to="/services" className="service-card-link">View Details <i className="fa-solid fa-arrow-right"></i></Link>
              </div>

              <div className="card service-card" data-aos="fade-up" data-aos-delay="300">
                <div className="service-icon-wrap">
                  <img src="/assets/images/service-surface.png" alt="Tablet & iPad" />
                </div>
                <h3 className="service-card-title">Tablet & iPad Repair</h3>
                <p className="service-card-desc">Digitizer glass replacement, battery swap, bent frame alignment, and Apple Pencil sync port repair.</p>
                <div className="service-tags">
                  <span className="service-tag">iPad Pro</span>
                  <span className="service-tag">Galaxy Tab</span>
                  <span className="service-tag">Surface Pro</span>
                </div>
                <Link to="/services" className="service-card-link">View Details <i className="fa-solid fa-arrow-right"></i></Link>
              </div>

              <div className="card service-card" data-aos="fade-up" data-aos-delay="400">
                <div className="service-icon-wrap">
                  <img src="/assets/images/service-desktop.png" alt="Chip-Level Repair" />
                </div>
                <h3 className="service-card-title">Chip-Level BGA Soldering</h3>
                <p className="service-card-desc">Micro-soldering, short-circuit diagnostic, IC replacement, power delivery fix, and liquid corrosion trace repair.</p>
                <div className="service-tags">
                  <span className="service-tag">Logic Board</span>
                  <span className="service-tag">Power IC</span>
                  <span className="service-tag">BGA Reballing</span>
                </div>
                <Link to="/services" className="service-card-link">View Details <i className="fa-solid fa-arrow-right"></i></Link>
              </div>
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="section section--alt">
          <div className="container">
            <div className="section-header section-header--center" data-aos="fade-up">
              <span className="section-tag">Why Robuzta</span>
              <h2 className="display-2">The Lab Standard in Ahmedabad</h2>
              <p>Transparent pricing, certified ESD-safe environment, and no-data-wipe policy.</p>
            </div>

            <div className="trust-grid">
              <div className="trust-item" data-aos="fade-up" data-aos-delay="100">
                <div className="trust-icon"><i className="fa-solid fa-stopwatch"></i></div>
                <div>
                  <h4 className="trust-item-title">3-Hour Express Repair</h4>
                  <p className="trust-item-desc">90% of screen and battery replacements completed same-day while you wait or have coffee.</p>
                </div>
              </div>

              <div className="trust-item" data-aos="fade-up" data-aos-delay="200">
                <div className="trust-icon"><i className="fa-solid fa-shield-halved"></i></div>
                <div>
                  <h4 className="trust-item-title">90-Day Lab Warranty</h4>
                  <p className="trust-item-desc">Comprehensive warranty covering parts and labor with digital tracking on every repair.</p>
                </div>
              </div>

              <div className="trust-item" data-aos="fade-up" data-aos-delay="300">
                <div className="trust-icon"><i className="fa-solid fa-lock"></i></div>
                <div>
                  <h4 className="trust-item-title">100% Data Privacy</h4>
                  <p className="trust-item-desc">Strict policy — we never ask for device passwords or OTPs for hardware component repairs.</p>
                </div>
              </div>

              <div className="trust-item" data-aos="fade-up" data-aos-delay="400">
                <div className="trust-icon"><i className="fa-solid fa-truck-ramp-box"></i></div>
                <div>
                  <h4 className="trust-item-title">Free Pickup & Delivery</h4>
                  <p className="trust-item-desc">Free doorstep pickup and return delivery anywhere within Ahmedabad municipal limits.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STATS BAND */}
        <section className="stats-band">
          <div className="container">
            <div className="stats-grid">
              <StatsCounter target="12500" suffix="+" label="Successful Repairs" />
              <StatsCounter target="98.4" decimals={1} suffix="%" label="Satisfaction Rate" />
              <StatsCounter target="4.8" decimals={1} suffix="★" label="Google Review Rating" />
              <StatsCounter target="15" suffix=" Min" label="Free Diagnosis Time" />
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="section">
          <div className="container">
            <div className="section-header section-header--center" data-aos="fade-up">
              <span className="section-tag">Customer Reviews</span>
              <h2 className="display-2">Trusted by 12,000+ Device Owners</h2>
              <p>Read real stories from customers across Ahmedabad whose gadgets we saved.</p>
            </div>
            <TestimonialsSwiper testimonials={testimonialData} />
          </div>
        </section>

        {/* FAQ ACCORDION */}
        <section className="section section--alt">
          <div className="container">
            <div className="section-header section-header--center" data-aos="fade-up">
              <span className="section-tag">Got Questions?</span>
              <h2 className="display-2">Frequently Asked Questions</h2>
              <p>Clear answers about our repair process, pricing, and warranty policy.</p>
            </div>
            <FAQAccordion items={faqData} />
          </div>
        </section>

        {/* QUOTE FORM SECTION */}
        <section className="section form-section" id="quote-section">
          <div className="container">
            <div className="form-wrap">
              <div data-aos="fade-right">
                <span className="section-tag">Free Estimate</span>
                <h2 className="display-2 form-info-title">Get an Instant Repair Quote</h2>
                <p className="form-info-desc">
                  Fill out the form with your device details and issue. Our senior technician will calculate exact part costs and repair turnaround time.
                </p>
                <div className="form-contact-items">
                  <div className="form-contact-item">
                    <div className="form-contact-icon"><i className="fa-solid fa-location-dot"></i></div>
                    <div>
                      <div className="form-contact-label">VISIT OUR LAB</div>
                      <div className="form-contact-val">Shop 12, Tech Square, CG Road, Navrangpura, Ahmedabad</div>
                    </div>
                  </div>
                  <div className="form-contact-item">
                    <div className="form-contact-icon"><i className="fa-solid fa-phone"></i></div>
                    <div>
                      <div className="form-contact-label">DIRECT PHONE</div>
                      <div className="form-contact-val">+91 98765 43210</div>
                    </div>
                  </div>
                </div>
              </div>

              <div data-aos="fade-left">
                <QuoteForm />
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
