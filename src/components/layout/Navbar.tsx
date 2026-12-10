'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Logo from '../ui/Logo';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { APP_EVENTS } from '@/lib/events';
import { SECTION_IDS } from '@/constants/site';
import { DURATION, EASE, FLICKER_KEYFRAMES_ENTRANCE } from '@/lib/animation';
import { scrollToTarget } from '@/lib/scroll';
import styles from './Navbar.module.css';

const NAV_LINKS = [
  { label: 'About', targetId: SECTION_IDS.ABOUT },
  { label: 'Services', targetId: SECTION_IDS.SERVICES },
  { label: 'Projects', targetId: SECTION_IDS.PROJECTS },
  { label: 'Contact', targetId: SECTION_IDS.CONTACT },
] as const;

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.set('.navbar-main-logo', { opacity: 0 });
    gsap.set(['.header-logo-image', '.navbar-nav-links'], { opacity: 0 });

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
        ['.header-logo-image', '.navbar-nav-links'],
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

  useGSAP(() => {
    if (window.location.pathname !== '/') return;

    const logoScrollWrapper = navRef.current?.querySelector('.hero-logo-scroll-wrapper');
    if (!logoScrollWrapper) return;

    gsap.fromTo(
      logoScrollWrapper,
      { opacity: 0, y: -6 },
      {
        opacity: 1,
        y: 0,
        duration: DURATION.MEDIUM,
        ease: EASE.POWER2_OUT,
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: '+=400',
          scrub: 1,
        },
      }
    );
  }, { scope: navRef });

  return (
    <nav ref={navRef} className={styles['navbar']}>
      <div className="container relative flex items-center justify-between md:grid md:grid-cols-3 h-full gap-3">
        {/* LEFT: Logo PNG */}
        <div className="flex items-center justify-start z-10 shrink-0">
          <Link
            href="/"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget(0, { immediate: true });
            }}
            className="header-logo-image block relative w-[24px] h-[24px] md:w-[32px] md:h-[32px]"
            style={{ opacity: 0 }}
          >
            <Image src="/logo-distressed.png" alt="Logo" fill sizes="32px" className="object-contain" priority />
          </Link>
        </div>

        {/* CENTER: LOGO (Desktop) */}
        <div className="hidden md:flex flex-col items-center justify-center z-10 relative">
          <div className="hero-logo-scroll-wrapper relative z-10 flex flex-col items-center">
            <Logo className="navbar-main-logo" style={{ opacity: 0 }} />
          </div>
        </div>

        {/* RIGHT: DIRECT NAV LINKS (About, Services, Projects, Contact) */}
        <div
          className="navbar-nav-links flex items-center justify-end gap-3.5 sm:gap-5 md:gap-6 z-10 hover-dim-container"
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
              className="btn-link-hover text-[10px] sm:text-label uppercase tracking-widest font-heading font-bold whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
