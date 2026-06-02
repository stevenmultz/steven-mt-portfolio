"use client";

import { useState, useEffect } from 'react';
import './Footer.css';

export default function Footer() {
  const [wibTime, setWibTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const options = { timeZone: 'Asia/Jakarta', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false };
      try {
        const formatter = new Intl.DateTimeFormat('en-US', options as any);
        setWibTime(formatter.format(new Date()) + ' WIB');
      } catch (e) {
        setWibTime('Jakarta Time');
      }
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="footer-minimal bg-black" id="contact">
      <div className="footer-container">
        
        {/* Massive Call to Action */}
        <div className="footer-massive-cta">
          <a href="mailto:stevenmulya@gmail.com" className="cta-link">
            LET'S WORK
            <span className="cta-link-hover"> TOGETHER</span>
          </a>
        </div>

        <div className="footer-divider"></div>

        {/* Info & Links */}
        <div className="footer-info-row">
          <div className="footer-info-col">
            <span className="footer-label">Local Time</span>
            <span className="footer-value">{wibTime}</span>
            <span className="footer-value" style={{color: 'rgba(255,255,255,0.4)', marginTop: '4px'}}>Jakarta, Indonesia</span>
          </div>

          <div className="footer-info-col">
            <span className="footer-label">Socials</span>
            <a href="https://linkedin.com/in/stevenmulya" target="_blank" rel="noopener noreferrer" className="footer-value link-hover">LinkedIn</a>
            <a href="https://github.com/stevenmulya" target="_blank" rel="noopener noreferrer" className="footer-value link-hover">GitHub</a>
            <a href="https://wa.me/6287773298907" target="_blank" rel="noopener noreferrer" className="footer-value link-hover">WhatsApp</a>
          </div>

          <div className="footer-info-col">
            <span className="footer-label">Contact</span>
            <a href="mailto:stevenmulya@gmail.com" className="footer-value link-hover">stevenmulya@gmail.com</a>
            <a href="tel:+6287773298907" className="footer-value link-hover">+6287773298907</a>
          </div>
        </div>

        <div className="footer-copyright">
          <span>&copy; {new Date().getFullYear()} Steven Tjendratama. All rights reserved.</span>
          <span className="back-to-top" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>Back to Top &uarr;</span>
        </div>
      </div>
    </footer>
  );
}
