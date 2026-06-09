"use client";

import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Logo from './Logo';
import './Footer.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const [wibTime, setWibTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = { 
        timeZone: 'Asia/Jakarta',
        hour: '2-digit', 
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      };
      setWibTime(now.toLocaleTimeString('en-GB', options) + ' WIB');
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useGSAP(() => {
    // Parallax effect for the footer
    gsap.fromTo(footerRef.current, 
      { y: 50 },
      {
        y: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top bottom',
          end: 'bottom bottom',
          scrub: true
        }
      }
    );
  }, { scope: footerRef });

  return (
    <footer className="footer-v3" id="contact" ref={footerRef}>
      
      {/* Marquee */}
      <div className="footer-marquee-container">
        <div style={{ display: 'flex', width: 'fit-content' }}>
          <span className="footer-marquee-text">OPEN FOR WORK • HIRE ME • LET'S TALK • AVAILABLE FOR FREELANCE • </span>
          <span className="footer-marquee-text">OPEN FOR WORK • HIRE ME • LET'S TALK • AVAILABLE FOR FREELANCE • </span>
        </div>
      </div>

      <div className="footer-v3-content">
        <div className="container">
          
          <div className="footer-v3-grid">
            {/* Column 1: Logo & Time */}
            <div className="footer-v3-col footer-brand">
              <div style={{ transform: 'scale(0.8)', transformOrigin: 'left top', marginBottom: '2rem' }}>
                <Logo />
              </div>
              <div className="footer-v3-time-box">
                <span className="fv3-label">Local Time</span>
                <span className="fv3-value">{wibTime}</span>
                <span className="fv3-sub">Jakarta, Indonesia</span>
              </div>
            </div>

            {/* Column 2: Navigation */}
            <div className="footer-v3-col">
              <span className="fv3-label">Navigation</span>
              <nav className="fv3-nav">
                <a href="#about">About</a>
                <a href="#services">Services</a>
                <a href="#works">Projects</a>
                <a href="#features">Features</a>
              </nav>
            </div>

            {/* Column 3: Contact & Socials */}
            <div className="footer-v3-col">
              <span className="fv3-label">Contact</span>
              <a href="mailto:stevenmulya@gmail.com" className="fv3-email">stevenmulya@gmail.com</a>
              
              <span className="fv3-label" style={{ marginTop: '2.5rem' }}>Socials</span>
              <div className="fv3-socials">
                <a href="https://linkedin.com/in/stevenmulya" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
                <a href="https://github.com/stevenmulya" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
                <a href="https://wa.me/6287773298907" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
              </div>
            </div>
          </div>

          {/* Bottom Row */}
          <div className="footer-v3-bottom">
            <div className="fv3-copyright">
              &copy; {new Date().getFullYear()} Steven Tjendratama. All rights reserved.
            </div>
            <div className="fv3-updated">
              Last updated: {new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
            </div>
          </div>

        </div>
      </div>
      
    </footer>
  );
}
