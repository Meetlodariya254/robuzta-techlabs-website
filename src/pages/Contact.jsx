import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import SEO from '../components/SEO';
import QuoteForm from '../components/QuoteForm';

export default function Contact() {
  useEffect(() => {
    AOS.init({ duration: 600, once: true });
  }, []);

  return (
    <>
      <SEO
        title="Contact Us & Book Repair | Robuzta Techlabs Ahmedabad"
        description="Visit Robuzta Techlabs in Navrangpura, Ahmedabad or request free doorstep pickup. Call +91 98765 43210 for instant repair assistance."
        canonical="https://robuzta.com/contact"
      />

      <main id="main-content">
        <section className="page-hero">
          <div className="container">
            <div className="breadcrumb">
              <Link to="/">Home</Link>
              <span className="breadcrumb-sep">/</span>
              <span>Contact</span>
            </div>
            <h1 className="display-2" style={{ marginBottom: '1rem' }}>Contact & Lab Location</h1>
            <p className="body-lg text-muted" style={{ maxWidth: '60ch' }}>
              Have questions about your device repair? Visit our laboratory, call our technicians directly, or request free pickup.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="contact-grid">
              <div data-aos="fade-right">
                <div className="contact-info-card">
                  <h3 className="heading-3" style={{ marginBottom: '1.5rem' }}>Lab Contact Info</h3>

                  <div className="contact-detail">
                    <div className="contact-detail-icon"><i className="fa-solid fa-location-dot"></i></div>
                    <div>
                      <div className="contact-detail-title">LAB ADDRESS</div>
                      <div className="contact-detail-val">Shop 12, Tech Square, CG Road, Navrangpura, Ahmedabad, GJ 380009</div>
                    </div>
                  </div>

                  <div className="contact-detail">
                    <div className="contact-detail-icon"><i className="fa-solid fa-phone"></i></div>
                    <div>
                      <div className="contact-detail-title">CALL / WHATSAPP</div>
                      <div className="contact-detail-val"><a href="tel:+919876543210">+91 98765 43210</a></div>
                    </div>
                  </div>

                  <div className="contact-detail">
                    <div className="contact-detail-icon"><i className="fa-solid fa-envelope"></i></div>
                    <div>
                      <div className="contact-detail-title">EMAIL SUPPORT</div>
                      <div className="contact-detail-val"><a href="mailto:support@robuzta.com">support@robuzta.com</a></div>
                    </div>
                  </div>

                  <div className="contact-detail">
                    <div className="contact-detail-icon"><i className="fa-solid fa-clock"></i></div>
                    <div>
                      <div className="contact-detail-title">WORKING HOURS</div>
                      <div className="contact-detail-val">Monday – Sunday: 10:00 AM – 8:00 PM</div>
                    </div>
                  </div>
                </div>

                <div className="map-container">
                  <iframe
                    title="Robuzta Techlabs Map"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.9568910408545!2d72.5574!3d23.03!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDAxJzebzE4LjAiTiA3MsKwMzMnMjYuNiJF!5e0!3m2!1sen!2sin!4v1650000000000!5m2!1sen!2sin"
                    allowFullScreen=""
                    loading="lazy"
                  ></iframe>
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
