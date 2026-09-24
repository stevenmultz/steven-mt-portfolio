'use client';

import { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import Logo from '../ui/Logo';
import ScrollProgress from '../effects/ScrollProgress';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { SOCIAL_LINKS, CONTACT_INFO } from '@/constants/data';
import { APP_EVENTS } from '@/lib/events';
import { BREAKPOINTS } from '@/constants/breakpoints';
import { SECTION_IDS } from '@/constants/site';
import styles from './Navbar.module.css';





export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNavTransitioning, setIsNavTransitioning] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const bottomNavRef = useRef<HTMLDivElement>(null);

  const navTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const timers = navTimersRef.current;
    return () => {
      timers.forEach(clearTimeout);
    };
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setIsMenuOpen(false);

    setIsNavTransitioning(true);

    const timer1 = setTimeout(() => {
      if (targetId === '#home') {
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'instant' });
        }
      }

      const timer2 = setTimeout(() => {
        setIsNavTransitioning(false);
      }, 400);
      navTimersRef.current.push(timer2);
    }, 400);
    navTimersRef.current.push(timer1);
  };

  useGSAP(() => {
    const mm = gsap.matchMedia();


    gsap.set('.brutalist-logo', { opacity: 0, rotateX: 90, transformOrigin: 'center center', transformPerspective: 800 });
    gsap.set(['.header-logo-image', `.${styles['menu-toggle-btn']}`], { opacity: 0, y: -10 });
    gsap.set(bottomNavRef.current, { opacity: 0, y: 20 });

    const handleLandingComplete = () => {
      // Desktop — any screen wider than the CSS breakpoint
      mm.add(`(min-width: ${BREAKPOINTS.MOBILE_CSS + 1}px)`, () => {
        const tl = gsap.timeline();
        tl.to('.brutalist-logo', {
            opacity: 1, rotateX: 0, duration: 2.2, ease: 'power4.out', clearProps: 'all',
          }, 0)
          .to(['.header-logo-image', `.${styles['menu-toggle-btn']}`], {
            opacity: 1, y: 0, duration: 2, ease: 'power3.out'
          }, 0.5)
          .to(bottomNavRef.current, { opacity: 1, y: 0, duration: 3, ease: 'power3.out', clearProps: 'all' }, 0);
      });

      // Mobile
      mm.add(`(max-width: ${BREAKPOINTS.MOBILE_CSS}px)`, () => {
        const tl = gsap.timeline();
        tl.to('.brutalist-logo', {
            opacity: 1, rotateX: 0, duration: 2.2, ease: 'power4.out', clearProps: 'all',
          }, 0)
          .to(['.header-logo-image', `.${styles['menu-toggle-btn']}`], {
            opacity: 1, y: 0, duration: 2, ease: 'power3.out'
          }, 0.5)
          .to(bottomNavRef.current, { opacity: 1, y: 0, duration: 3, ease: 'power3.out', clearProps: 'all' }, 0);
      });
    };


    window.addEventListener(APP_EVENTS.LANDING_COMPLETE, handleLandingComplete);

    return () => {
      window.removeEventListener(APP_EVENTS.LANDING_COMPLETE, handleLandingComplete);
      mm.revert();
    };
  }, { scope: navRef });

  const isInitialMount = useRef(true);
  const menuTl = useRef<gsap.core.Timeline | null>(null);

  useGSAP(() => {
    // Setup timeline ONCE. This is the ultimate best practice for rapid toggling.
    menuTl.current = gsap.timeline({ 
      paused: true,
      onReverseComplete: () => {
        // Ensure completely hidden after reverse finishes
        gsap.set(['.menu-bg-solid', `.${styles['mobile-menu-overlay']}`], { opacity: 0 });
      }
    })
    // 1. Initial visibility (line thin, overlay visible, items hidden to prevent flash)
    .set('.menu-bg-solid', { opacity: 1, scaleY: 0.004 })
    .set(`.${styles['mobile-menu-overlay']}`, { opacity: 1 })
    .set(['.fake-menu-header', `.${styles['menu-section']}`], { opacity: 0, y: 20 })
    
    // 2. Hide hero logos concurrently (matikan interaksi agar tidak memblokir)
    .to(['.hero-logo-scale-wrapper', '.header-logo-image'], { opacity: 0, pointerEvents: 'none', duration: 0.3, ease: 'power2.out', overwrite: 'auto' }, 0)
    
    // 3. Open curtain
    .to('.menu-bg-solid', { scaleY: 1, duration: 0.8, ease: 'expo.inOut' }, 0.1)
    
    // 4. Stagger text in
    .to(
      ['.fake-menu-header', `.${styles['menu-section']}`],
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out' },
      0.4
    );

    return () => {
      menuTl.current?.kill();
    };
  }, []);

  useGSAP(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    // Single source of truth for toggling
    if (isMenuOpen) {
      menuTl.current?.timeScale(1).play();
    } else {
      menuTl.current?.timeScale(1.5).reverse();
    }
  }, [isMenuOpen]);

  useGSAP(() => {
    // Only run on home page
    if (window.location.pathname !== '/') return;

    const logoWrapper = document.querySelector('.hero-logo-scale-wrapper');
    if (!logoWrapper) return;

    const mm = gsap.matchMedia();

      // Desktop
      mm.add(`(min-width: ${BREAKPOINTS.MOBILE_CSS + 1}px)`, () => {
        gsap.from(logoWrapper, {
          y: '45vh',
          scale: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: 'body',
            start: 'top top',
            end: '+=800',
            scrub: 1,
          },
        });
      });
  
      // Mobile
      mm.add(`(max-width: ${BREAKPOINTS.MOBILE_CSS}px)`, () => {
        gsap.from(logoWrapper, {
          y: '40vh',
          scale: 2.5,
          ease: 'none',
          scrollTrigger: {
            trigger: 'body',
            start: 'top top',
            end: '+=500',
            scrub: 1,
          },
        });

        // Fade out subtitle before MULA reaches the top
        gsap.fromTo('.hero-subtitle-mobile', 
          { opacity: 1, y: 0 },
          {
            opacity: 0,
            y: 20, // slides down relative to the scaling wrapper while fading
            ease: 'none',
            scrollTrigger: {
              trigger: 'body',
              start: 'top top',
              end: '+=200', // Fades out early
              scrub: 1,
            }
          }
        );
      });

    return () => mm.revert();
  }, { scope: navRef });


  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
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
      document.body.classList.add('menu-is-open');
    } else {
      document.body.style.overflow = '';
      document.body.classList.remove('menu-is-open');
    }
  }, [isMenuOpen]);

  return (
    <>
      <nav ref={navRef} className={`${styles['navbar']} ${isScrolled ? styles['navbar-scrolled'] : ''} ${isMenuOpen ? styles['navbar-menu-open'] : ''}`}>
        <div className="container relative grid grid-cols-3 items-center h-full">

          {/* LEFT: Logo PNG */}
          <div className="flex items-center justify-start z-10">
              <a href="/" className="header-logo-image block relative w-[24px] h-[24px] md:w-[32px] md:h-[32px]" style={{ opacity: 0 }}>
              <Image src="/logo.png" alt="Logo" fill className="object-contain" priority />
            </a>
          </div>

          {/* CENTER: LOGO */}
          <div className="flex flex-col items-center justify-center z-10 relative">
            <div className="hero-logo-scale-wrapper relative z-10 flex flex-col items-center">
              <Logo />
              {/* Mobile subtitle: inside wrapper so it scales and moves automatically, fades away via scrollTrigger */}
              <div className="hero-subtitle-mobile absolute top-[120%] text-center text-ivory text-[5px] uppercase tracking-widest font-heading w-max md:hidden opacity-0 pointer-events-none">
                FULL-CYCLE DIGITAL STUDIO
              </div>
            </div>
          </div>

          {/* RIGHT: MENU BUTTON */}
          <div className="flex items-center justify-end z-10">
            <button
              className={`${styles['menu-toggle-btn']} flex justify-end items-center ${isMenuOpen ? styles['active'] : ''}`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Close Menu' : 'Open Menu'}
              style={{ opacity: 0 }}
            >
              <span className={`btn-link-hover text-label uppercase tracking-widest font-heading translate-y-[1px]`}>
                {isMenuOpen ? 'Close' : 'Menu'}
              </span>
            </button>
          </div>
        </div>
      </nav>

      {/* Global Fixed Bottom Navigation (Scroll Progress) — Desktop Only */}
      <div
        ref={bottomNavRef}
        className="global-bottom-nav fixed bottom-8 left-0 w-full z-[90] pointer-events-none flex justify-center"
        style={{ mixBlendMode: 'difference', opacity: 0 }}
      >
        <div className="container w-full max-w-[1440px] mx-auto px-[5vw]">
          <div className="pointer-events-auto w-full">
            <ScrollProgress />
          </div>
        </div>
      </div>

      {/* Solid Background for Menu Overlay */}
      <div 
        className="menu-bg-solid fixed top-0 left-0 w-full h-[100dvh] bg-[var(--color-ivory)] pointer-events-none origin-center"
        style={{ zIndex: 98, opacity: 0, transform: 'scaleY(0)' }}
      />

      <div className={`${styles['mobile-menu-overlay']} ${isMenuOpen ? styles['open'] : ''}`} style={{ zIndex: 99 }}>
        <div className={`${styles['mobile-menu-content']} container relative`}>

          {/* FAKE HEADER FOR MENU OPEN (Matches Navbar layout but dark) */}
          <div className="fake-menu-header absolute top-0 left-0 w-full px-[var(--layout-padding-x)] pt-[1rem] md:pt-[1.5rem] pointer-events-none">
            <div className="w-full max-w-[1440px] mx-auto grid grid-cols-3 items-center h-full">
              {/* LEFT: Logo PNG (Hitam) */}
              <div className="flex items-center justify-start pointer-events-auto">
                <a href="/" className="block relative w-[24px] h-[24px] md:w-[32px] md:h-[32px]">
                  <Image src="/logo.png" alt="Logo" fill className="object-contain" style={{ filter: 'brightness(0)' }} />
                </a>
              </div>
              
              {/* CENTER: LOGO (Hitam) */}
              <div className="flex items-center justify-center pointer-events-auto">
                <div className="text-[var(--color-off-black)]">
                  <Logo />
                </div>
              </div>
            </div>
          </div>

          {/* Top spacer (Desktop only) */}
          <div className="w-full hidden md:block md:flex-grow" />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-y-8 md:gap-y-12 gap-x-4 w-full py-6 md:py-0 h-full content-center md:content-start">
            {/* 1. Navigation */}
            <div className={`col-span-1 md:col-span-4 lg:col-span-4 ${styles['menu-section']}`}>
              <div className={`${styles['menu-section-title']} menu-title-spacing text-label font-heading opacity-50`}>Nav.</div>
              <nav className="flex flex-col items-start menu-item-spacing">
                <a href={SECTION_IDS.ABOUT} className={`${styles['mobile-nav-link']} btn-link-hover font-switzer uppercase`} onClick={(e) => handleNavClick(e, SECTION_IDS.ABOUT)}>
                  <span className="text-label font-body opacity-50 mr-4">I. </span>About
                </a>
                <a href={SECTION_IDS.SERVICES} className={`${styles['mobile-nav-link']} btn-link-hover font-switzer uppercase`} onClick={(e) => handleNavClick(e, SECTION_IDS.SERVICES)}>
                  <span className="text-label font-body opacity-50 mr-4">II. </span>Services
                </a>
                <a href={SECTION_IDS.WORKS} className={`${styles['mobile-nav-link']} btn-link-hover font-switzer uppercase`} onClick={(e) => handleNavClick(e, SECTION_IDS.WORKS)}>
                  <span className="text-label font-body opacity-50 mr-4">III. </span>Projects
                </a>
              </nav>
            </div>


            {/* 2. Contact */}
            <div className={`col-span-1 md:col-span-4 lg:col-span-4 ${styles['menu-section']}`}>
              <div className={`${styles['menu-section-title']} menu-title-spacing text-label font-heading opacity-50`}>Contact</div>
              <div className="flex flex-col items-start menu-item-spacing">
                <a href={`mailto:${CONTACT_INFO.email}`} className={`${styles['menu-sub-link']} btn-link-hover `}>
                  <span className={`${styles['menu-sub-label']} text-label hidden md:inline`}>Email</span>
                  <span className={`${styles['menu-sub-value']}`}>{CONTACT_INFO.email}</span>
                </a>
                <a href={CONTACT_INFO.whatsapp.url} target="_blank" rel="noopener noreferrer" className={`${styles['menu-sub-link']} btn-link-hover `}>
                  <span className={`${styles['menu-sub-label']} text-label hidden md:inline`}>WhatsApp</span>
                  <span className={`${styles['menu-sub-value']}`}>{CONTACT_INFO.whatsapp.display}</span>
                </a>
              </div>
            </div>

            {/* 3. Connect */}
            <div className={`col-span-1 md:col-span-4 lg:col-span-4 ${styles['menu-section']}`}>
              <div className={`${styles['menu-section-title']} menu-title-spacing text-label font-heading opacity-50`}>Connect</div>

              {/* Icon-only horizontal row (Mobile & Desktop) */}
              <div className="flex flex-row items-center gap-6 hover-dim-container pb-2">
                {SOCIAL_LINKS.filter(s => !s.comingSoon).map((social) => (
                  <a
                    key={social.name}
                    href={social.comingSoon ? '#_' : (social.url || undefined)}
                    onClick={social.comingSoon ? (e) => e.preventDefault() : undefined}
                    target={social.comingSoon ? undefined : '_blank'}
                    rel={social.comingSoon ? undefined : 'noopener noreferrer'}
                    aria-label={social.name}
                    className={`btn-link-hover ${social.comingSoon ? 'opacity-25 cursor-not-allowed' : ''}`}
                  >
                    {social.name === 'LinkedIn' && (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" />
                      </svg>
                    )}
                    {social.name === 'GitHub' && (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                      </svg>
                    )}
                    {social.name === 'Instagram' && (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                      </svg>
                    )}
                    {social.name === 'Facebook' && (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                      </svg>
                    )}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom spacer */}
          <div className="w-full flex-grow min-h-[48px] md:min-h-0" />

        </div>
      </div>

      {/* Navigation Transition Overlay */}
      <div className={`${styles['nav-transition-overlay']} ${isNavTransitioning ? styles['active'] : ''}`}>
        <div className={`${styles['nav-transition-logo']}`}>
          <Logo />
        </div>
      </div>
    </>
  );
}
