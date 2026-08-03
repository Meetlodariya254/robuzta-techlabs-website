import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import SEO from '../components/SEO';

export default function Blog() {
  useEffect(() => {
    AOS.init({ duration: 600, once: true });
  }, []);

  return (
    <>
      <SEO
        title="Tech Repair Blog & Troubleshooting Guides | Robuzta Techlabs"
        description="Expert tech repair articles, battery maintenance tips, liquid damage emergency guides, and hardware troubleshooting by certified engineers."
        canonical="https://robuzta.com/blog.html"
      />

      <main id="main-content">
        <section className="page-hero" aria-labelledby="page-title">
          <div className="page-hero-bg" style={{ backgroundImage: "url('/assets/images/services-hero.png')" }}></div>
          <div className="page-hero-overlay"></div>
          <div className="container">
            <nav aria-label="Breadcrumb">
              <ol className="breadcrumb">
                <li><Link to="/">Home</Link></li>
                <span className="breadcrumb-sep">/</span>
                <li aria-current="page">Blog</li>
              </ol>
            </nav>
            <h1 className="display-2" id="page-title" style={{ marginBottom: '1rem' }}>Tech Lab Blog & Guides</h1>
            <p className="body-lg text-muted" style={{ maxWidth: '60ch' }}>
              Practical advice, maintenance tips, and diagnostic guides written by senior hardware engineers.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="blog-grid">
              <article className="blog-card" data-aos="fade-up">
                <div className="blog-card-thumb">
                  <img src="/assets/images/blog-thumb-1.png" alt="5 Signs Your Battery Needs Replacing" />
                </div>
                <div className="blog-card-body">
                  <div className="blog-meta">
                    <span className="blog-cat">BATTERY HEALTH</span>
                    <span>•</span>
                    <span>MAY 12, 2026</span>
                  </div>
                  <h3 className="blog-card-title">5 Signs Your Phone or Laptop Battery Needs Immediate Replacement</h3>
                  <p className="blog-card-excerpt">
                    Is your device swelling, shutting down at 30%, or running hot? Discover the top 5 warning signs before a degraded lithium battery damages your logic board.
                  </p>
                  <Link to="/blog/battery-replacement" className="blog-card-link">
                    Read Full Guide <i className="fa-solid fa-arrow-right"></i>
                  </Link>
                </div>
              </article>

              <article className="blog-card" data-aos="fade-up" data-aos-delay="150">
                <div className="blog-card-thumb">
                  <img src="/assets/images/blog-thumb-2.png" alt="Screen Crack vs LCD Damage" />
                </div>
                <div className="blog-card-body">
                  <div className="blog-meta">
                    <span className="blog-cat">DISPLAY REPAIR</span>
                    <span>•</span>
                    <span>APR 28, 2026</span>
                  </div>
                  <h3 className="blog-card-title">Screen Crack vs. Internal LCD/OLED Damage: How to Tell the Difference</h3>
                  <p className="blog-card-excerpt">
                    Black spots, green vertical lines, or unresponsive touch? Learn how to diagnose whether you only need outer glass refurbished or a complete OLED panel.
                  </p>
                  <Link to="/blog/screen-crack-vs-lcd" className="blog-card-link">
                    Read Full Guide <i className="fa-solid fa-arrow-right"></i>
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
