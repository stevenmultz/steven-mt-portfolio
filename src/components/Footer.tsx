"use client";

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AnimatedText from './AnimatedText';
import './Footer.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  
  useGSAP(() => {
    // Smooth reveal animation for footer elements
    gsap.fromTo('.footer-reveal', 
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.15,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 85%',
        }
      }
    );
  }, { scope: footerRef });

  return (
    <footer className="footer-immersive" id="contact" ref={footerRef}>
      
      <div className="footer-top-bar footer-reveal">
        <a href="mailto:stevenmulya@gmail.com" className="footer-bar-link">Email</a>
        <a href="https://linkedin.com/in/stevenmulya" target="_blank" rel="noopener noreferrer" className="footer-bar-link">LinkedIn</a>
        <a href="https://wa.me/6287773298907" target="_blank" rel="noopener noreferrer" className="footer-bar-link">WhatsApp</a>
      </div>

      <div className="footer-immersive-content">
        <video 
          src="/video-hms.mp4" 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="footer-video-bg"
        />
        
        <div className="footer-text-mask-container">
          <h2 className="footer-huge-title">
            <AnimatedText 
              text="MULATAMA" 
              as="span" 
              splitType="chars" 
              duration={1.2} 
              stagger={0.05} 
              delay={0.2} 
            />
          </h2>
        </div>

        <div className="footer-subtitle footer-reveal">
          a portfolio by steven mulya
        </div>
      </div>
    </footer>
  );
}
