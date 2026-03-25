"use client";

import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="container animate-fade-in" style={{maxWidth: '600px'}}>
      <h1 style={{textAlign: 'center', margin: '2rem 0'}}>Contact Us</h1>
      <div className="card">
        {submitted ? (
          <div style={{color: 'var(--primary-color)', textAlign: 'center', padding: '2rem 0'}}>
            <h2>Message Sent!</h2>
            <p>We'll get back to you shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Name</label>
              <input type="text" required placeholder="Enter your name" />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" required placeholder="Enter your email" />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea 
                required 
                placeholder="How can we help?" 
                style={{width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-color)', minHeight: '120px', fontSize: '1rem', fontFamily: 'inherit'}}
              />
            </div>
            <button type="submit" className="btn btn-primary" style={{width: '100%'}}>Send Message</button>
          </form>
        )}
      </div>
    </div>
  );
}
