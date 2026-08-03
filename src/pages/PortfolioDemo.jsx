import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

export default function PortfolioDemo() {
  return (
    <>
      <SEO
        title="Liquid Navigation Capsule Demo | Robuzta Techlabs Showcase"
        description="Interactive demonstration of the high-performance liquid capsule navigation pill indicator developed for Robuzta Techlabs."
        canonical="https://robuzta.com/portfolio-liquid-nav-demo"
      />

      <main id="main-content">
        <section className="page-hero">
          <div className="container">
            <div className="breadcrumb">
              <Link to="/">Home</Link>
              <span className="breadcrumb-sep">/</span>
              <span>Portfolio Demo</span>
            </div>
            <h1 className="display-2" style={{ marginBottom: '1rem' }}>Liquid Navigation Indicator Showcase</h1>
            <p className="body-lg text-muted" style={{ maxWidth: '60ch' }}>
              Custom zero-layout-shift liquid capsule active indicator built with pure CSS spring physics, GPU acceleration, and viscous stretch keyframes.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container" style={{ textAlign: 'center' }}>
            <p className="text-muted" style={{ marginBottom: '2rem' }}>
              Click between different navigation links in the header above to observe the organic stretching deformation and glossy sheen reflection!
            </p>
            <Link to="/" className="btn btn-primary btn-lg">Back to Homepage</Link>
          </div>
        </section>
      </main>
    </>
  );
}
