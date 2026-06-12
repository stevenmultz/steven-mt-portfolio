"use client";

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import Logo from './Logo';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import './Navbar.css';

export default function Navbar() {
  const [isHidden, setIsHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setIsMenuOpen(false); // Close mobile menu if open
    
    if (targetId === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (targetId === '#about') {
      // About section is revealed after the 250vh Master Pin
      window.scrollTo({ top: window.innerHeight * 2.5, behavior: 'smooth' });
    } else {
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  useGSAP(() => {
    // Immersive entrance animation, delayed to sync with LandingExperience
    const tl = gsap.timeline({ delay: 3.4 });
    
    tl.fromTo(navRef.current, 
      {
        yPercent: -50,
        opacity: 0,
      },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'all'
      }
    )
    .fromTo(['.logo-container', '.nav-link', '.lets-talk-btn', '.hamburger-btn'],
      { 
        y: -30, 
        opacity: 0,
        rotationX: -45
      },
      { 
        y: 0, 
        opacity: 1, 
        rotationX: 0,
        duration: 0.9, 
        stagger: 0.08, 
        ease: 'back.out(1.5)', 
        clearProps: 'all' 
      },
      "-=0.5"
    );
  }, { scope: navRef });

  useGSAP(() => {
    if (isMenuOpen) {
      // Menu Entrance Animation
      gsap.to('.mobile-menu-overlay', { opacity: 1, duration: 0.4, ease: 'power2.out' });
      gsap.fromTo('.mobile-nav-link', 
        { y: 60, opacity: 0, rotationX: -20 },
        { y: 0, opacity: 1, rotationX: 0, duration: 0.8, stagger: 0.08, ease: 'back.out(1.2)', delay: 0.1 }
      );
      gsap.fromTo('.mobile-menu-footer',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.4 }
      );
    } else {
      // Menu Exit Animation
      gsap.to('.mobile-nav-link', { y: -30, opacity: 0, duration: 0.3, stagger: 0.03, ease: 'power2.in' });
      gsap.to('.mobile-menu-footer', { y: -20, opacity: 0, duration: 0.3, ease: 'power2.in' });
      gsap.to('.mobile-menu-overlay', { opacity: 0, duration: 0.4, ease: 'power2.in', delay: 0.2 });
    }
  }, [isMenuOpen]);

  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Auto-hide logic with a deadzone to prevent glitching on micro-scrolls
      if (currentScrollY > lastScrollY.current + 10 && currentScrollY > 100) {
        setIsHidden(true); // scrolling down
        lastScrollY.current = currentScrollY;
      } else if (currentScrollY < lastScrollY.current - 10) {
        setIsHidden(false); // scrolling up
        lastScrollY.current = currentScrollY;
      }

      if (currentScrollY > window.innerHeight * 0.85) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Prevent scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  return (
    <>
      <nav ref={navRef} className={`navbar ${isHidden ? 'navbar-hidden' : ''} ${isScrolled ? 'navbar-light' : 'navbar-dark'} ${isMenuOpen ? 'menu-open-mode' : ''}`}>
        <div className="navbar-left">
          <Logo />
        </div>
        <div className="navbar-right">
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} 
            className="icon-btn"
            aria-label="Let's Talk"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
            </svg>
          </button>
          
          <button 
            className={`icon-btn ${isMenuOpen ? 'active' : ''}`} 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Menu"
          >
            {isMenuOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z"/>
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
              </svg>
            )}
          </button>
        </div>
      </nav>

      <div className={`mobile-menu-overlay ${isMenuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-content">
          <a href="#about" className="mobile-nav-link hover-text-blue" onClick={(e) => handleNavClick(e, '#about')}>
            <span className="nav-hover-icon">✱</span>
            <span className="nav-link-text">About</span>
          </a>
          <a href="#services" className="mobile-nav-link hover-text-yellow" onClick={(e) => handleNavClick(e, '#services')}>
            <span className="nav-hover-icon">✱</span>
            <span className="nav-link-text">Services</span>
          </a>
          <a href="#works" className="mobile-nav-link hover-text-green" onClick={(e) => handleNavClick(e, '#works')}>
            <span className="nav-hover-icon">✱</span>
            <span className="nav-link-text">Projects</span>
          </a>
          <a href="#features" className="mobile-nav-link hover-text-red" onClick={(e) => handleNavClick(e, '#features')}>
            <span className="nav-hover-icon">✱</span>
            <span className="nav-link-text">Features</span>
          </a>
          
          <div className="mobile-menu-footer">
            <div className="mobile-menu-footer-title" style={{ marginBottom: '1rem' }}>CONTACT</div>
            <div className="mobile-menu-footer-links">
              <a href="mailto:stevenmulya@gmail.com" className="mobile-social-link-text">stevenmulya@gmail.com</a>
              <a href="https://wa.me/6287773298907" className="mobile-social-link-text" target="_blank" rel="noopener noreferrer">+6287773298907</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
