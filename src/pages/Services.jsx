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
        title="Repair Services — Smartphone, Laptop & Chip-Level Repair | Robuzta Techlabs"
        description="Comprehensive repair services in Ahmedabad for iPhones, Android smartphones, MacBooks, Windows laptops, iPad tablets, chip-level BGA reballing & data recovery."
        canonical="https://robuzta.com/services"
      />

      <main id="main-content">
        {/* Page Hero */}
        <section className="page-hero">
          <div className="container">
            <div className="breadcrumb">
              <Link to="/">Home</Link>
              <span className="breadcrumb-sep">/</span>
              <span>Services</span>
            </div>
            <h1 className="display-2" style={{ marginBottom: '1rem' }}>Repair Services & Capabilities</h1>
            <p className="body-lg text-muted" style={{ maxWidth: '60ch' }}>
              Advanced hardware repair laboratory equipped with high-precision ESD-safe workbenches, thermal cameras, and BGA reballing stations.
            </p>
          </div>
        </section>

        {/* Services List */}
        <section className="section">
          <div className="container">
            {/* Smartphone Service */}
            <div className="service-detail" id="smartphone" data-aos="fade-up">
              <div className="service-detail-content">
                <span className="section-tag">MOBILE & SMARTPHONE</span>
                <h2 className="heading-1" style={{ marginBottom: '1rem' }}>Smartphone & iPhone Repair</h2>
                <p className="text-muted">
                  From cracked front glass to dead battery cells and water damage restoration, we service all Apple iPhones, Samsung Galaxy, OnePlus, Google Pixel, Xiaomi, and Vivo devices.
                </p>
                <div className="service-repair-list">
                  <div className="service-repair-item">OLED & LCD Display Replacement</div>
                  <div className="service-repair-item">OEM Battery Health Swap</div>
                  <div className="service-repair-item">USB-C & Lightning Port Fix</div>
                  <div className="service-repair-item">Camera Lens & Sensor Swap</div>
                  <div className="service-repair-item">Speaker & Earpiece Repair</div>
                  <div className="service-repair-item">Back Glass Laser Removal</div>
                </div>
                <div style={{ marginTop: '2rem' }}>
                  <Link to="/contact" className="btn btn-primary">Book Smartphone Repair</Link>
                </div>
              </div>
              <div className="service-detail-visual">
                <img src="/assets/images/service-phone.png" alt="Smartphone Repair" />
              </div>
            </div>

            {/* Laptop Service */}
            <div className="service-detail" id="laptop" data-aos="fade-up">
              <div className="service-detail-content">
                <span className="section-tag">COMPUTING & LAPTOPS</span>
                <h2 className="heading-1" style={{ marginBottom: '1rem' }}>Laptop & MacBook Repair</h2>
                <p className="text-muted">
                  Full-stack diagnosis for Apple MacBook Pro/Air (M1/M2/M3 & Intel), Dell XPS, HP Spectre, Lenovo ThinkPad, and Asus laptops.
                </p>
                <div className="service-repair-list">
                  <div className="service-repair-item">Retina & FHD Display Assembly</div>
                  <div className="service-repair-item">Keyboard & Trackpad Swap</div>
                  <div className="service-repair-item">Hinge Re-anchoring & Body Repair</div>
                  <div className="service-repair-item">NVMe SSD & RAM Upgrades</div>
                  <div className="service-repair-item">Thermal Fan & Repasting</div>
                  <div className="service-repair-item">Liquid Spill Decontamination</div>
                </div>
                <div style={{ marginTop: '2rem' }}>
                  <Link to="/contact" className="btn btn-primary">Book Laptop Repair</Link>
                </div>
              </div>
              <div className="service-detail-visual">
                <img src="/assets/images/service-laptop.png" alt="Laptop Repair" />
              </div>
            </div>

            {/* Chip-Level Service */}
            <div className="service-detail" id="chip-level" data-aos="fade-up">
              <div className="service-detail-content">
                <span className="section-tag">ADVANCED HARDWARE</span>
                <h2 className="heading-1" style={{ marginBottom: '1rem' }}>Chip-Level BGA Micro-Soldering</h2>
                <p className="text-muted">
                  When official centers demand a full motherboard replacement, our micro-soldering specialists identify the exact burnt IC or shorted capacitor and replace it at component level.
                </p>
                <div className="service-repair-list">
                  <div className="service-repair-item">BGA Chipset Reballing</div>
                  <div className="service-repair-item">Power Management IC (PMIC)</div>
                  <div className="service-repair-item">Short Circuit Thermal Imaging</div>
                  <div className="service-repair-item">Corroded PCB Trace Jumpering</div>
                  <div className="service-repair-item">HDMI & Display IC Fix</div>
                  <div className="service-repair-item">BIOS / EFI Chip Reprogramming</div>
                </div>
                <div style={{ marginTop: '2rem' }}>
                  <Link to="/contact" className="btn btn-primary">Request Chip-Level Diagnosis</Link>
                </div>
              </div>
              <div className="service-detail-visual">
                <img src="/assets/images/service-desktop.png" alt="Chip-Level Repair" />
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
