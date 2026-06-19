"use client";

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Footer.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  
  useGSAP(() => {
    // Smooth reveal animation for footer elements
    gsap.from('.footer-reveal', {
      scrollTrigger: {
        trigger: footerRef.current,
        start: 'top 85%',
      },
      y: 40,
      opacity: 0,
      stagger: 0.1,
      duration: 1.2,
      ease: 'power3.out'
    });

    // Parallax effect for the huge text
    gsap.fromTo('.footer-huge-text', 
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.footer-bottom',
          start: 'top 90%',
        }
      }
    );
  }, { scope: footerRef });

  return (
    <footer className="footer-monochrome" id="contact" ref={footerRef}>
      <div className="footer-top-grid">
        <div className="footer-col footer-reveal">
          <h4 className="footer-heading">Say Hello</h4>
          <a href="mailto:stevenmulya@gmail.com" className="footer-link">stevenmulya@gmail.com</a>
          <a href="https://wa.me/6287773298907" target="_blank" rel="noopener noreferrer" className="footer-link">+62 877 7329 8907</a>
        </div>
        
        <div className="footer-col footer-reveal">
          <h4 className="footer-heading">Socials</h4>
          <a href="https://linkedin.com/in/stevenmulya" target="_blank" rel="noopener noreferrer" className="footer-link">LinkedIn</a>
          <a href="https://instagram.com/stevenmulya" target="_blank" rel="noopener noreferrer" className="footer-link">Instagram</a>
        </div>

        <div className="footer-col footer-reveal">
          <h4 className="footer-heading">Location</h4>
          <p className="footer-link text-dim" style={{ pointerEvents: 'none' }}>Jakarta, Indonesia</p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <h1 className="footer-huge-text">MULATAMA</h1>
        <div className="footer-copyright footer-reveal">
          <p>&copy; {new Date().getFullYear()} Steven Mulya. All rights reserved.</p>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="footer-link back-to-top">
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
