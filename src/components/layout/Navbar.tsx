'use client';

import { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Logo from '../ui/Logo';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { APP_EVENTS } from '@/lib/events';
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
  const [isOverLightHero, setIsOverLightHero] = useState(true);
  const navRef = useRef<HTMLElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateTheme = () => {
      const heroEl = document.getElementById(SECTION_IDS.HOME);
      const threshold = heroEl ? heroEl.offsetHeight * 0.72 : window.innerHeight * 0.72;
      setIsOverLightHero(window.scrollY < threshold);
    };

    const rafId = requestAnimationFrame(updateTheme);
    window.addEventListener('scroll', updateTheme, { passive: true });
    window.addEventListener('resize', updateTheme, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateTheme);
      window.removeEventListener('resize', updateTheme);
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
    if (targetId === SECTION_IDS.HOME) {
      scrollToTarget(0);
    } else {
      scrollToTarget(`#${targetId}`);
    }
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
    const horseIcon = navRef.current?.querySelector('.header-logo-image') as HTMLElement | null;
    const centerWrapper = logoScrollWrapper?.parentElement ?? null;
    if (!logoScrollWrapper) return;

    const heroEl = document.getElementById(SECTION_IDS.HOME);

    // Measure against untransformed elements so invalidateOnRefresh is always exact
    const getStartY = () => {
      const navRect = navRef.current?.getBoundingClientRect();
      const navCenterY = navRect ? navRect.top + navRect.height / 2 : 36;
      return window.innerHeight * 0.375 - navCenterY;
    };

    const getStartScale = () => (window.innerWidth < 768 ? 2.1 : 2.35);

    const getEndX = () => {
      if (!horseIcon || !centerWrapper) return 0;
      const horseRect = horseIcon.getBoundingClientRect();
      const centerRect = centerWrapper.getBoundingClientRect();
      const centerX = centerRect.left + centerRect.width / 2;
      const logoWidth = logoScrollWrapper.offsetWidth;
      const gap = window.innerWidth < 768 ? 8 : 12;
      return horseRect.right + gap - (centerX - logoWidth / 2);
    };

    // Single continuous element: glides smoothly from Hero center to right beside the horse icon in Navbar
    gsap.fromTo(
      logoScrollWrapper,
      {
        x: 0,
        y: getStartY,
        scale: getStartScale,
      },
      {
        x: getEndX,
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

          {/* RIGHT: Menu Button (matching Footer WhatsApp & Email compact bar style) */}
          <div className="flex items-center justify-end z-10">
            <button
              className={`${styles['menu-toggle-btn']} group relative overflow-hidden inline-flex items-center bg-[#000000] text-[#FFFFFF] border border-[#FFFFFF]/55 hover:border-[#FFFFFF] px-2.5 py-1.5 font-heading font-normal text-[11px] md:text-[12px] uppercase tracking-tight leading-none transition-colors cursor-pointer`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Close Menu' : 'Open Menu'}
              aria-expanded={isMenuOpen}
              style={{ opacity: 0 }}
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[#FFFFFF] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
              />
              <span className="relative z-10 transition-colors duration-300 group-hover:text-[#000000] group-hover:animate-[hover-flicker_0.4s_ease-in-out_forwards]">
                {isMenuOpen ? 'CLOSE' : 'MENU'}
              </span>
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

      {/* Compact Floating Dropdown Menu (solid opaque card so background text never bleeds through) */}
      <div className="fixed top-[60px] md:top-[76px] left-0 w-full z-[9999] pointer-events-none">
        <div className="container flex justify-end">
          <div
            ref={dropdownRef}
            className={`w-[240px] sm:w-[270px] border p-5 shadow-[0_20px_50px_rgba(0,0,0,0.35)] transition-colors duration-200 ${
              isOverLightHero
                ? 'bg-[#111113] text-[var(--color-white)] border-white/15'
                : 'bg-[var(--color-white)] text-[var(--color-black)] border-black/15'
            }`}
            style={{ opacity: 0, visibility: 'hidden', pointerEvents: 'none' }}
          >
            <nav className="group/nav flex flex-col items-start gap-2.5">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.targetId}
                  href={`#${item.targetId}`}
                  className="nav-dropdown-item group w-full flex flex-col py-1 opacity-80 group-hover/nav:opacity-35 hover:!opacity-100 transition-opacity duration-200"
                  onClick={(e) => handleNavClick(e, item.targetId)}
                >
                  <span className="flex items-baseline gap-4">
                    <span className="w-6 shrink-0 text-micro font-tech opacity-50">
                      {item.num}
                    </span>
                    <span className="font-heading text-heading-5 uppercase tracking-tight leading-none group-hover:translate-x-1.5 transition-transform duration-200 ease-out">
                      {item.label}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="block h-[1.5px] w-full bg-current origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out mt-1.5"
                  />
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </>
  );
}
