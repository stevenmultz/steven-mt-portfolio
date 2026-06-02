"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import './Footer.css';
import Logo from './Logo';
import { openContactModal } from '@/lib/events';
import FooterContactSlider from './FooterContactSlider';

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
    <footer className="footer section container" id="global-footer">
      <div className="footer-split-layout">
        
        {/* Left Side: Footer Branding and Links */}
        <div className="footer-left">
          {/* Massive Typography Background */}
          <div className="footer-massive-text" aria-hidden="true">
            STEVEN MULYA
          </div>

          <div className="footer-brand-content">
            <Logo />
            <p className="footer-tagline">Crafting digital experiences that inspire and perform. Let's build something extraordinary together.</p>
            <p className="footer-location-time">
              Jakarta, Indonesia<br/>
              {wibTime}
            </p>
          </div>
          
          <div className="footer-links">
            <div className="footer-column">
              <h4>Navigate</h4>
              <Link href="/">Home</Link>
              <Link href="/projects">Projects</Link>
            </div>
            <div className="footer-column">
              <h4>Connect</h4>
              <div className="footer-text-links">
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a href="mailto:stevenmulya@gmail.com">Email</a>
                <a href="https://wa.me/6287773298907" target="_blank" rel="noopener noreferrer">WhatsApp</a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Multi-Step Slider */}
        <FooterContactSlider />

      </div>
      <div className="footer-bottom">
        <p className="copyright-text">&copy; {new Date().getFullYear()} Steven Tjendratama. All rights reserved.</p>
      </div>
    </footer>
  );
}
