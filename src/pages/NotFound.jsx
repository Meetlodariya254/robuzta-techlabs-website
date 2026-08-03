import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

export default function NotFound() {
  return (
    <>
      <SEO
        title="404 — Page Not Found | Robuzta Techlabs"
        description="The requested page could not be found on Robuzta Techlabs."
        canonical="https://robuzta.com/404"
      />

      <main id="main-content" className="page-404">
        <div className="container">
          <div className="error-code">404</div>
          <h1 className="heading-1" style={{ marginBottom: '1rem' }}>Circuit Connection Lost</h1>
          <p className="text-muted" style={{ maxWidth: '40ch', marginInline: 'auto', marginBottom: '2rem' }}>
            The page or component you are looking for has been moved, renamed, or disconnected from our lab network.
          </p>
          <Link to="/" className="btn btn-primary btn-lg">
            <i className="fa-solid fa-house"></i> Return to Homepage
          </Link>
        </div>
      </main>
    </>
  );
}
