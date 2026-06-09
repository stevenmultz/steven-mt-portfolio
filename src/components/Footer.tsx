"use client";

import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Footer.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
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

  useGSAP(() => {
    if (!footerRef.current) return;

    // The text scales down slightly as it comes into view to create depth
    gsap.fromTo('.massive-footer-text',
      { scale: 1.1, opacity: 0, y: 100 },
      {
        scale: 1,
        opacity: 1,
        y: 0,
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 80%',
        }
      }
    );

    gsap.fromTo('.footer-link-group',
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.1,
        delay: 0.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 80%',
        }
      }
    );
  }, { scope: footerRef });

  return (
    <footer className="sleek-footer" id="contact" ref={footerRef}>
      
      <div className="footer-marquee-container">
        <div style={{ display: 'flex', width: 'fit-content' }}>
          <span className="footer-marquee-text">OPEN FOR WORK • HIRE ME • LET'S TALK • AVAILABLE FOR FREELANCE • </span>
          <span className="footer-marquee-text">OPEN FOR WORK • HIRE ME • LET'S TALK • AVAILABLE FOR FREELANCE • </span>
        </div>
      </div>

      <div className="sleek-footer-bottom">
        <div className="container">
          <div className="sleek-row">
            
            <div className="sleek-col">
              <span className="sleek-label">Drop a line</span>
              <a href="mailto:stevenmulya@gmail.com" className="sleek-main-link">stevenmulya@gmail.com</a>
            </div>

            <div className="sleek-col">
              <span className="sleek-label">Socials</span>
              <div className="sleek-links">
                <a href="https://linkedin.com/in/stevenmulya" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a href="https://github.com/stevenmulya" target="_blank" rel="noopener noreferrer">GitHub</a>
                <a href="https://wa.me/6287773298907" target="_blank" rel="noopener noreferrer">WhatsApp</a>
              </div>
            </div>

            <div className="sleek-col">
              <span className="sleek-label">Local Time</span>
              <span className="sleek-time">{wibTime}</span>
              <span className="sleek-subtext">Jakarta, Indonesia</span>
            </div>
            
            <div className="sleek-col sleek-right">
              <button className="sleek-back-top" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
                Back to top ↑
              </button>
            </div>

          </div>
          
          <div className="sleek-copyright">
            <span>&copy; {new Date().getFullYear()} Steven Tjendratama.</span>
            <span>All rights reserved.</span>
          </div>
        </div>
      </div>
      
    </footer>
  );
}
