import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer id="site-footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Info */}
          <div>
            <Link to="/" className="footer-logo">
              <div className="nav-logo-mark">R</div>
              <div className="nav-logo-text">
                <span className="nav-logo-name">ROBUZTA</span>
                <span className="nav-logo-sub">TECHLABS</span>
              </div>
            </Link>
            <p className="footer-tagline">
              Precision multi-brand device repair laboratory. Certified technicians, genuine parts, same-day diagnosis in Ahmedabad.
            </p>
            <div className="footer-socials">
              <a href="#" className="footer-social" aria-label="Facebook"><i className="fa-brands fa-facebook-f"></i></a>
              <a href="#" className="footer-social" aria-label="Instagram"><i className="fa-brands fa-instagram"></i></a>
              <a href="#" className="footer-social" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in"></i></a>
              <a href="#" className="footer-social" aria-label="WhatsApp"><i className="fa-brands fa-whatsapp"></i></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="footer-col-title">Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/" className="footer-link"><i className="fa-solid fa-chevron-right" style={{ fontSize: '0.7rem' }}></i> Home</Link></li>
              <li><Link to="/services" className="footer-link"><i className="fa-solid fa-chevron-right" style={{ fontSize: '0.7rem' }}></i> Services</Link></li>
              <li><Link to="/about" className="footer-link"><i className="fa-solid fa-chevron-right" style={{ fontSize: '0.7rem' }}></i> About Us</Link></li>
              <li><Link to="/blog" className="footer-link"><i className="fa-solid fa-chevron-right" style={{ fontSize: '0.7rem' }}></i> Tech Blog</Link></li>
              <li><Link to="/contact" className="footer-link"><i className="fa-solid fa-chevron-right" style={{ fontSize: '0.7rem' }}></i> Contact</Link></li>
            </ul>
          </div>

          {/* Service Categories */}
          <div>
            <h4 className="footer-col-title">Repair Services</h4>
            <ul className="footer-links">
              <li><Link to="/services#smartphone" className="footer-link">Smartphone Repair</Link></li>
              <li><Link to="/services#laptop" className="footer-link">Laptop & Desktop</Link></li>
              <li><Link to="/services#tablet" className="footer-link">Tablet & iPad</Link></li>
              <li><Link to="/services#chip-level" className="footer-link">Chip-Level BGA Soldering</Link></li>
              <li><Link to="/services#data-recovery" className="footer-link">Data Recovery</Link></li>
            </ul>
          </div>

          {/* Lab Info & Hours */}
          <div>
            <h4 className="footer-col-title">Workshop Lab</h4>
            <div className="footer-contact-item">
              <i className="fa-solid fa-location-dot"></i>
              <span>Shop 12, Tech Square, CG Road, Navrangpura, Ahmedabad, GJ 380009</span>
            </div>
            <div className="footer-contact-item">
              <i className="fa-solid fa-phone"></i>
              <a href="tel:+919876543210">+91 98765 43210</a>
            </div>
            <div className="footer-contact-item">
              <i className="fa-solid fa-envelope"></i>
              <a href="mailto:support@robuzta.com">support@robuzta.com</a>
            </div>
            <div className="footer-hours">
              <span className="footer-hours-dot"></span> Open Today: 10:00 AM – 8:00 PM
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <div className="footer-copy">
            © {new Date().getFullYear()} Robuzta Techlabs (Sanuma India Pvt. Ltd.). All rights reserved.
          </div>
          <div className="footer-bottom-links">
            <a href="#" className="footer-bottom-link">Privacy Policy</a>
            <a href="#" className="footer-bottom-link">Terms of Service</a>
            <a href="#" className="footer-bottom-link">Warranty Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
