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
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
          </button>
          
          <button 
            className={`icon-btn ${isMenuOpen ? 'active' : ''}`} 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Menu"
          >
            {isMenuOpen ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
            )}
          </button>
        </div>
      </nav>

      <div className={`mobile-menu-overlay ${isMenuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-content">
          <a href="#about" className="mobile-nav-link hover-text-blue" onClick={(e) => handleNavClick(e, '#about')}>About</a>
          <a href="#services" className="mobile-nav-link hover-text-yellow" onClick={(e) => handleNavClick(e, '#services')}>Services</a>
          <a href="#works" className="mobile-nav-link hover-text-green" onClick={(e) => handleNavClick(e, '#works')}>Projects</a>
          <a href="#features" className="mobile-nav-link hover-text-red" onClick={(e) => handleNavClick(e, '#features')}>Features</a>
          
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
