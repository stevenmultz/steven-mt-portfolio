'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { DURATION, EASE, FLICKER_KEYFRAMES } from '@/lib/animation';
import { SECTION_IDS } from '@/constants/site';
import SectionLabel from '@/components/ui/SectionLabel';
import BitmapForestCanvas from '@/components/ui/BitmapForestCanvas';
import BitmapHorseCanvas from '@/components/ui/BitmapHorseCanvas';
import BitmapCarriageCanvas from '@/components/ui/BitmapCarriageCanvas';
import { scrollToTarget } from '@/lib/scroll';

export default function OverviewSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.set('.overview-block', { opacity: 0 });

      const fadeOutBatch = (batch: gsap.TweenTarget) => {
        gsap.to(batch, {
          opacity: 0,
          duration: DURATION.MEDIUM,
          ease: EASE.POWER2_OUT,
          overwrite: 'auto',
        });
      };

      const triggers = ScrollTrigger.batch('.overview-block', {
        onEnter: (batch) => {
          gsap.to(batch, {
            keyframes: FLICKER_KEYFRAMES,
            stagger: 0.12,
            overwrite: 'auto',
          });
        },
        onEnterBack: (batch) => {
          gsap.to(batch, {
            keyframes: FLICKER_KEYFRAMES,
            stagger: 0.12,
            overwrite: 'auto',
          });
        },
        onLeave: fadeOutBatch,
        onLeaveBack: fadeOutBatch,
        start: 'top 90%',
        end: 'bottom 10%',
      });

      // Parallax effect for forest canvas
      gsap.fromTo(
        '.forest-parallax-layer',
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: '.forest-parallax-trigger',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        }
      );

      // Parallax effect for horse canvas
      gsap.fromTo(
        '.horse-parallax-layer',
        { yPercent: -10 },
        {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: '.horse-parallax-trigger',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        }
      );

      // Parallax effect for carriage canvas
      gsap.fromTo(
        '.carriage-parallax-layer',
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: '.carriage-parallax-trigger',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        }
      );

      return () => {
        triggers.forEach((t) => t.kill());
      };
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id={SECTION_IDS.ABOUT}
      className="py-0 overflow-x-hidden bg-transparent w-full relative z-20 flex flex-col justify-center"
    >
      <div className="container section-rows">
        {/* ROW 1: 4 Columns Text, 1 Column Empty, 7 Columns Image */}
        <div className="grid-12 w-full items-stretch gap-y-8 md:gap-y-0">
          {/* 4 COLUMNS: SECTION-I-ABOUT */}
          <div className="overview-block col-span-12 md:col-span-4 lg:col-span-4 flex flex-col justify-between items-start gap-8 md:gap-0 pr-0 md:pr-2 h-full">
            {/* Top: Section Label & Headline */}
            <div className="flex flex-col gap-3">
              <SectionLabel code="SECTION-I" label="ABOUT" />
              <h2 className="font-heading text-heading-3 md:text-heading-2 uppercase tracking-tight text-[var(--color-white)] m-0 leading-[1.12]">
                READY TO GO FURTHER?
              </h2>
            </div>

            {/* Bottom: Body Paragraphs */}
            <div className="flex flex-col gap-3">
              <p className="font-body text-label text-[var(--color-silver)] leading-relaxed m-0">
                Every brand starts somewhere. Mula means &ldquo;the beginning&rdquo; in Indonesian, and it is where we start with you: understanding your business, your audience, and your goals before designing anything. Research, design, development, and content are shaped together by one team that stays with you long after launch.
              </p>
              <p className="font-body text-label text-[var(--color-silver)] leading-relaxed m-0">
                MULA builds websites and online stores for brands in Indonesia, Malaysia, and Singapore. We also welcome collaboration with agencies, designers, and creatives.
              </p>
            </div>
          </div>

          {/* 1 COLUMN: EMPTY SPACER */}
          <div className="hidden md:block md:col-span-1 lg:col-span-1" aria-hidden="true" />

          {/* 7 COLUMNS: BITMAP FOREST CANVAS (WITH PARALLAX) */}
          <div className="forest-parallax-trigger overview-block col-span-12 md:col-span-7 lg:col-span-7 w-full overflow-hidden">
            <div className="forest-parallax-layer w-full h-full will-change-transform scale-[1.12]">
              <BitmapForestCanvas />
            </div>
          </div>
        </div>

        {/* ROW 2: 4 Founder/Links/Carriage, 1 Blank, 4 Born/Horse Image, 1 Blank, 2 Inquiries Button */}
        <div className="grid-12 w-full pt-4 md:pt-6 border-t border-white/10 items-stretch gap-y-6 md:gap-y-0 text-[var(--color-silver)]">
          {/* 4 COLUMNS: FOUNDED BY, SOCIAL LINKS, CARRIAGE (B&W PRINTER CANVAS), AND REMOTE FIRST */}
          <div className="overview-block col-span-12 md:col-span-4 lg:col-span-4 flex flex-col justify-between h-full gap-8 md:gap-0">
            {/* Top: Founder & Social Links */}
            <div className="flex flex-col gap-3">
              <p className="font-mono text-label uppercase tracking-widest text-[var(--color-white)]/70 m-0">
                FOUNDED BY STEVEN MULYA TJENDRATAMA
              </p>
              <div className="flex flex-row flex-wrap items-center gap-5">
                <a
                  href="https://www.linkedin.com/in/steven-mulya-tjendratama"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-link-hover group inline-flex items-center gap-1.5 font-mono text-label uppercase tracking-widest text-[var(--color-silver)] hover:text-[var(--color-white)] transition-colors"
                >
                  <span>LINKEDIN</span>
                  <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                </a>
                <a
                  href="https://www.instagram.com/steven_mult"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-link-hover group inline-flex items-center gap-1.5 font-mono text-label uppercase tracking-widest text-[var(--color-silver)] hover:text-[var(--color-white)] transition-colors"
                >
                  <span>INSTAGRAM</span>
                  <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                </a>
              </div>
            </div>

            {/* Bottom: Carriage Canvas directly above Remote First (widened distance from LinkedIn/Instagram) */}
            <div className="flex flex-col gap-3 w-full">
              {/* Carriage Canvas: 1-bit B&W printer like kuda & forest, compact height (16:10), width follows column */}
              <div className="carriage-parallax-trigger w-full overflow-hidden border border-white/10">
                <div className="carriage-parallax-layer w-full h-full will-change-transform scale-[1.12]">
                  <BitmapCarriageCanvas />
                </div>
              </div>

              {/* Remote First (tetap dibawah) */}
              <p className="font-mono text-label uppercase tracking-widest text-[var(--color-silver)] m-0 leading-relaxed">
                Remote-first from Jakarta, open to projects worldwide
              </p>
            </div>
          </div>

          {/* 1 COLUMN: BLANK */}
          <div className="hidden md:block md:col-span-1 lg:col-span-1" aria-hidden="true" />

          {/* 4 COLUMNS: BORN 2026 & HORSE IMAGE (B&W PRINTER WITH PARALLAX) */}
          <div className="overview-block col-span-12 md:col-span-4 lg:col-span-4 flex flex-col justify-between h-full w-full">
            <p className="font-mono text-label uppercase tracking-widest text-[var(--color-silver)] m-0">
              BORN 2026, YEAR OF THE FIRE HORSE
            </p>
            <div className="horse-parallax-trigger w-full mt-4 overflow-hidden border border-white/10">
              <div className="horse-parallax-layer w-full h-full will-change-transform scale-[1.14]">
                <BitmapHorseCanvas />
              </div>
            </div>
          </div>

          {/* 1 COLUMN: BLANK */}
          <div className="hidden md:block md:col-span-1 lg:col-span-1" aria-hidden="true" />

          {/* 2 COLUMNS: WHAT WE BUILD & BUTTON FOR INQUIRIES */}
          <div className="overview-block col-span-12 md:col-span-2 lg:col-span-2 flex flex-col justify-between items-start h-full gap-6 md:gap-0">
            {/* Top: WHAT WE BUILD & List */}
            <div className="flex flex-col gap-3">
              <p className="font-mono text-label uppercase tracking-widest text-[var(--color-white)]/70 m-0">
                WHAT WE BUILD
              </p>
              <ul className="flex flex-col gap-1 list-none p-0 m-0 font-body text-label text-[var(--color-silver)] leading-snug">
                <li>Company Profile</li>
                <li>Portfolio</li>
                <li>Catalogue</li>
                <li>Landing Page</li>
                <li>E-Commerce</li>
                <li>Booking &amp; Reservation</li>
                <li>Digital Invitation</li>
              </ul>
              <div className="pt-2 flex flex-col gap-1">
                <p className="font-body text-label text-[var(--color-silver)] m-0">
                  And more.
                </p>
                <p className="font-body text-label text-[var(--color-silver)] m-0">
                  How can we help?
                </p>
              </div>
            </div>

            {/* Bottom: Inquiries Button */}
            <div className="pt-4 md:pt-0">
              <a
                href={`#${SECTION_IDS.CONTACT}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget(`#${SECTION_IDS.CONTACT}`);
                }}
                className="btn-link-hover group inline-flex items-center gap-1.5 font-mono text-label uppercase tracking-widest text-[var(--color-white)] transition-colors cursor-pointer self-start"
              >
                <span>Send an inquiry</span>
                <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
