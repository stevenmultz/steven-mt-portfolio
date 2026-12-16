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
    gsap.set(['.header-logo-image', `.${styles['menu-toggle-btn']}`], { opacity: 0 });

    let hasRun = false;
    const runEntrance = () => {
      if (hasRun) return;
      hasRun = true;

      gsap.to('.navbar-main-logo', {
        delay: 0.1,
        keyframes: FLICKER_KEYFRAMES_ENTRANCE,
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

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  return (
    <>
      <nav ref={navRef} className={`${styles['navbar']} ${isMenuOpen ? 'pointer-events-none' : ''}`}>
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
              className={`${styles['menu-toggle-btn']} flex justify-end items-center h-[24px] md:h-[32px] p-1 cursor-pointer pointer-events-auto`}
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

      {/* Menu Solid Background */}
      <div
        className="menu-bg-solid fixed top-0 left-0 w-full h-[100dvh] bg-[var(--color-white)] pointer-events-none origin-center z-[var(--z-menu-bg)]"
        style={{ zIndex: 98, opacity: 0, transform: 'scaleY(0)' }}
      />

      {/* Menu Overlay */}
      <div
        className={`${styles['mobile-menu-overlay']} ${isMenuOpen ? styles['open'] : ''} z-[var(--z-menu-overlay)]`}
        style={{ zIndex: 99 }}
      >
        <div className="container relative min-h-[100dvh] flex flex-col justify-center py-20">
          <div className="fake-menu-header absolute top-0 left-0 w-full py-4 md:py-6 pointer-events-none">
            <div className="container grid grid-cols-3 items-center">
              <div className="flex items-center justify-start pointer-events-auto">
                <Link
                  href="/"
                  onClick={(e) => handleNavClick(e, SECTION_IDS.HOME)}
                  className="block relative w-[24px] h-[24px] md:w-[32px] md:h-[32px]"
                >
                  <Image
                    src="/logo-distressed.png"
                    alt="Logo"
                    fill
                    sizes="32px"
                    className="object-contain"
                    style={{ filter: 'brightness(0)' }}
                  />
                </Link>
              </div>
              <div className="flex items-center justify-center pointer-events-auto">
                <div
                  className="text-[var(--color-black)]"
                  style={{ filter: 'brightness(0)' }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Logo textClassName="h-[20px] md:h-[24px]" />
                </div>
              </div>
              <div />
            </div>
          </div>

          <div className={`${styles['menu-section']} w-full max-w-[720px]`}>
            <div className="text-label font-tech uppercase tracking-[0.18em] text-[var(--color-black)]/45 mb-6 md:mb-8">
              Navigation
            </div>
            <nav className="flex flex-col items-start gap-5 md:gap-7 hover-dim-container">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.targetId}
                  href={`#${item.targetId}`}
                  className="btn-link-hover group inline-flex items-baseline text-[var(--color-black)]"
                  onClick={(e) => handleNavClick(e, item.targetId)}
                >
                  <span className="w-9 md:w-12 shrink-0 text-micro md:text-label font-tech opacity-45">
                    {item.num}
                  </span>
                  <span className="font-heading text-[2rem] md:text-[3rem] font-medium uppercase tracking-tight leading-[1.08] group-hover:translate-x-2 transition-transform duration-300 ease-out">
                    {item.label}
                  </span>
                </a>
              ))}
            </nav>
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
