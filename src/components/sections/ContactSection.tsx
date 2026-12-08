"use client";

import { useRef } from 'react';
import { CONTACT_INFO, SOCIAL_LINKS } from '@/constants/data';
import SectionLabel from '@/components/ui/SectionLabel';
import { SECTION_IDS } from '@/constants/site';
import { useAppearanceEffect } from '@/hooks/useAppearanceEffect';
import { SplitWords } from '@/components/ui/SplitWords';

export default function ContactSection() {
  const ctaRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  useAppearanceEffect(ctaRef, { targetClass: '.split-word' });
  useAppearanceEffect(linksRef, { type: 'flicker', targetClass: '.contact-flicker', stagger: 0.1 });

  return (
    <section
      id={SECTION_IDS.CONTACT}
      className="section-spacing w-full relative z-20 flex flex-col justify-center"
    >
      <div className="container section-rows">
        {/* Section Label */}
        <div className="grid-12">
          <div className="col-span-12 md:col-span-4 lg:col-span-4 flex flex-col items-start">
            <SectionLabel label="CONTACT" />
          </div>
        </div>

        <div className="grid-12 gap-y-12 md:gap-y-0 items-start">
          {/* Left Column: CTA */}
          <div
            ref={ctaRef}
            className="col-span-12 md:col-span-5 flex flex-col items-start text-left gap-8"
          >
            <div className="text-[length:var(--text-heading-2)] text-[var(--color-white)] leading-tight tracking-tight">
              <SplitWords>
                Turn Your Vision
                <br />
                Into Something
                <br />
                The World Can See.
              </SplitWords>
            </div>
          </div>

          {/* Right Column: Direct Contact Links */}
          <div
            ref={linksRef}
            className="col-span-12 md:col-span-6 md:col-start-7 flex flex-col gap-8"
          >
            <div className="contact-flicker flex flex-col gap-2">
              <span className="font-switzer text-[10px] uppercase tracking-[0.22em] text-[var(--color-white)]/45">
                Email
              </span>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="btn-link-hover self-start font-switzer text-body-main uppercase tracking-wider text-[var(--color-white)]"
              >
                {CONTACT_INFO.email}
              </a>
            </div>

            <div className="contact-flicker flex flex-col gap-2">
              <span className="font-switzer text-[10px] uppercase tracking-[0.22em] text-[var(--color-white)]/45">
                WhatsApp
              </span>
              <a
                href={CONTACT_INFO.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-link-hover self-start font-switzer text-body-main uppercase tracking-wider text-[var(--color-white)]"
              >
                {CONTACT_INFO.whatsapp.display}
              </a>
            </div>

            <div className="contact-flicker flex flex-col gap-2">
              <span className="font-switzer text-[10px] uppercase tracking-[0.22em] text-[var(--color-white)]/45">
                Social
              </span>
              <div className="flex flex-wrap gap-6 hover-dim-container">
                {SOCIAL_LINKS.filter((s) => !s.comingSoon).map((link) => (
                  <a
                    key={link.name}
                    href={link.url || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-link-hover font-switzer text-body-main uppercase tracking-wider text-[var(--color-white)]"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
