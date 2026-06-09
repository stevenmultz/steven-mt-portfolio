"use client";

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import './ContactForm.css';

export default function ContactForm() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  useGSAP(() => {
    gsap.fromTo('.contact-animate',
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      }
    );
  }, { scope: containerRef });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Mock API call
    setTimeout(() => {
      setFormStatus('success');
    }, 1500);
  };

  return (
    <div className="contact-container" ref={containerRef} id="contact">
      <div className="contact-header contact-animate">
        <h2>Let's build something beautiful.</h2>
        <p>Tell us about your next project.</p>
      </div>

      {formStatus === 'success' ? (
        <div className="contact-success contact-animate">
          <div className="logo-box logo-green" style={{ width: 48, height: 48, borderRadius: '50%', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: 20 }}>✓</div>
          <h3>Message Received</h3>
          <p>We'll get back to you within 24 hours.</p>
        </div>
      ) : (
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group contact-animate">
            <label htmlFor="name">Name</label>
            <input type="text" id="name" required placeholder="John Doe" />
          </div>
          <div className="form-group contact-animate">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" required placeholder="stevenmulya@gmail.com" />
          </div>
          <div className="form-group contact-animate">
            <label htmlFor="message">Message</label>
            <textarea id="message" rows={4} required placeholder="Tell us about your vision..."></textarea>
          </div>
          <button 
            type="submit" 
            className={`btn-primary contact-animate submit-btn ${formStatus === 'submitting' ? 'loading' : ''}`}
            disabled={formStatus === 'submitting'}
          >
            {formStatus === 'submitting' ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      )}
    </div>
  );
}
