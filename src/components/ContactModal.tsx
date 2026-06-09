"use client";

import { useEffect, useState } from 'react';
import { OPEN_CONTACT_MODAL } from '@/lib/events';
import './ContactModal.css';

export default function ContactModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    
    // Add escape key listener
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    window.addEventListener(OPEN_CONTACT_MODAL, handleOpen);
    window.addEventListener('keydown', handleKeyDown);
    
    return () => {
      window.removeEventListener(OPEN_CONTACT_MODAL, handleOpen);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
      // Reset form if closed
      if (formStatus === 'success') {
        setTimeout(() => setFormStatus('idle'), 300);
      }
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, formStatus]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    setTimeout(() => {
      setFormStatus('success');
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={() => setIsOpen(false)}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={() => setIsOpen(false)}>&times;</button>
        
        <div className="modal-header">
          <h2>Let's build something extraordinary.</h2>
          <p>Fill out the details below and we will be in touch shortly.</p>
        </div>

        {formStatus === 'success' ? (
          <div className="modal-success">
            <div className="success-icon">✓</div>
            <h3>Message Received</h3>
            <p>Thank you for reaching out. We will get back to you within 24 hours.</p>
            <button className="btn-primary" onClick={() => setIsOpen(false)} style={{marginTop: '2rem'}}>Close</button>
          </div>
        ) : (
          <form className="modal-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" required placeholder="Steven Tjendratama" />
              </div>
              <div className="form-group">
                <label htmlFor="number">Phone Number</label>
                <input type="tel" id="number" placeholder="+62 877 7329 8907" />
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" required placeholder="stevenmulya@gmail.com" />
              </div>
              <div className="form-group">
                <label htmlFor="country">Country</label>
                <input type="text" id="country" required placeholder="United States" />
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" rows={4} required placeholder="Tell us about your vision..."></textarea>
            </div>
            
            <button 
              type="submit" 
              className={`btn-primary submit-btn ${formStatus === 'submitting' ? 'loading' : ''}`}
              disabled={formStatus === 'submitting'}
            >
              {formStatus === 'submitting' ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
