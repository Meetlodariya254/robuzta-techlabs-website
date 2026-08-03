import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade } from 'swiper/modules';

import SEO from '../components/SEO';
import Hero3D from '../components/Hero3D';
import StatsCounter from '../components/StatsCounter';
import FAQAccordion from '../components/FAQAccordion';
import TestimonialsSwiper from '../components/TestimonialsSwiper';
import QuoteForm from '../components/QuoteForm';

export default function Home() {
  const [storeStatus, setStoreStatus] = useState({ isOpen: false, text: 'Closed' });

  useEffect(() => {
    AOS.init({ duration: 600, once: true, easing: 'ease-out-cubic' });

    // Real-time store status calculation (Asia/Kolkata timezone: 11:00 AM - 7:00 PM)
    const updateStatus = () => {
      const nowIST = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
      const hour = nowIST.getHours();
      const isOpen = hour >= 11 && hour < 19;

      if (isOpen) {
        setStoreStatus({
          isOpen: true,
          text: 'Open Today · 11 AM – 7 PM · South Bopal, Ahmedabad',
        });
      } else {
        setStoreStatus({
          isOpen: false,
          text: 'Closed · Opens Tomorrow 11 AM · South Bopal, Ahmedabad',
        });
      }
    };

    updateStatus();
    const interval = setInterval(updateStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  const faqData = [
    {
      question: 'How long does a typical repair take?',
      answer: 'Most screen replacements, battery swaps, and charging-port repairs are completed in approximately 3 hours. Complex motherboard-level or data-recovery jobs may require 24–48 hours. We give you a precise turnaround estimate before any work begins — no surprises.',
    },
    {
      question: 'Do you use genuine, original parts?',
      answer: "Always. We source genuine OEM components or certified-equivalent parts — never low-grade aftermarket alternatives. Before any part is installed, we show you its serial number so you can independently verify its authenticity on the manufacturer's website.",
    },
    {
      question: 'What does the repair warranty cover?',
      answer: 'All repairs are backed by a parts-and-labour warranty. The specific period depends on the repair type — typically 90 days for screen replacements and 6 months for battery replacements. Your digital invoice includes the full warranty terms clearly stated.',
    },
    {
      question: 'Is my data safe during the repair process?',
      answer: "We operate a strict no-password, no-OTP policy. We never ask for your login credentials, and hardware repairs do not require access to your personal data. If a software repair genuinely requires OS access, we'll ask you to create a temporary guest account or be present throughout.",
    },
    {
      question: 'How does the free doorstep pickup work?',
      answer: 'Simple — call or WhatsApp us to schedule a time, and one of our technicians will collect your device from your home or office. Once repaired, we return it to the same address. The pickup and drop-off service is completely free with no minimum repair value.',
    },
    {
      question: 'Do you provide on-site or remote support?',
      answer: "Yes to both. For software-only issues — virus removal, OS reinstallation, software configuration — we offer full remote support via a secure screen-sharing session. For hardware repairs that require physical attention, we can visit your home or office, or you're welcome to bring the device to our South Bopal centre.",
    },
    {
      question: 'What does a repair cost, and how is pricing determined?',
      answer: "Every quote is specific to your device model, damage type, and the parts required — so we don't publish a generic price list that might be inaccurate for your situation. Contact us and we'll give you a transparent, itemised estimate at no charge. You approve the quote before we touch anything.",
    },
    {
      question: 'How do I receive my invoice and track the repair?',
      answer: "When your repair is complete you'll receive a digital invoice via WhatsApp or email, itemising the parts used, labour, and your warranty terms. You can message us on WhatsApp at any point for a real-time status update on your device.",
    },
  ];

  const testimonialData = [
    {
      name: 'Arjun Patel',
      device: 'Software Engineer · Google Review',
      quote: 'My MacBook Pro had a liquid damage issue and every other shop quoted me ₹25,000+. Robuzta diagnosed it in an hour, fixed the board-level fault, and had it back to me the same evening for a fraction of that. Outstanding.',
      avatar: 'AP',
      stars: 5,
    },
    {
      name: 'Rohan Shah',
      device: 'Content Creator · Justdial Review',
      quote: 'Dropped off my gaming PC for a GPU replacement. They showed me the OEM card with its serial number before fitting it. Done in two hours. The transparency is rare — you can tell these guys actually take pride in the work.',
      avatar: 'RS',
      stars: 5,
    },
    {
      name: 'Priya Mehta',
      device: 'Entrepreneur · Instagram Review',
      quote: 'Used the doorstep pickup service — they collected my water-damaged iPhone, repaired it, and delivered it back within the day. No password was ever asked. Exactly the kind of service I was hoping for.',
      avatar: 'PM',
      stars: 5,
    },
    {
      name: 'Vikram Desai',
      device: 'Architect · Google Review',
      quote: "Brought in a Microsoft Surface Pro 7 with a shattered screen. Most places wouldn't touch it. Robuzta had the part in stock and replaced it while I waited. Pricing was fair and the screen looks factory-new.",
      avatar: 'VD',
      stars: 4,
    },
    {
      name: 'Nisha Kapoor',
      device: 'Office Manager · Google Review',
      quote: 'Our office had three laptops with virus infections. Robuzta cleaned all three, installed proper security, and recovered our files — fully remote. Quick, professional, and they explained everything clearly.',
      avatar: 'NK',
      stars: 5,
    },
  ];

  const jsonLdData = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Robuzta Techlabs',
    description: 'Multi-brand device repair specialists for laptops, MacBooks, phones, tablets, Microsoft Surface, and gaming PCs.',
    url: 'https://robuzta.com/',
    telephone: '+91-999-245-2459',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '103, Sun South Winds, Safal Parisar Rd',
      addressLocality: 'South Bopal, Ahmedabad',
      addressRegion: 'Gujarat',
      postalCode: '380057',
      addressCountry: 'IN',
    },
  };

  return (
    <>
      <SEO
        title="Laptop, Phone & MacBook Repair in Ahmedabad | Robuzta Techlabs"
        description="Ahmedabad's highest-rated device repair centre. ~3-hour turnaround, genuine OEM parts, warranty on every repair, free doorstep pickup. Rated 4.8★."
        canonical="https://robuzta.com/"
        jsonLd={jsonLdData}
      />

      <main id="main-content">
        {/* HERO SECTION */}
        <section id="hero" aria-label="Hero — Robuzta Techlabs device repair">
          {/* Swiper Hero Background Image Carousel */}
          <Swiper
            modules={[EffectFade, Autoplay]}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            loop={true}
            speed={950}
            autoplay={{
              delay: 2600,
              disableOnInteraction: false,
            }}
            allowTouchMove={false}
            className="swiper-hero-bg"
            aria-hidden="true"
          >
            <SwiperSlide>
              <img src="/assets/images/hero-slide-1.png" alt="" className="hero-slide-img" />
            </SwiperSlide>
            <SwiperSlide>
              <img src="/assets/images/hero-slide-2.png" alt="" className="hero-slide-img" />
            </SwiperSlide>
            <SwiperSlide>
              <img src="/assets/images/hero-slide-3.png" alt="" className="hero-slide-img" />
            </SwiperSlide>
            <SwiperSlide>
              <img src="/assets/images/hero-bg.png" alt="" className="hero-slide-img" />
            </SwiperSlide>
          </Swiper>

          {/* Three.js interactive WebGL canvas */}
          <Hero3D />

          {/* Dark overlay */}
          <div className="hero-overlay" aria-hidden="true"></div>

          <div className="container" style={{ paddingTop: 'var(--nav-height)' }}>
            <div className="hero-content" data-aos="fade-up">
              {/* Dynamic Real-time Status Badge */}
              <div
                className={`hero-tag ${!storeStatus.isOpen ? 'closed' : ''}`}
                role="status"
                aria-label={storeStatus.isOpen ? 'Currently open for repairs' : 'Currently closed for repairs'}
              >
                <span className={`hero-tag-dot ${!storeStatus.isOpen ? 'closed' : ''}`} aria-hidden="true"></span>
                <span className={`hero-tag-text ${!storeStatus.isOpen ? 'closed' : ''}`}>
                  {storeStatus.text}
                </span>
              </div>

              {/* Headline */}
              <h1 className="display-1 hero-title">
                <span className="line-1">Your Device.<br />Back to Life.</span>
                <span className="line-accent">Fast & Guaranteed.</span>
              </h1>

              {/* Subline */}
              <p className="hero-sub">
                Ahmedabad's highest-rated device repair centre. Expert repairs for laptops, MacBooks, phones, tablets & gaming PCs. ~3-hour turnaround, genuine OEM parts, warranty on every repair, free doorstep pickup.
              </p>

              {/* CTAs */}
              <div className="hero-cta">
                <Link to="/contact" className="btn btn-primary btn-lg" id="hero-book-btn">
                  <i className="fa-solid fa-wrench" aria-hidden="true"></i> Book a Repair
                </Link>
                <Link to="/services" className="btn btn-secondary btn-lg">
                  See All Services <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                </Link>
              </div>

              {/* Trust bar */}
              <div className="hero-trust-bar" aria-label="Key trust signals">
                <div className="hero-trust-item">
                  <i className="fa-solid fa-circle-check" aria-hidden="true"></i>
                  <span>~3-Hr Turnaround</span>
                </div>
                <div className="hero-trust-item">
                  <i className="fa-solid fa-circle-check" aria-hidden="true"></i>
                  <span>Genuine OEM Parts</span>
                </div>
                <div className="hero-trust-item">
                  <i className="fa-solid fa-circle-check" aria-hidden="true"></i>
                  <span>Free Doorstep Pickup</span>
                </div>
                <div className="hero-trust-item">
                  <i className="fa-solid fa-star" aria-hidden="true"></i>
                  <span>4.8★ Rated</span>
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
        <section id="services" className="section" aria-labelledby="services-heading">
          <div className="container">
            <div className="section-header section-header--center" data-aos="fade-up">
              <p className="section-tag">What We Repair</p>
              <h2 className="heading-1" id="services-heading">Every Brand. Every Problem.</h2>
            </div>

            <div className="services-grid">
              <div className="card service-card" data-aos="fade-up" data-aos-delay="60">
                <div className="service-icon-wrap">
                  <img src="/assets/images/service-phone.png" alt="Phone repair at Robuzta Techlabs" />
                </div>
                <h3 className="service-card-title">Smartphone & iPhone</h3>
                <p className="service-card-desc">Screen replacement, battery swap, charging port, camera repair, and water damage recovery for iPhone, Samsung, OnePlus & more.</p>
                <div className="service-tags">
                  <span className="service-tag">Apple</span>
                  <span className="service-tag">Samsung</span>
                  <span className="service-tag">OnePlus</span>
                  <span className="service-tag">Pixel</span>
                </div>
                <Link to="/services#phone" className="service-card-link">View Details <i className="fa-solid fa-arrow-right"></i></Link>
              </div>

              <div className="card service-card" data-aos="fade-up" data-aos-delay="120">
                <div className="service-icon-wrap">
                  <img src="/assets/images/service-laptop.png" alt="Laptop repair at Robuzta Techlabs" />
                </div>
                <h3 className="service-card-title">Laptop & Windows PC</h3>
                <p className="service-card-desc">Screen, battery, keyboard, motherboard repair, SSD upgrade, liquid damage recovery, and hinge repair for Dell, HP, Lenovo & Asus.</p>
                <div className="service-tags">
                  <span className="service-tag">Dell</span>
                  <span className="service-tag">HP</span>
                  <span className="service-tag">Lenovo</span>
                  <span className="service-tag">Asus</span>
                </div>
                <Link to="/services#laptop" className="service-card-link">View Details <i className="fa-solid fa-arrow-right"></i></Link>
              </div>

              <div className="card service-card" data-aos="fade-up" data-aos-delay="180">
                <div className="service-icon-wrap">
                  <img src="/assets/images/service-macbook.png" alt="MacBook repair at Robuzta Techlabs" />
                </div>
                <h3 className="service-card-title">MacBook & Apple Mac</h3>
                <p className="service-card-desc">Component-level logic board repair, Retina display replacement, battery swap, and water damage restoration at half official prices.</p>
                <div className="service-tags">
                  <span className="service-tag">MacBook Pro</span>
                  <span className="service-tag">MacBook Air</span>
                  <span className="service-tag">M1/M2/M3</span>
                </div>
                <Link to="/services#macbook" className="service-card-link">View Details <i className="fa-solid fa-arrow-right"></i></Link>
              </div>

              <div className="card service-card" data-aos="fade-up" data-aos-delay="240">
                <div className="service-icon-wrap">
                  <img src="/assets/images/service-surface.png" alt="Microsoft Surface repair at Robuzta Techlabs" />
                </div>
                <h3 className="service-card-title">Microsoft Surface</h3>
                <p className="service-card-desc">PixelSense display replacement, battery swap, charging port, and motherboard repair for Surface Pro, Book, Laptop & Studio.</p>
                <div className="service-tags">
                  <span className="service-tag">Surface Pro</span>
                  <span className="service-tag">Surface Laptop</span>
                </div>
                <Link to="/services#surface" className="service-card-link">View Details <i className="fa-solid fa-arrow-right"></i></Link>
              </div>
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section id="why-us" className="section section--alt" aria-labelledby="why-heading">
          <div className="container">
            <div className="section-header section-header--center" data-aos="fade-up">
              <p className="section-tag">Why Robuzta</p>
              <h2 className="heading-1" id="why-heading">Built on Speed, Transparency & Pride</h2>
            </div>

            <div className="trust-grid">
              <div className="trust-item" data-aos="fade-up" data-aos-delay="60">
                <div className="trust-icon"><i className="fa-solid fa-bolt" aria-hidden="true"></i></div>
                <div>
                  <h3 className="trust-item-title">~3-Hour Turnaround</h3>
                  <p className="trust-item-desc">Most repairs completed the same day. Drop off in the morning, pick up before evening.</p>
                </div>
              </div>

              <div className="trust-item" data-aos="fade-up" data-aos-delay="120">
                <div className="trust-icon"><i className="fa-solid fa-shield-halved" aria-hidden="true"></i></div>
                <div>
                  <h3 className="trust-item-title">Genuine OEM Parts</h3>
                  <p className="trust-item-desc">We show you the original part and serial number before installation. Guaranteed quality.</p>
                </div>
              </div>

              <div className="trust-item" data-aos="fade-up" data-aos-delay="180">
                <div className="trust-icon"><i className="fa-solid fa-file-contract" aria-hidden="true"></i></div>
                <div>
                  <h3 className="trust-item-title">Warranty on Every Job</h3>
                  <p className="trust-item-desc">Parts & labor backed by our hassle-free warranty. Digital invoice provided.</p>
                </div>
              </div>

              <div className="trust-item" data-aos="fade-up" data-aos-delay="240">
                <div className="trust-icon"><i className="fa-solid fa-truck" aria-hidden="true"></i></div>
                <div>
                  <h3 className="trust-item-title">Free Doorstep Pickup</h3>
                  <p className="trust-item-desc">Can't make it to South Bopal? We'll pick up and deliver your device anywhere in Ahmedabad.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STATS BAND */}
        <section className="stats-band" aria-label="Key statistics">
          <div className="container">
            <div className="stats-grid">
              <StatsCounter target="10" suffix="+" label="Years in Business" />
              <StatsCounter target="5000" suffix="+" label="Happy Clients" />
              <StatsCounter target="8000" suffix="+" label="Devices Repaired" />
              <StatsCounter target="4.8" decimals={1} suffix="★" label="Avg. Customer Rating" />
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section id="testimonials" className="section section--alt testimonials-section" aria-labelledby="testimonials-heading">
          <div className="container">
            <div className="section-header section-header--center" data-aos="fade-up">
              <p className="section-tag">What Customers Say</p>
              <h2 className="heading-1" id="testimonials-heading">Trusted by Thousands in Ahmedabad</h2>
            </div>
            <TestimonialsSwiper testimonials={testimonialData} />
          </div>
        </section>

        {/* FAQ ACCORDION */}
        <section id="faq" className="section" aria-labelledby="faq-heading">
          <div className="container">
            <div className="section-header section-header--center" data-aos="fade-up">
              <p className="section-tag">FAQ</p>
              <h2 className="heading-1" id="faq-heading">Questions We Hear Every Day</h2>
              <p>Can't find your answer here? Call us — we're happy to talk through any repair scenario.</p>
            </div>
            <FAQAccordion items={faqData} />
          </div>
        </section>

        {/* QUOTE FORM SECTION */}
        <section id="quote" className="section form-section" aria-labelledby="form-heading">
          <div className="container">
            <div className="form-wrap">
              <div className="form-info" data-aos="fade-right">
                <p className="section-tag">Get In Touch</p>
                <h2 className="heading-1 form-info-title" id="form-heading">Tell Us About Your Device</h2>
                <p className="form-info-desc">
                  Fill in the form and we'll respond within a few hours — usually much faster. Prefer to talk? Call or WhatsApp us directly.
                </p>

                <div className="form-contact-items">
                  <div className="form-contact-item">
                    <div className="form-contact-icon" aria-hidden="true"><i className="fa-solid fa-phone"></i></div>
                    <div>
                      <p className="form-contact-label">Call / WhatsApp</p>
                      <a href="tel:+919992452459" className="form-contact-val">+91 999 245 2459</a>
                    </div>
                  </div>
                  <div className="form-contact-item">
                    <div className="form-contact-icon" aria-hidden="true"><i className="fa-solid fa-envelope"></i></div>
                    <div>
                      <p className="form-contact-label">Email</p>
                      <a href="mailto:info@robuzta.com" className="form-contact-val">info@robuzta.com</a>
                    </div>
                  </div>
                  <div className="form-contact-item">
                    <div className="form-contact-icon" aria-hidden="true"><i className="fa-solid fa-location-dot"></i></div>
                    <div>
                      <p className="form-contact-label">Walk-In Centre</p>
                      <p className="form-contact-val">103, Sun South Winds, Safal Parisar Rd,<br />South Bopal, Ahmedabad 380057</p>
                    </div>
                  </div>
                  <div className="form-contact-item">
                    <div className="form-contact-icon" aria-hidden="true"><i className="fa-solid fa-clock"></i></div>
                    <div>
                      <p className="form-contact-label">Hours</p>
                      <p className="form-contact-val">Open Daily · 11:00 AM – 7:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              <div data-aos="fade-left" data-aos-delay="100">
                <QuoteForm />
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
