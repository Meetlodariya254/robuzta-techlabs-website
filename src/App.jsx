import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';

import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import BlogPost1 from './pages/BlogPost1';
import BlogPost2 from './pages/BlogPost2';
import NotFound from './pages/NotFound';
import PortfolioDemo from './pages/PortfolioDemo';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/index.html" element={<Home />} />

        <Route path="/services" element={<Services />} />
        <Route path="/services.html" element={<Services />} />

        <Route path="/about" element={<About />} />
        <Route path="/about.html" element={<About />} />

        <Route path="/contact" element={<Contact />} />
        <Route path="/contact.html" element={<Contact />} />

        <Route path="/blog" element={<Blog />} />
        <Route path="/blog.html" element={<Blog />} />

        <Route path="/blog/battery-replacement" element={<BlogPost1 />} />
        <Route path="/blog-post-1.html" element={<BlogPost1 />} />

        <Route path="/blog/screen-crack-vs-lcd" element={<BlogPost2 />} />
        <Route path="/blog-post-2.html" element={<BlogPost2 />} />

        <Route path="/portfolio-liquid-nav-demo" element={<PortfolioDemo />} />
        <Route path="/portfolio-liquid-nav-demo.html" element={<PortfolioDemo />} />

        <Route path="/404.html" element={<NotFound />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
}
