import React from 'react';
import Logo from '../ui/Logo';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-simple">
      <div className="footer-center-content">
        <h2 className="footer-title-massive" style={{ fontFamily: "var(--font-geist-pixel-square), sans-serif", fontWeight: 'bold', WebkitFontSmoothing: 'none', letterSpacing: '2px' }}>
          MULA TAMA
        </h2>
        <div className="footer-credits-center">
          a portfolio by <span style={{ fontFamily: "var(--font-geist-pixel-square), sans-serif", fontWeight: 'bold' }}>steven mulya</span>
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
