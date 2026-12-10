'use client';

import { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Logo from '../ui/Logo';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { SOCIAL_LINKS, CONTACT_INFO } from '@/constants/data';
import { APP_EVENTS } from '@/lib/events';
import { SECTION_IDS } from '@/constants/site';
import { EASE, FLICKER_KEYFRAMES_ENTRANCE } from '@/lib/animation';
import { scrollToTarget } from '@/lib/scroll';
import styles from './Navbar.module.css';

const NAV_LINKS = [
  { label: 'About', targetId: SECTION_IDS.ABOUT },
  { label: 'Services', targetId: SECTION_IDS.SERVICES },
  { label: 'Projects', targetId: SECTION_IDS.PROJECTS },
  { label: 'Contact', targetId: SECTION_IDS.CONTACT },
] as const;

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNavTransitioning, setIsNavTransitioning] = useState(false);
  const navRef = useRef<HTMLElement>(null);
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
      if (targetId === SECTION_IDS.HOME) {
        scrollToTarget(0, { immediate: true });
      } else {
        scrollToTarget(`#${targetId}`, { immediate: true });
      }

      const timer2 = setTimeout(() => {
        setIsNavTransitioning(false);
      }, 400);
      navTimersRef.current.push(timer2);
    }, 400);
    navTimersRef.current.push(timer1);
  };

  useGSAP(() => {
    gsap.set('.navbar-main-logo', { opacity: 0 });
    gsap.set(['.header-logo-image', '.navbar-nav-links', `.${styles['menu-toggle-btn']}`], { opacity: 0 });

    let hasRun = false;
    const runEntrance = () => {
      if (hasRun) return;
      hasRun = true;

      gsap.to('.navbar-main-logo', {
        delay: 0.1,
        keyframes: FLICKER_KEYFRAMES_ENTRANCE,
        clearProps: 'opacity',
      });

      gsap.to(
        ['.header-logo-image', '.navbar-nav-links', `.${styles['menu-toggle-btn']}`],
        {
          delay: 0.25,
          keyframes: FLICKER_KEYFRAMES_ENTRANCE,
          stagger: 0.1,
          clearProps: 'opacity',
        }
      );
    };

    window.addEventListener(APP_EVENTS.HORSE_SIDEVIEW_READY, runEntrance);
    const fallbackTimer = setTimeout(runEntrance, 4200);

    return () => {
      clearTimeout(fallbackTimer);
      window.removeEventListener(APP_EVENTS.HORSE_SIDEVIEW_READY, runEntrance);
    };
  }, { scope: navRef });

  const isInitialMount = useRef(true);
  const menuTl = useRef<gsap.core.Timeline | null>(null);

  useGSAP(() => {
    menuTl.current = gsap
      .timeline({
        paused: true,
        onReverseComplete: () => {
          gsap.set(['.menu-bg-solid', `.${styles['mobile-menu-overlay']}`], { opacity: 0 });
        },
      })
      .set('.menu-bg-solid', { opacity: 1, scaleY: 0.004 })
      .set(`.${styles['mobile-menu-overlay']}`, { opacity: 1 })
      .set(['.fake-menu-header', `.${styles['menu-section']}`], { opacity: 0, y: 20 })
      .to(
        ['.hero-logo-menu-wrapper', '.header-logo-image'],
        { opacity: 0, pointerEvents: 'none', duration: 0.3, ease: EASE.POWER2_OUT, overwrite: 'auto' },
        0
      )
      .to('.menu-bg-solid', { scaleY: 1, duration: 0.8, ease: EASE.EXPO_IN_OUT }, 0.1)
      .to(
        ['.fake-menu-header', `.${styles['menu-section']}`],
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: EASE.OUT },
        0.4
      );

    return () => {
      menuTl.current?.kill();
    };
  }, []);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    if (isMenuOpen) {
      menuTl.current?.timeScale(1).play();
    } else {
      menuTl.current?.timeScale(1.5).reverse();
    }
  }, [isMenuOpen]);

  useGSAP(() => {
    if (window.location.pathname !== '/') return;

    const logoScrollWrapper = navRef.current?.querySelector('.hero-logo-scroll-wrapper') as HTMLElement | null;
    if (!logoScrollWrapper) return;

    const heroEl = document.getElementById(SECTION_IDS.HOME);

    // Measure against fixed navRef (never transformed) so invalidateOnRefresh is always exact
    const getStartY = () => {
      const navRect = navRef.current?.getBoundingClientRect();
      const navCenterY = navRect ? navRect.top + navRect.height / 2 : 36;
      return window.innerHeight / 2 - navCenterY - 14;
    };

    const getStartScale = () => (window.innerWidth < 768 ? 1.4 : 1.65);

    // Single continuous element: glides smoothly from Hero center straight into Navbar header
    gsap.fromTo(
      logoScrollWrapper,
      {
        y: getStartY,
        scale: getStartScale,
      },
      {
        y: 0,
        scale: 1,
        ease: EASE.NONE,
        scrollTrigger: {
          trigger: heroEl || document.body,
          start: 'top top',
          end: heroEl ? '65% top' : '500px top',
          scrub: true,
          invalidateOnRefresh: true,
        },
      }
    );
  }, { scope: navRef });

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  return (
    <>
      <nav ref={navRef} className={styles['navbar']}>
        <div className="container relative grid grid-cols-3 items-center h-full">
          {/* LEFT: Logo PNG */}
          <div className="flex items-center justify-start z-10">
            <Link
              href="/"
              onClick={(e) => handleNavClick(e, SECTION_IDS.HOME)}
              className="header-logo-image block relative w-[24px] h-[24px] md:w-[32px] md:h-[32px]"
              style={{ opacity: 0 }}
            >
              <Image src="/logo-distressed.png" alt="Logo" fill sizes="32px" className="object-contain" priority />
            </Link>
          </div>

          {/* CENTER: LOGO */}
          <div className="flex flex-col items-center justify-center z-10 relative">
            <div className="hero-logo-scroll-wrapper relative z-10 flex flex-col items-center">
              <div className="hero-logo-menu-wrapper flex flex-col items-center">
                <Logo className="navbar-main-logo" style={{ opacity: 0 }} />
              </div>
            </div>
          </div>

          {/* RIGHT: Desktop Direct Links / Mobile Three-Dots Menu Button */}
          <div className="flex items-center justify-end z-10">
            {/* Desktop */}
            <div
              className="navbar-nav-links hidden md:flex items-center justify-end gap-6 hover-dim-container"
              style={{ opacity: 0 }}
            >
              {NAV_LINKS.map((item) => (
                <a
                  key={item.targetId}
                  href={`#${item.targetId}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToTarget(`#${item.targetId}`);
                  }}
                  className="btn-link-hover text-label uppercase tracking-widest font-heading font-bold whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
            </div>

            {/* Mobile: Three-Dots Menu Button */}
            <button
              className={`${styles['menu-toggle-btn']} flex md:hidden justify-end items-center p-1 cursor-pointer`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Close Menu' : 'Open Menu'}
              aria-expanded={isMenuOpen}
              style={{ opacity: 0 }}
            >
              {isMenuOpen ? (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <circle cx="5" cy="12" r="2" />
                  <circle cx="12" cy="12" r="2" />
                  <circle cx="19" cy="12" r="2" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Solid Background */}
      <div
        className="menu-bg-solid md:hidden fixed top-0 left-0 w-full h-[100dvh] bg-[var(--color-white)] pointer-events-none origin-center z-[var(--z-menu-bg)]"
        style={{ zIndex: 98, opacity: 0, transform: 'scaleY(0)' }}
      />

      {/* Mobile Menu Overlay */}
      <div
        className={`${styles['mobile-menu-overlay']} md:hidden ${isMenuOpen ? styles['open'] : ''} z-[var(--z-menu-overlay)]`}
        style={{ zIndex: 99 }}
      >
        <div className={`${styles['mobile-menu-content']} container relative`}>
          <div className="fake-menu-header absolute top-0 left-0 w-full px-[var(--layout-padding-x)] pt-[1rem] pointer-events-none">
            <div className="w-full max-w-[1440px] mx-auto grid grid-cols-3 items-center h-full">
              <div className="flex items-center justify-start pointer-events-auto">
                <Link
                  href="/"
                  onClick={(e) => handleNavClick(e, SECTION_IDS.HOME)}
                  className="block relative w-[24px] h-[24px]"
                >
                  <Image
                    src="/logo-distressed.png"
                    alt="Logo"
                    fill
                    sizes="24px"
                    className="object-contain"
                    style={{ filter: 'brightness(0)' }}
                  />
                </Link>
              </div>
              <div className="flex items-center justify-center pointer-events-auto">
                <div className="text-[var(--color-black)]" onClick={() => setIsMenuOpen(false)}>
                  <Logo textClassName="h-[18px]" />
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-y-8 w-full py-6 h-full content-center">
            <div className={styles['menu-section']}>
              <div className={`${styles['menu-section-title']} menu-title-spacing text-label font-tech opacity-50`}>
                Navigation
              </div>
              <nav className="flex flex-col items-start gap-4">
                <a
                  href={`#${SECTION_IDS.ABOUT}`}
                  className={`${styles['mobile-nav-link']} btn-link-hover font-heading uppercase`}
                  onClick={(e) => handleNavClick(e, SECTION_IDS.ABOUT)}
                >
                  <span className="text-micro font-tech opacity-45 mr-3">01</span>About
                </a>
                <a
                  href={`#${SECTION_IDS.SERVICES}`}
                  className={`${styles['mobile-nav-link']} btn-link-hover font-heading uppercase`}
                  onClick={(e) => handleNavClick(e, SECTION_IDS.SERVICES)}
                >
                  <span className="text-micro font-tech opacity-45 mr-3">02</span>Services
                </a>
                <a
                  href={`#${SECTION_IDS.PROJECTS}`}
                  className={`${styles['mobile-nav-link']} btn-link-hover font-heading uppercase`}
                  onClick={(e) => handleNavClick(e, SECTION_IDS.PROJECTS)}
                >
                  <span className="text-micro font-tech opacity-45 mr-3">03</span>Projects
                </a>
                <a
                  href={`#${SECTION_IDS.CONTACT}`}
                  className={`${styles['mobile-nav-link']} btn-link-hover font-heading uppercase`}
                  onClick={(e) => handleNavClick(e, SECTION_IDS.CONTACT)}
                >
                  <span className="text-micro font-tech opacity-45 mr-3">04</span>Contact
                </a>
              </nav>
            </div>

            <div className={`${styles['menu-section']} pt-4 border-t border-black/10`}>
              <div className={`${styles['menu-section-title']} menu-title-spacing text-label font-tech opacity-50`}>
                Contact
              </div>
              <div className="flex flex-col items-start gap-2.5">
                <a href={`mailto:${CONTACT_INFO.email}`} className={`${styles['menu-sub-link']} btn-link-hover font-tech`}>
                  <span className={styles['menu-sub-value']}>{CONTACT_INFO.email}</span>
                </a>
                <a
                  href={CONTACT_INFO.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${styles['menu-sub-link']} btn-link-hover font-tech`}
                >
                  <span className={styles['menu-sub-value']}>{CONTACT_INFO.whatsapp.display}</span>
                </a>
              </div>
            </div>

            <div className={`${styles['menu-section']} pt-4 border-t border-black/10`}>
              <div className={`${styles['menu-section-title']} menu-title-spacing text-label font-tech opacity-50`}>
                Connect
              </div>
              <div className="flex flex-row items-center gap-6 hover-dim-container pb-2">
                {SOCIAL_LINKS.filter((s) => !s.comingSoon).map((social) => (
                  <a
                    key={social.name}
                    href={social.url || undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="btn-link-hover"
                  >
                    {social.name === 'LinkedIn' && (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                        <rect x="2" y="9" width="4" height="12" />
                        <circle cx="4" cy="4" r="2" />
                      </svg>
                    )}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Transition Overlay */}
      <div className={`${styles['nav-transition-overlay']} ${isNavTransitioning ? styles['active'] : ''}`}>
        <div className={styles['nav-transition-logo']}>
          <Logo />
        </div>
      </div>
    </>
  );
}
