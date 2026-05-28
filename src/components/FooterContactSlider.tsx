"use client";

import { useState } from 'react';
import './FooterContactSlider.css';

export default function FooterContactSlider() {
  const [step, setStep] = useState(1);
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleNext = (e: React.MouseEvent) => {
    e.preventDefault();
    if (step < 3) setStep(step + 1);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.preventDefault();
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    setTimeout(() => {
      setFormStatus('success');
      setTimeout(() => {
        setStep(1);
        setFormStatus('idle');
      }, 3000);
    }, 1500);
  };

  return (
    <div className="footer-slider-container">
      
      <div className="slider-viewport">
        <form 
          className="slider-track" 
          style={{ transform: `translateX(-${(step - 1) * 100}%)` }}
          onSubmit={handleSubmit}
        >
          
          {/* Step 1: Blue */}
          <div className="slider-slide bg-blue">
            <div className="slide-content">
              <h3>Just 3 steps to connect. Say hello, or let's discuss your next big idea.</h3>
            </div>
            <div className="slider-actions">
              <div></div>
              <button className="slider-btn" onClick={(e) => { e.preventDefault(); setStep(2); }}>Next</button>
            </div>
          </div>

          {/* Step 2: Yellow */}
          <div className="slider-slide bg-yellow" style={{ color: 'var(--color-text)' }}>
            <div className="slide-content">
              <h3>Step 1: Tell us who you are</h3>
              <div className="slide-inputs mt-sm">
                <input type="text" placeholder="Name" required />
                <input type="email" placeholder="Email" required />
                <input type="tel" placeholder="Number" />
                <input type="text" placeholder="Country" required />
              </div>
            </div>
            <div className="slider-actions">
              <button className="slider-btn-outline" onClick={(e) => { e.preventDefault(); setStep(1); }}>Back</button>
              <button className="slider-btn" style={{ color: 'var(--color-text)', borderColor: 'var(--color-text)' }} onClick={(e) => { e.preventDefault(); setStep(3); }}>Next</button>
            </div>
          </div>

          {/* Step 3: Green */}
          <div className="slider-slide bg-green">
            <div className="slide-content">
              <h3>Step 2: What's on your mind?</h3>
              <textarea className="mt-sm" placeholder="Your message..." rows={3} required></textarea>
            </div>
            <div className="slider-actions">
              <button className="slider-btn-outline" onClick={(e) => { e.preventDefault(); setStep(2); }}>Back</button>
              <button className="slider-btn" onClick={(e) => { e.preventDefault(); setStep(4); }}>Next</button>
            </div>
          </div>

          {/* Step 4: Red */}
          <div className="slider-slide bg-red">
            {formStatus === 'success' ? (
              <div className="slide-content" style={{ textAlign: 'center' }}>
                <h3>Message Sent!</h3>
              </div>
            ) : (
              <>
                <div className="slide-content">
                  <h3>Step 3: Ready to launch?</h3>
                </div>
                <div className="slider-actions">
                  <button className="slider-btn-outline" onClick={(e) => { e.preventDefault(); setStep(3); }}>Back</button>
                  <button type="submit" className="slider-btn" disabled={formStatus === 'submitting'}>
                    {formStatus === 'submitting' ? 'Sending...' : 'Submit'}
                  </button>
                </div>
              </>
            )}
          </div>

        </form>
      </div>

      {/* Colored Stripe Indexes */}
      <div className="slider-indexes">
        <div className={`index-stripe bg-blue ${step === 1 ? 'active' : ''}`} onClick={() => setStep(1)}></div>
        <div className={`index-stripe bg-yellow ${step === 2 ? 'active' : ''}`} onClick={() => setStep(2)}></div>
        <div className={`index-stripe bg-green ${step === 3 ? 'active' : ''}`} onClick={() => setStep(3)}></div>
        <div className={`index-stripe bg-red ${step === 4 ? 'active' : ''}`} onClick={() => setStep(4)}></div>
      </div>
      
    </div>
  );
}
