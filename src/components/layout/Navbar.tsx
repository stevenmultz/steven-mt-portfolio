'use client';

import { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Logo from '../ui/Logo';
import BracketButton from '../ui/BracketButton';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { APP_EVENTS } from '@/lib/events';
import { CONTACT_INFO } from '@/constants/data';
import { SECTION_IDS } from '@/constants/site';
import { EASE, FLICKER_KEYFRAMES_ENTRANCE } from '@/lib/animation';
import { scrollToTarget } from '@/lib/scroll';
import styles from './Navbar.module.css';

const NAV_LINKS = [
  { num: '01', label: 'About', targetId: SECTION_IDS.ABOUT },
  { num: '02', label: 'Services', targetId: SECTION_IDS.SERVICES },
  { num: '03', label: 'Projects', targetId: SECTION_IDS.PROJECTS },
  { num: '04', label: 'Contact', targetId: SECTION_IDS.CONTACT },
] as const;

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNavTransitioning, setIsNavTransitioning] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const timers = navTimersRef.current;
    return () => {
      timers.forEach(clearTimeout);
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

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
    gsap.set(['.header-logo-image', `.${styles['menu-toggle-btn']}`], { opacity: 0 });

    let hasRun = false;
    const runEntrance = () => {
      if (hasRun) return;
      hasRun = true;

      gsap.to('.navbar-main-logo', {
        delay: 0.1,
        opacity: 1,
        duration: 0.2,
        ease: EASE.OUT,
        clearProps: 'opacity',
      });

      gsap.to(['.header-logo-image', `.${styles['menu-toggle-btn']}`], {
        delay: 0.25,
        keyframes: FLICKER_KEYFRAMES_ENTRANCE,
        stagger: 0.1,
        clearProps: 'opacity',
      });
    };

    window.addEventListener(APP_EVENTS.HORSE_SIDEVIEW_READY, runEntrance);
    const fallbackTimer = setTimeout(runEntrance, 4200);

    return () => {
      clearTimeout(fallbackTimer);
      window.removeEventListener(APP_EVENTS.HORSE_SIDEVIEW_READY, runEntrance);
    };
  }, { scope: navRef });

  // Compact floating dropdown entrance (clip-path reveal + staggered items)
  useGSAP(() => {
    const panel = dropdownRef.current;
    if (!panel) return;

    const items = panel.querySelectorAll('.nav-dropdown-item');

    if (isMenuOpen) {
      gsap.killTweensOf([panel, items]);
      gsap.set(panel, {
        pointerEvents: 'auto',
        visibility: 'visible',
      });
      gsap.fromTo(
        panel,
        {
          opacity: 0,
          y: -10,
          clipPath: 'inset(0% 0% 100% 0%)',
        },
        {
          opacity: 1,
          y: 0,
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.36,
          ease: EASE.OUT,
        }
      );
      gsap.fromTo(
        items,
        { opacity: 0, x: -8 },
        {
          opacity: 1,
          x: 0,
          duration: 0.28,
          stagger: 0.045,
          delay: 0.08,
          ease: EASE.OUT,
        }
      );
    } else {
      gsap.killTweensOf([panel, items]);
      gsap.to(panel, {
        opacity: 0,
        y: -6,
        clipPath: 'inset(0% 0% 100% 0%)',
        duration: 0.22,
        ease: EASE.POWER2_OUT,
        onComplete: () => {
          gsap.set(panel, { pointerEvents: 'none', visibility: 'hidden' });
        },
      });
    }
  }, { dependencies: [isMenuOpen] });

  useGSAP(() => {
    if (window.location.pathname !== '/') return;

    const logoScrollWrapper = navRef.current?.querySelector('.hero-logo-scroll-wrapper') as HTMLElement | null;
    if (!logoScrollWrapper) return;

    const heroEl = document.getElementById(SECTION_IDS.HOME);

    // Measure against fixed navRef (never transformed) so invalidateOnRefresh is always exact
    const getStartY = () => {
      const navRect = navRef.current?.getBoundingClientRect();
      const navCenterY = navRect ? navRect.top + navRect.height / 2 : 36;
      return window.innerHeight * 0.4 - navCenterY;
    };

    const getStartScale = () => (window.innerWidth < 768 ? 1.85 : 1.65);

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
                <Logo className="navbar-main-logo" style={{ opacity: 0 }} scrambleOnEntrance />
              </div>
            </div>
          </div>

          {/* RIGHT: Three-Dots Menu Button */}
          <div className="flex items-center justify-end z-10">
            <button
              className={`${styles['menu-toggle-btn']} flex justify-end items-center h-[24px] md:h-[32px] p-1 cursor-pointer`}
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

      {/* Click-outside backdrop when dropdown is open */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 z-[9998] bg-transparent"
          onClick={() => setIsMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Compact Floating Dropdown Menu */}
      <div className="fixed top-[60px] md:top-[76px] left-0 w-full z-[9999] pointer-events-none">
        <div className="container flex justify-end">
          <div
            ref={dropdownRef}
            className="w-[240px] sm:w-[270px] bg-[#111113] text-[var(--color-white)] border border-white/15 p-5 shadow-[0_20px_50px_rgba(0,0,0,0.35)]"
            style={{ opacity: 0, visibility: 'hidden', pointerEvents: 'none' }}
          >
            <nav className="flex flex-col items-start gap-3 hover-dim-container">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.targetId}
                  href={`#${item.targetId}`}
                  className="nav-dropdown-item btn-link-hover group w-full inline-flex items-baseline py-1 text-[var(--color-white)]"
                  onClick={(e) => handleNavClick(e, item.targetId)}
                >
                  <span className="w-7 shrink-0 text-micro font-tech text-[var(--color-white)]/45">
                    {item.num}
                  </span>
                  <span className="font-heading text-heading-5 uppercase tracking-tight leading-none group-hover:translate-x-1.5 transition-transform duration-200 ease-out">
                    {item.label}
                  </span>
                </a>
              ))}
            </nav>
            <div className="nav-dropdown-item pt-3 mt-3 border-t border-white/10 flex flex-col items-start gap-2 hover-dim-container">
              <BracketButton
                label={CONTACT_INFO.whatsapp.display}
                href={CONTACT_INFO.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-micro text-[var(--color-white)]/70 hover:text-[var(--color-white)]"
              />
              <BracketButton
                label={CONTACT_INFO.email}
                href={`mailto:${CONTACT_INFO.email}`}
                className="text-micro text-[var(--color-white)]/70 hover:text-[var(--color-white)]"
              />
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
