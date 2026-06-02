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
          <div className="nav-links">
            <a href="#about" className="nav-link hover-blue" onClick={(e) => handleNavClick(e, '#about')}>
              <span className="nav-link-content">
                <span className="nav-text">About</span>
                <span className="nav-icon">[]</span>
              </span>
            </a>
            <a href="#services" className="nav-link hover-yellow" onClick={(e) => handleNavClick(e, '#services')}>
              <span className="nav-link-content">
                <span className="nav-text">Services</span>
                <span className="nav-icon">&amp;</span>
              </span>
            </a>
            <a href="#projects" className="nav-link hover-green" onClick={(e) => handleNavClick(e, '#projects')}>
              <span className="nav-link-content">
                <span className="nav-text">Projects</span>
                <span className="nav-icon">+</span>
              </span>
            </a>
            <a href="#archive" className="nav-link hover-red" onClick={(e) => handleNavClick(e, '#archive')}>
              <span className="nav-link-content">
                <span className="nav-text">Archive</span>
                <span className="nav-icon">&gt;</span>
              </span>
            </a>
          </div>
        </div>
        <div className="navbar-right">
          <button 
            onClick={() => import('@/lib/events').then(m => m.openContactModal())} 
            className="lets-talk-btn"
          >
            <span className="lets-talk-text">Let's Talk</span>
          </button>
          
          <button className={`hamburger-btn ${isMenuOpen ? 'active' : ''}`} onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <span className="strip strip-blue"></span>
            <span className="strip strip-yellow"></span>
            <span className="strip strip-red"></span>
          </button>
        </div>
      </nav>

      <div className={`mobile-menu-overlay ${isMenuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-content">
          <a href="#about" className="mobile-nav-link" onClick={(e) => handleNavClick(e, '#about')}>About</a>
          <a href="#services" className="mobile-nav-link" onClick={(e) => handleNavClick(e, '#services')}>Services</a>
          <a href="#projects" className="mobile-nav-link" onClick={(e) => handleNavClick(e, '#projects')}>Projects</a>
          <a href="#archive" className="mobile-nav-link" onClick={(e) => handleNavClick(e, '#archive')}>Archive</a>
          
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
