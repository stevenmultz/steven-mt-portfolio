import React from 'react';
import Logo from '../ui/Logo';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-simple">
      <div className="footer-center-content">
        <h2 className="footer-title-massive" style={{ fontFamily: "var(--font-digital-disco)", fontWeight: 'normal', WebkitFontSmoothing: 'none', letterSpacing: '2px' }}>
          mulatama
        </h2>
        <div className="footer-credits-center">
          a portfolio by <span style={{ fontFamily: "var(--font-digital-disco-thin)", fontWeight: 'normal' }}>steven mulya</span>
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
