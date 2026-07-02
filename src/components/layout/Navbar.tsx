"use client";

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import Logo from '../ui/Logo';
import ScrollProgress from '../effects/ScrollProgress';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import './Navbar.css';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [timeStr, setTimeStr] = useState<string>('');
  const [activeSection, setActiveSection] = useState<string>('');
  const navRef = useRef<HTMLElement>(null);
  const bottomNavRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Jakarta',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });
      setTimeStr(`${formatter.format(now).toUpperCase()} • GMT+7`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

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
    let mm = gsap.matchMedia();

    mm.add("(min-width: 769px)", () => {
      // Immersive entrance animation, delayed to sync with LandingExperience
      const tl = gsap.timeline({ delay: 7.5 });
      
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
      )
      .fromTo(bottomNavRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
        "-=0.5"
      );
    });

    mm.add("(max-width: 768px)", () => {
      // For mobile, we don't animate the navRef.current to prevent the scroll progress from sliding in.
      const tl = gsap.timeline({ delay: 7.5 });
      
      tl.fromTo(['.logo-container', '.hamburger-btn', '.header-info-container'],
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
        }
      )
      .fromTo(bottomNavRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
        "-=0.5"
      );
    });

    return () => mm.revert();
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

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    
    // Setup IntersectionObserver for active section highlighting
    const sections = ['about', 'services', 'works', 'features'];
    const sectionElements = sections.map(id => document.getElementById(id)).filter(Boolean);
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, {
      rootMargin: '-50% 0px -50% 0px', // Triggers when the section is exactly in the middle of the screen
      threshold: 0
    });

    sectionElements.forEach(el => {
      if (el) observer.observe(el);
    });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      sectionElements.forEach(el => {
        if (el) observer.unobserve(el);
      });
      observer.disconnect();
    };
  }, []);

  // Prevent scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
      document.body.classList.add('menu-is-open');
    } else {
      document.body.style.overflow = 'unset';
      document.body.classList.remove('menu-is-open');
    }
  }, [isMenuOpen]);

  return (
    <>
      <nav ref={navRef} className={`navbar ${isScrolled ? 'navbar-scrolled' : ''} ${isMenuOpen ? 'menu-open-mode' : ''}`}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', maxWidth: '1440px', margin: '0 auto', padding: '0 4vw' }}>
          <div className="navbar-left">
          <Logo />
          <div className="header-info-container">
            <div className="header-info-block">
              <span>web dev</span>
              <span>digital</span>
            </div>
            <div className="header-info-block">
              <span>based in</span>
              <span>Indonesia</span>
            </div>
            <div className="header-info-block" style={{ textTransform: 'lowercase' }}>
              <a href="mailto:stevenmulya@gmail.com" className="hover-text-yellow" style={{ textDecoration: 'none', color: 'inherit' }}>stevenmulya@gmail.com</a>
              <a href="https://wa.me/6287773298907" target="_blank" rel="noopener noreferrer" className="hover-text-yellow" style={{ textDecoration: 'none', color: 'inherit' }}>+6287773298907</a>
            </div>
          </div>
        </div>
        <div className="navbar-right" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {/* Contact moved to menu */}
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
        </div>
      </nav>



      {/* Global Fixed Bottom Navigation (Scroll Progress & Clock) */}
      <div ref={bottomNavRef} className="global-bottom-nav" style={{
        position: 'fixed',
        bottom: '2rem',
        left: 0,
        width: '100%',
        zIndex: 50,
        pointerEvents: 'none',
        display: 'flex',
        justifyContent: 'center'
      }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', maxWidth: '1440px', margin: '0 auto', padding: '0 5vw' }}>
          <div style={{ pointerEvents: 'auto' }}>
            <ScrollProgress />
          </div>
          <div className="global-clock" style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.75rem',
            color: 'rgba(255, 255, 255, 0.8)',
            pointerEvents: 'auto',
            mixBlendMode: 'difference',
            height: '40px',
            display: 'flex',
            alignItems: 'flex-end',
            paddingBottom: '2px', // align perfectly with the 1px border of the scroll progress
            letterSpacing: '0.05em'
          }}>
            {timeStr || '...'}
          </div>
        </div>
      </div>

      <div className={`mobile-menu-overlay ${isMenuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-content">
          <a href="#about" className={`mobile-nav-link hover-text-blue ${activeSection === 'about' ? 'active-link' : ''}`} onClick={(e) => handleNavClick(e, '#about')}>
            <span className="nav-link-text">About</span>
          </a>
          <a href="#services" className={`mobile-nav-link hover-text-yellow ${activeSection === 'services' ? 'active-link' : ''}`} onClick={(e) => handleNavClick(e, '#services')}>
            <span className="nav-link-text">Service</span>
          </a>
          <a href="#works" className={`mobile-nav-link hover-text-green ${activeSection === 'works' ? 'active-link' : ''}`} onClick={(e) => handleNavClick(e, '#works')}>
            <span className="nav-link-text">Projects</span>
          </a>
          <a href="#features" className={`mobile-nav-link hover-text-red ${activeSection === 'features' ? 'active-link' : ''}`} onClick={(e) => handleNavClick(e, '#features')}>
            <span className="nav-link-text">Exploration</span>
          </a>
          <a href="#contact" className={`mobile-nav-link hover-text-purple ${activeSection === 'contact' ? 'active-link' : ''}`} onClick={(e) => handleNavClick(e, '#contact')}>
            <span className="nav-link-text">Contact</span>
          </a>
          
          <div className="mobile-menu-footer">
            <div className="mobile-menu-footer-links" style={{ display: 'flex', flexDirection: 'row', gap: '1.5rem', justifyContent: 'flex-start', marginTop: '1rem' }}>
              <a href="mailto:stevenmulya@gmail.com" className="mobile-social-icon hover-text-yellow" aria-label="Email" style={{ color: 'inherit', transition: 'color 0.3s ease' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20 4H4C2.9 4 2.01 4.9 2.01 6L2 18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6C22 4.9 21.1 4 20 4ZM20 8L12 13L4 8V6L12 11L20 6V8Z"/>
                </svg>
              </a>
              <a href="https://wa.me/6287773298907" className="mobile-social-icon hover-text-green" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" style={{ color: 'inherit', transition: 'color 0.3s ease' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 20.16C10.55 20.16 9.12 19.76 7.9 19.04L7.6 18.86L4.51 19.67L5.33 16.65L5.13 16.33C4.34 15.06 3.92 13.52 3.92 11.91C3.92 7.43 7.56 3.79 12.05 3.79C14.22 3.79 16.27 4.64 17.81 6.18C19.34 7.72 20.19 9.77 20.19 11.93C20.18 16.4 16.53 20.16 12.05 20.16ZM16.51 14.07C16.27 13.95 15.07 13.36 14.85 13.28C14.63 13.2 14.47 13.16 14.31 13.4C14.15 13.64 13.68 14.21 13.53 14.38C13.38 14.55 13.24 14.57 13 14.45C12.76 14.33 11.97 14.07 11.03 13.23C10.3 12.57 9.8 11.75 9.66 11.51C9.52 11.27 9.65 11.16 9.77 11.04C9.88 10.93 10.01 10.77 10.13 10.63C10.25 10.49 10.29 10.39 10.37 10.21C10.45 10.03 10.41 9.89 10.35 9.77C10.29 9.65 9.8 8.44 9.6 7.96C9.4 7.48 9.2 7.55 9.05 7.54C8.91 7.53 8.75 7.53 8.59 7.53C8.43 7.53 8.16 7.59 7.94 7.83C7.72 8.07 7.09 8.66 7.09 9.86C7.09 11.06 7.98 12.22 8.1 12.38C8.22 12.54 9.8 15.07 12.26 16.14C12.85 16.39 13.3 16.54 13.66 16.65C14.25 16.84 14.78 16.81 15.2 16.74C15.68 16.66 16.72 16.1 16.94 15.48C17.16 14.86 17.16 14.33 17.08 14.21C17 14.09 16.84 14.01 16.6 13.89V14.07Z" />
                </svg>
              </a>
              <a href="https://linkedin.com/in/stevenmulya" className="mobile-social-icon hover-text-blue" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" style={{ color: 'inherit', transition: 'color 0.3s ease' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
