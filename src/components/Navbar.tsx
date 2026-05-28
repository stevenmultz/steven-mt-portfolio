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

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > window.innerHeight * 0.85) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();

    const timer = setTimeout(() => {
      const footer = document.querySelector('footer');
      if (!footer) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          setIsHidden(entry.isIntersecting);
        },
        { root: null, threshold: 0 }
      );

      observer.observe(footer);
      return () => observer.disconnect();
    }, 100);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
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
      <nav ref={navRef} className={`navbar container ${isHidden ? 'navbar-hidden' : ''} ${isScrolled ? 'navbar-light' : 'navbar-dark'} ${isMenuOpen ? 'menu-open-mode' : ''}`}>
        <div className="navbar-left">
          <Logo />
          <div className="nav-links">
            <Link href="/" className="nav-link nav-home">Home</Link>
            <Link href="/#features" className="nav-link nav-features">Features</Link>
            <Link href="/projects" className="nav-link nav-projects">Projects</Link>
            <Link href="/#community" className="nav-link nav-community">Community</Link>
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
          <Link href="/" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link href="/#features" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>Features</Link>
          <Link href="/projects" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>Projects</Link>
          <Link href="/#community" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>Community</Link>
          
          <div className="mobile-menu-footer">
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
