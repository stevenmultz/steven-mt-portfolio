"use client";

import { useEffect, useState, useRef } from 'react';

import Logo from '../ui/Logo';
import ScrollProgress from '../effects/ScrollProgress';
import TextLogo from '../ui/TextLogo';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { SOCIAL_LINKS } from '@/constants/data';
import './Navbar.css';

const LocalTimeDisplay = () => {
  const [currentTime, setCurrentTime] = useState<string>('');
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
  return <span className="text-inherit" suppressHydrationWarning>{currentTime || 'LOCAL TIME'}</span>;
};

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHeroPassed, setIsHeroPassed] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNavTransitioning, setIsNavTransitioning] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const bottomNavRef = useRef<HTMLDivElement>(null);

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

    // 1. Initial State (Blur & Hidden) - Setup instantly on mount
    gsap.set(navRef.current, { opacity: 0, filter: 'blur(16px)' });
    gsap.set(['.brutalist-logo', '.header-info-container', '.menu-toggle-btn'], { opacity: 0, filter: 'blur(8px)', y: -10 });
    gsap.set(bottomNavRef.current, { opacity: 0, filter: 'blur(16px)', y: 20 });

    const handleLandingComplete = () => {
      // Desktop
      mm.add("(min-width: 769px)", () => {
        const tl = gsap.timeline();
        tl.to(navRef.current, { opacity: 1, filter: 'blur(0px)', duration: 3, ease: 'power3.out', clearProps: 'all' }, 0)
          .to(['.brutalist-logo', '.header-info-container', '.menu-toggle-btn'], { 
            opacity: 1, filter: 'blur(0px)', y: 0, duration: 2, stagger: 0.1, ease: 'power3.out', clearProps: 'all' 
          }, 0.5)
          .to(bottomNavRef.current, { opacity: 1, filter: 'blur(0px)', y: 0, duration: 3, ease: 'power3.out', clearProps: 'all' }, 0);
      });

      // Mobile (header-info-container di-hide di CSS, jadi tidak perlu dianimasikan, tapi aman jika ditargetkan)
      mm.add("(max-width: 768px)", () => {
        const tl = gsap.timeline();
        tl.to(navRef.current, { opacity: 1, filter: 'blur(0px)', duration: 3, ease: 'power3.out', clearProps: 'all' }, 0)
          .to(['.brutalist-logo', '.menu-toggle-btn'], { 
            opacity: 1, filter: 'blur(0px)', y: 0, duration: 2, stagger: 0.1, ease: 'power3.out', clearProps: 'all' 
          }, 0.5)
          .to(bottomNavRef.current, { opacity: 1, filter: 'blur(0px)', y: 0, duration: 3, ease: 'power3.out', clearProps: 'all' }, 0);
      });
    };

    // Tunggu event dari LandingExperience
    window.addEventListener('landing-animation-complete', handleLandingComplete);

    return () => {
      window.removeEventListener('landing-animation-complete', handleLandingComplete);
      mm.revert();
    };
  }, { scope: navRef });

  useGSAP(() => {
    if (isMenuOpen) {
      // Menu Entrance — opacity only untuk overlay (backdrop-filter via CSS .open class)
      // Sections: opacity + translateY (GPU composited, tidak ada repaint blur)
      gsap.to('.mobile-menu-overlay', { opacity: 1, duration: 0.3, ease: 'power2.out' });
      gsap.fromTo('.menu-section', 
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.07, ease: 'power3.out', delay: 0.08 }
      );
    } else {
      // Menu Exit
      gsap.to('.menu-section', { opacity: 0, y: -6, duration: 0.2, stagger: 0.04, ease: 'power2.in' });
      gsap.to('.mobile-menu-overlay', { opacity: 0, duration: 0.3, ease: 'power2.in', delay: 0.12 });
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
      document.body.style.overflow = '';
      document.body.classList.remove('menu-is-open');
    }
  }, [isMenuOpen]);

  return (
    <>
      <nav ref={navRef} className={`navbar ${isScrolled ? 'navbar-scrolled' : ''} ${isMenuOpen ? 'menu-open-mode' : ''}`}>
        <div className="container grid-12 items-center h-full">
          
          {/* LOGO (3 Kolom di layar besar, 6 di mobile) */}
          <div className="col-span-6 md:col-span-3 lg:col-span-3 flex items-center self-center">
            <Logo iconOnly={!isHeroPassed} />
          </div>

          {/* WEB DEV INFO (6 Kolom - Sembunyi di Mobile) */}
          {/* INFO 1 (2 Kolom) */}
          <div className="hidden md:flex md:col-span-2 lg:col-span-2 items-center">
            <div className="flex flex-col text-left opacity-80 text-label font-heading uppercase tracking-wider leading-snug">
              <span>WEB DEV.</span>
              <span>DIGITAL STUDIO</span>
            </div>
          </div>

          {/* INFO 2 (2 Kolom) */}
          <div className="hidden md:flex md:col-span-2 lg:col-span-2 items-center">
            <div className="flex flex-col text-left opacity-80 text-label font-heading uppercase tracking-wider leading-snug">
              <span>based in</span>
              <span>Indonesia</span>
            </div>
          </div>

          {/* INFO 3 (2 Kolom) */}
          <div className="hidden md:flex md:col-span-2 lg:col-span-2 items-center">
            <div className="flex flex-col text-left opacity-80 text-label font-heading uppercase tracking-wider leading-snug">
              <span>OPEN TO WORK</span>
              <LocalTimeDisplay />
            </div>
          </div>

          {/* MENU BUTTON (3 Kolom di layar besar, 6 di mobile) */}
          <div className="col-span-6 md:col-span-3 lg:col-span-3 flex items-center self-center justify-end">
            <button 
              className={`menu-toggle-btn flex justify-end items-center ${isMenuOpen ? 'active' : ''}`} 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
            >
            <span className="btn-link-hover text-label uppercase tracking-widest font-heading">
              {isMenuOpen ? 'Close' : 'Menu'}
            </span>
          </button>
        </div>
        </div>
      </nav>



      {/* Global Fixed Bottom Navigation (Scroll Progress) — Desktop Only */}
      <div 
        ref={bottomNavRef} 
        className="global-bottom-nav fixed bottom-8 left-0 w-full z-50 pointer-events-none flex justify-center"
        style={{ mixBlendMode: 'difference' }}
      >
        <div className="container w-full max-w-[1440px] mx-auto px-[5vw]">
          <div className="pointer-events-auto w-full">
            <ScrollProgress />
          </div>
        </div>
      </div>

      <div className={`mobile-menu-overlay ${isMenuOpen ? 'open' : ''} `}>
        <div className="mobile-menu-content container">
          
          {/* Top spacer (Desktop only) untuk memosisikan menu ke tengah */}
          <div className="w-full hidden md:block md:flex-grow"></div>

          <div className="grid-12-loose w-full py-4 md:py-0">
            {/* 1. Navigation */}
            <div className="col-span-12 md:col-span-4 lg:col-span-4 menu-section">
              <div className="menu-section-title menu-title-spacing text-label font-heading">Nav.</div>
              <nav className="flex flex-col items-start menu-item-spacing">
                <a href="#about" className="mobile-nav-link btn-link-hover" onClick={(e) => handleNavClick(e, '#about')}>
                  <span className="text-label font-body opacity-50 mr-4">I. </span>About
                </a>
                <a href="#services" className="mobile-nav-link btn-link-hover" onClick={(e) => handleNavClick(e, '#services')}>
                  <span className="text-label font-body opacity-50 mr-4">II. </span>Services
                </a>
                <a href="#works" className="mobile-nav-link btn-link-hover" onClick={(e) => handleNavClick(e, '#works')}>
                  <span className="text-label font-body opacity-50 mr-4">III. </span>Projects
                </a>
                {/* <a href="#features" className="mobile-nav-link btn-link-hover" onClick={(e) => handleNavClick(e, '#features')}>
                  Journal
                </a> */}
              </nav>
            </div>

            <div className="col-span-12 md:col-span-4 lg:col-span-4 menu-section">
              <div className="menu-section-title menu-title-spacing text-label font-heading">Contact</div>
              <div className="flex flex-col items-start menu-item-spacing">
                <a href="mailto:stevenmulya@gmail.com" className="menu-sub-link btn-link-hover">
                  <span className="menu-sub-label text-label hidden md:inline">Email</span>
                  <span className="menu-sub-value">stevenmulya@gmail.com</span>
                </a>
                <a href="https://wa.me/6287773298907" target="_blank" rel="noopener noreferrer" className="menu-sub-link btn-link-hover">
                  <span className="menu-sub-label text-label hidden md:inline">WhatsApp</span>
                  <span className="menu-sub-value">+62 877-7329-8907</span>
                </a>
              </div>
            </div>

            {/* 3. Connect */}
            <div className="col-span-12 md:col-span-4 lg:col-span-4 menu-section">
              <div className="menu-section-title menu-title-spacing text-label font-heading">Connect</div>

              {/* Mobile: icon-only horizontal row */}
              <div className="flex md:hidden flex-row items-center gap-5">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.name}
                    href={social.comingSoon ? "#_" : social.url}
                    onClick={social.comingSoon ? (e) => e.preventDefault() : undefined}
                    target={social.comingSoon ? undefined : "_blank"}
                    rel={social.comingSoon ? undefined : "noopener noreferrer"}
                    aria-label={social.name}
                    className={`transition-opacity duration-200 hover:opacity-100 ${social.comingSoon ? 'opacity-25 cursor-not-allowed' : 'opacity-70'}`}
                  >
                    {social.name === 'LinkedIn' && (
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
                      </svg>
                    )}
                    {social.name === 'GitHub' && (
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                      </svg>
                    )}
                    {social.name === 'Instagram' && (
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                      </svg>
                    )}
                    {social.name === 'Facebook' && (
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                      </svg>
                    )}
                  </a>
                ))}
              </div>

              {/* Desktop: text list with arrow */}
              <div className="hidden md:flex flex-col items-start menu-item-spacing">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.name}
                    href={social.comingSoon ? "#_" : social.url}
                    onClick={social.comingSoon ? (e) => e.preventDefault() : undefined}
                    target={social.comingSoon ? undefined : "_blank"}
                    rel={social.comingSoon ? undefined : "noopener noreferrer"}
                    className="menu-social-link btn-link-hover group relative w-fit"
                  >
                    <span className="inline-flex items-center">
                      {social.name}
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2 opacity-30 group-hover:opacity-100 transition-opacity group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transform duration-300">
                        <line x1="7" y1="17" x2="17" y2="7"></line>
                        <polyline points="7 7 17 7 17 17"></polyline>
                      </svg>
                    </span>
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
          
          {/* Bottom spacer: menjamin jarak MINIMAL 48px di mobile agar tidak terlalu jauh namun tidak menempel, dan mendorong logo ke bawah di desktop/layar besar */}
          <div className="w-full flex-grow min-h-[48px] md:min-h-0"></div>

          {/* Big Logo in Menu — Desktop only */}
          <div className="hidden md:grid grid-cols-12 pb-8 md:pb-12">
            <div className="col-span-12 menu-section flex flex-col justify-start items-start">
            <div className="text-left font-heading text-heading-2 tracking-tight text-white uppercase leading-none">
              MULATAMA
            </div>
            {/* Copyright */}
            <div className="mt-0 pt-1 text-label opacity-60 tracking-wide uppercase font-heading" style={{ color: 'var(--color-text-light)' }}>
              &copy; {new Date().getFullYear()} Mulatama
            </div>
          </div>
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



