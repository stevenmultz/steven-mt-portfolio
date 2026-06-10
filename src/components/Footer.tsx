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
          
          <div className="footer-top-row">
            <h1 className="footer-huge-logo">MULATAMA</h1>
          </div>

          <div className="footer-grid">
            <div className="footer-col">
              <span className="footer-label">Contact</span>
              <a href="mailto:stevenmulya@gmail.com" className="footer-link hover-blue">stevenmulya@gmail.com</a>
              <a href="https://wa.me/6287773298907" target="_blank" rel="noopener noreferrer" className="footer-link hover-green">+6287773298907</a>
            </div>

            <div className="footer-col">
              <span className="footer-label">Location</span>
              <span className="footer-text">Jakarta, Indonesia</span>
              <span className="footer-text font-mono">{wibTime}</span>
            </div>

            <div className="footer-col">
              <span className="footer-label">Socials</span>
              <a href="https://linkedin.com/in/stevenmulya" target="_blank" rel="noopener noreferrer" className="footer-link hover-yellow">LinkedIn</a>
              <a href="https://instagram.com/stevenmulya" target="_blank" rel="noopener noreferrer" className="footer-link hover-red">Instagram</a>
            </div>
          </div>

          <div className="footer-bottom-row">
            <span className="footer-copy">&copy; {new Date().getFullYear()} Steven Mulya. All rights reserved.</span>
            <span className="footer-update">Website last update at June 2026</span>
          </div>

        </div>
      </div>
      
    </footer>
  );
}
