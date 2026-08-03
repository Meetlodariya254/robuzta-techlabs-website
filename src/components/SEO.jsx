import React, { useEffect } from 'react';

export default function SEO({
  title = 'Robuzta Techlabs — Multi-Brand Device Repair & Chip-Level Laboratory Ahmedabad',
  description = 'Ahmedabad’s premier multi-brand device repair laboratory. iPhone, Samsung, MacBook, laptop, tablet, and chip-level BGA repairs with 90-day warranty.',
  canonical = 'https://robuzta.com',
  jsonLd = null,
}) {
  useEffect(() => {
    // Title
    document.title = title;

    // Meta Description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.name = 'description';
      document.head.appendChild(metaDesc);
    }
    metaDesc.content = description;

    // Canonical
    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.rel = 'canonical';
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.href = canonical;

    // JSON-LD
    let scriptJsonLd = document.querySelector('script[type="application/ld+json"]');
    if (jsonLd) {
      if (!scriptJsonLd) {
        scriptJsonLd = document.createElement('script');
        scriptJsonLd.type = 'application/ld+json';
        document.head.appendChild(scriptJsonLd);
      }
      scriptJsonLd.textContent = JSON.stringify(jsonLd);
    } else if (scriptJsonLd) {
      scriptJsonLd.remove();
    }
  }, [title, description, canonical, jsonLd]);

  return null;
}
