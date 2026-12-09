'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Logo from '../ui/Logo';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { CONTACT_INFO } from '@/constants/data';
import { APP_EVENTS } from '@/lib/events';
import { DURATION, EASE, FLICKER_KEYFRAMES_ENTRANCE } from '@/lib/animation';
import { scrollToTarget } from '@/lib/scroll';
import styles from './Navbar.module.css';

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.set('.navbar-main-logo', { opacity: 0 });
    gsap.set(['.header-logo-image', '.navbar-contact-btn'], { opacity: 0 });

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
        ['.header-logo-image', '.navbar-contact-btn'],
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
      <div className="container relative grid grid-cols-3 items-center h-full">
        {/* LEFT: Logo PNG */}
        <div className="flex items-center justify-start z-10">
          <Link
            href="/"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget(0, { immediate: true });
            }}
            className="header-logo-image block relative w-[24px] h-[24px] md:w-[32px] md:h-[32px]"
            style={{ opacity: 0 }}
          >
            <Image src="/logo.png" alt="Logo" fill sizes="32px" className="object-contain" priority />
          </Link>
        </div>

        {/* CENTER: LOGO */}
        <div className="flex flex-col items-center justify-center z-10 relative">
          <div className="hero-logo-scroll-wrapper relative z-10 flex flex-col items-center">
            <Logo className="navbar-main-logo" style={{ opacity: 0 }} />
          </div>
        </div>

        {/* RIGHT: CONTACT BUTTON */}
        <div className="flex items-center justify-end z-10">
          <a
            href={CONTACT_INFO.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
            className="navbar-contact-btn flex justify-end items-center"
            style={{ opacity: 0 }}
          >
            <span className="btn-link-hover text-label uppercase tracking-widest font-heading font-bold translate-y-[1px]">
              Contact
            </span>
          </a>
        </div>
      </div>
    </nav>
  );
}
