import React from 'react';
import Logo from '../ui/Logo';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-simple">
      {/* Marquee Section */}
      <div className="footer-marquee-container">
        <div className="footer-marquee-content">
          <span className="footer-marquee-text">Open to full-time, contract, or freelance work — remote or onsite abroad with visa sponsorship.</span>
          <span className="footer-marquee-text" style={{ opacity: 0.5 }}>•</span>
          <span className="footer-marquee-text">Open to full-time, contract, or freelance work — remote or onsite abroad with visa sponsorship.</span>
          <span className="footer-marquee-text" style={{ opacity: 0.5 }}>•</span>
          <span className="footer-marquee-text">Open to full-time, contract, or freelance work — remote or onsite abroad with visa sponsorship.</span>
          <span className="footer-marquee-text" style={{ opacity: 0.5 }}>•</span>
          <span className="footer-marquee-text">Open to full-time, contract, or freelance work — remote or onsite abroad with visa sponsorship.</span>
          <span className="footer-marquee-text" style={{ opacity: 0.5 }}>•</span>
        </div>
      </div>

      <div className="footer-center-content">
        <h2 className="footer-title-massive" style={{ fontFamily: "var(--font-digital-disco)", fontWeight: 'normal', WebkitFontSmoothing: 'none', letterSpacing: '2px' }}>
          mulatama
        </h2>
        <div className="footer-credits-center">
          a portfolio by steven mulya
        </div>
        <div className="footer-copyright-center">
          &copy; {currentYear}
        </div>
        <div className="footer-logo-wrapper">
          <Logo iconOnly={true} />
        </div>
      </div>
    </footer>
  );
}
