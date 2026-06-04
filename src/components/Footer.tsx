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

    // Simple fade up for the footer content
    gsap.fromTo('.footer-anim', 
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 90%',
        }
      }
    );
  }, { scope: footerRef });

  return (
    <footer className="clean-footer bg-black" id="contact" ref={footerRef}>
      <div className="container">
        
        {/* Top: Large Statement */}
        <div className="footer-top">
          <h2 className="footer-statement footer-anim">
            Ready to bring your next idea to life? <br/>
            <a href="mailto:stevenmulya@gmail.com" className="footer-email-link">Let's talk.</a>
          </h2>
        </div>

        {/* Middle: Links Grid */}
        <div className="footer-grid">
          
          <div className="footer-col footer-anim">
            <span className="footer-label">Contact</span>
            <a href="mailto:stevenmulya@gmail.com" className="footer-link">stevenmulya@gmail.com</a>
            <a href="tel:+6287773298907" className="footer-link">+6287773298907</a>
          </div>

          <div className="footer-col footer-anim">
            <span className="footer-label">Socials</span>
            <a href="https://linkedin.com/in/stevenmulya" target="_blank" rel="noopener noreferrer" className="footer-link">LinkedIn</a>
            <a href="https://github.com/stevenmulya" target="_blank" rel="noopener noreferrer" className="footer-link">GitHub</a>
            <a href="https://wa.me/6287773298907" target="_blank" rel="noopener noreferrer" className="footer-link">WhatsApp</a>
          </div>

          <div className="footer-col footer-anim">
            <span className="footer-label">Local Time</span>
            <span className="footer-time">{wibTime}</span>
            <span className="footer-time-sub">Jakarta, Indonesia</span>
          </div>

        </div>

        {/* Bottom: Copyright & Back to Top */}
        <div className="footer-bottom footer-anim">
          <span className="footer-copyright">&copy; {new Date().getFullYear()} Steven Tjendratama. All rights reserved.</span>
          <button className="back-to-top-btn" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            Back to Top &uarr;
          </button>
        </div>

      </div>
    </footer>
  );
}
