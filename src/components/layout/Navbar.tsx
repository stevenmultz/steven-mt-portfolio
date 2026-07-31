"use client";

import { useEffect, useState, useRef } from 'react';

import Logo from '../ui/Logo';
import ScrollProgress from '../effects/ScrollProgress';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { SOCIAL_LINKS } from '@/constants/data';
import './Navbar.css';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHeroPassed, setIsHeroPassed] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNavTransitioning, setIsNavTransitioning] = useState(false);
  const [currentTime, setCurrentTime] = useState<string>('');
  const navRef = useRef<HTMLElement>(null);
  const bottomNavRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('en-US', {
        timeZone: 'Asia/Jakarta',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      }) + ' GMT+7');
    };
    updateTime();
    const timer = setInterval(updateTime, 60000);
    return () => clearInterval(timer);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setIsMenuOpen(false); // Close mobile menu if open
    
    // Start transition
    setIsNavTransitioning(true);
    
    setTimeout(() => {
      // Jump scroll instantly
      if (targetId === '#home') {
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'instant' });
        } else {
          console.warn(`Target element ${targetId} not found.`);
        }
      }
      
      // End transition after a small delay to ensure rendering is done
      setTimeout(() => {
        setIsNavTransitioning(false);
      }, 400); 
    }, 400); // 400ms is the fade-in time for the transition overlay
  };

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 769px)", () => {
      // Immersive entrance animation, delayed to sync with LandingExperience
      const tl = gsap.timeline({ delay: 1.0 });
      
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
      .fromTo(['.brutalist-logo', '.header-info-container', '.icon-btn'],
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
      const tl = gsap.timeline({ delay: 1.0 });
      
      tl.fromTo(['.brutalist-logo', '.header-info-container', '.icon-btn'],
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
      gsap.to('.mobile-menu-overlay', { opacity: 1, backdropFilter: 'blur(24px)', duration: 0.4, ease: 'power2.out' });
      gsap.fromTo('.menu-section', 
        { opacity: 0, filter: 'blur(16px)' },
        { opacity: 1, filter: 'blur(0px)', duration: 0.8, stagger: 0.1, ease: 'power3.out', delay: 0.1, clearProps: 'filter' }
      );
    } else {
      // Menu Exit Animation
      gsap.to('.menu-section', { opacity: 0, filter: 'blur(8px)', duration: 0.3, stagger: 0.05, ease: 'power2.in' });
      gsap.to('.mobile-menu-overlay', { opacity: 0, backdropFilter: 'blur(0px)', duration: 0.4, ease: 'power2.in', delay: 0.2 });
    }
  }, [isMenuOpen]);

  useEffect(() => {
    let ticking = false;
    
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 50);
          setIsHeroPassed(window.scrollY > window.innerHeight * 0.5);
          ticking = false;
        });
        ticking = true;
      }
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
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
        <div className="container flex justify-between items-center w-full max-w-[1440px] mx-auto px-[4vw]">
          <div className="navbar-left">
          <Logo iconOnly={!isHeroPassed} />
          <div className="header-info-container">
            <div className="header-info-block">
              <span>WEB DEV.</span>
              <span>DIGITAL</span>
            </div>
            <div className="header-info-block">
              <span>based in</span>
              <span>Indonesia</span>
            </div>
            <div className="header-info-block uppercase">
              <span>OPEN TO WORK</span>
              <span className="text-inherit" suppressHydrationWarning>{currentTime || 'LOCAL TIME'}</span>
            </div>
          </div>
        </div>
        <div className="navbar-right flex items-center justify-end">
          {/* Contact moved to menu */}
          <button 
            className={`menu-toggle-btn flex justify-end items-center ${isMenuOpen ? 'active' : ''}`} 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
          >
            <span className="btn-link-hover type-caption uppercase tracking-widest font-medium font-[family-name:var(--font-heading)]">
              {isMenuOpen ? 'Close' : 'Menu'}
            </span>
          </button>
        </div>
        </div>
      </nav>



      {/* Global Fixed Bottom Navigation (Scroll Progress) */}
      <div ref={bottomNavRef} className="global-bottom-nav fixed bottom-8 left-0 w-full z-50 pointer-events-none flex justify-center">
        <div className="container w-full max-w-[1440px] mx-auto px-[5vw]">
          <div className="pointer-events-auto w-full">
            <ScrollProgress />
          </div>
        </div>
      </div>

      <div className={`mobile-menu-overlay ${isMenuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-content container w-full max-w-[1440px] mx-auto px-[4vw] h-full flex flex-col justify-center">
          
          <div className="menu-grid">
            {/* 1. Navigation */}
            <div className="menu-section">
              <h4 className="menu-section-title">Nav.</h4>
              <nav className="menu-nav-links">
                <a href="#about" className="mobile-nav-link btn-link-hover" onClick={(e) => handleNavClick(e, '#about')}>
                  About
                </a>
                <a href="#services" className="mobile-nav-link btn-link-hover" onClick={(e) => handleNavClick(e, '#services')}>
                  Services
                </a>
                <a href="#works" className="mobile-nav-link btn-link-hover" onClick={(e) => handleNavClick(e, '#works')}>
                  Projects
                </a>
                <a href="#features" className="mobile-nav-link btn-link-hover" onClick={(e) => handleNavClick(e, '#features')}>
                  Journal
                </a>
              </nav>
            </div>

            <div className="menu-section">
              <h4 className="menu-section-title">Contact</h4>
              <div className="menu-contact-links">
                <a href="mailto:stevenmulya@gmail.com" className="menu-sub-link btn-link-hover">
                  <span className="menu-sub-label text-[length:var(--text-nav-caption)]">Email</span>
                  <span className="menu-sub-value">stevenmulya@gmail.com</span>
                </a>
                <a href="https://wa.me/6287773298907" target="_blank" rel="noopener noreferrer" className="menu-sub-link btn-link-hover">
                  <span className="menu-sub-label text-[length:var(--text-nav-caption)]">WhatsApp</span>
                  <span className="menu-sub-value">+62 877-7329-8907</span>
                </a>
              </div>
            </div>

            {/* 3. Connect */}
            <div className="menu-section">
              <h4 className="menu-section-title">Connect</h4>
              <div className="menu-social-links">
                {SOCIAL_LINKS.map((social) => (
                  <a 
                    key={social.name}
                    href={social.comingSoon ? "#_" : social.url}
                    onClick={social.comingSoon ? (e) => e.preventDefault() : undefined}
                    target={social.comingSoon ? undefined : "_blank"}
                    rel={social.comingSoon ? undefined : "noopener noreferrer"}
                    className="menu-social-link btn-link-hover group relative w-fit"
                  >
                    {social.name}
                    {social.comingSoon && (
                      <span className="absolute left-[calc(100%+20px)] top-1/2 -translate-y-1/2 bg-[#1a1a1a] border border-white/10 text-white text-[10px] px-2.5 py-1 rounded opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap pointer-events-none uppercase tracking-widest font-sans shadow-lg">
                        Coming Soon
                      </span>
                    )}
                  </a>
                ))}
              </div>
            </div>
          </div>
          
          {/* Big Logo in Menu */}
          <div className="menu-section flex justify-start pb-8 md:pb-12" style={{ marginTop: 'clamp(4rem, 15vh, 12rem)' }}>
            <h1 
              className="relative tracking-widest transform-gpu"
              style={{ 
                fontFamily: 'var(--font-digital, "DigitalDisco", sans-serif)',
                fontWeight: 'normal',
                color: '#ffffff',
                lineHeight: 1,
                fontSize: 'var(--text-heading-1)'
              }}
            >
              MULATAMA
              <span 
                className="absolute font-light tracking-normal italic font-body"
                style={{
                  fontSize: 'var(--text-caption)',
                  bottom: '-0.3rem',
                  left: '0.1em',
                  color: 'rgba(255,255,255,0.7)',
                  whiteSpace: 'nowrap'
                }}
              >
                a portfolio by Steven Mulya
              </span>
            </h1>
          </div>

        </div>
      </div>

      {/* Navigation Transition Overlay */}
      <div className={`nav-transition-overlay ${isNavTransitioning ? 'active' : ''}`}>
        <div className="nav-transition-logo">
          <Logo iconOnly={true} />
        </div>
      </div>
    </>
  );
}
