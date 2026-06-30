import React from 'react';
import Logo from './Logo';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-simple">
      <div className="footer-center-content">
        <h2 className="footer-title-massive" style={{ fontFamily: "'Terminal Grotesque Local', monospace", fontWeight: 'normal', WebkitFontSmoothing: 'none', letterSpacing: '4px', WebkitTextStroke: '2px currentColor' }}>
          MULATAMA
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
