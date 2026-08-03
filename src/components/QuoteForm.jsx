import React, { useState } from 'react';

export default function QuoteForm({ endpoint = 'https://formspree.io/f/YOUR_FORM_ID' }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    device: 'smartphone',
    brand: '',
    issue: '',
  });

  const [status, setStatus] = useState(null);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Full name is required';
    if (!formData.phone.trim() || formData.phone.length < 10) errs.phone = 'Valid phone number is required';
    if (!formData.issue.trim()) errs.issue = 'Please describe the issue';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('sending');

    try {
      if (endpoint.includes('YOUR_FORM_ID')) {
        // Fallback simulation for demonstration
        await new Promise((resolve) => setTimeout(resolve, 800));
        setStatus('success');
        setFormData({ name: '', phone: '', device: 'smartphone', brand: '', issue: '' });
        return;
      }

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', phone: '', device: 'smartphone', brand: '', issue: '' });
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <form className="quote-form" onSubmit={handleSubmit} noValidate>
      <h3 className="heading-3" style={{ marginBottom: '1.5rem' }}>Request Free Diagnosis</h3>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label" htmlFor="q-name">Your Name *</label>
          <input
            id="q-name"
            type="text"
            className={`form-input ${errors.name ? 'error' : ''}`}
            placeholder="John Doe"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
          {errors.name && <span className="form-error-msg visible">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="q-phone">Phone Number *</label>
          <input
            id="q-phone"
            type="tel"
            className={`form-input ${errors.phone ? 'error' : ''}`}
            placeholder="+91 98765 43210"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            required
          />
          {errors.phone && <span className="form-error-msg visible">{errors.phone}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label" htmlFor="q-device">Device Type *</label>
          <select
            id="q-device"
            className="form-select"
            value={formData.device}
            onChange={(e) => setFormData({ ...formData, device: e.target.value })}
          >
            <option value="smartphone">Smartphone / iPhone</option>
            <option value="laptop">Laptop / MacBook</option>
            <option value="tablet">Tablet / iPad</option>
            <option value="desktop">Desktop PC / Mac</option>
            <option value="other">Other Gadget</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="q-brand">Brand & Model</label>
          <input
            id="q-brand"
            type="text"
            className="form-input"
            placeholder="e.g. iPhone 14 Pro / Dell XPS 15"
            value={formData.brand}
            onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
          />
        </div>
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="q-issue">Describe the Problem *</label>
        <textarea
          id="q-issue"
          className={`form-textarea ${errors.issue ? 'error' : ''}`}
          placeholder="Screen cracked, not turning on, battery draining fast, water damage..."
          value={formData.issue}
          onChange={(e) => setFormData({ ...formData, issue: e.target.value })}
          required
        ></textarea>
        {errors.issue && <span className="form-error-msg visible">{errors.issue}</span>}
      </div>

      <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }}>
        {status === 'sending' ? (
          'Submitting Request...'
        ) : (
          <>
            Submit for Free Estimate <i className="fa-solid fa-paper-plane"></i>
          </>
        )}
      </button>

      {status === 'success' && (
        <div className="form-status success">
          <i className="fa-solid fa-circle-check"></i> Thank you! We received your estimate request. Our lab engineer will call you within 15 minutes.
        </div>
      )}

      {status === 'error' && (
        <div className="form-status error">
          <i className="fa-solid fa-circle-exclamation"></i> Something went wrong. Please call us directly at +91 98765 43210.
        </div>
      )}
    </form>
  );
}
