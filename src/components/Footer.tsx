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
        <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          
          {/* Huge CTA */}
          <div className="immersive-footer-cta">
            <span className="fv3-label" style={{ display: 'block', marginBottom: '1.5rem', color: 'rgba(255,255,255,0.5)' }}>Got a project in mind?</span>
            <a href="mailto:stevenmulya@gmail.com" className="immersive-email-link">stevenmulya@gmail.com</a>
          </div>

          {/* Simple Bottom Row */}
          <div className="immersive-footer-bottom">
            <div className="fv3-copyright">
              &copy; {new Date().getFullYear()} Steven Tjendratama
            </div>
            
            <div className="fv3-socials-row">
              <a href="https://linkedin.com/in/stevenmulya" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://wa.me/6287773298907" target="_blank" rel="noopener noreferrer">WhatsApp</a>
            </div>
            
            <div className="fv3-time">
              {wibTime} Jakarta
            </div>
          </div>

        </div>
      </div>
      
    </footer>
  );
}
