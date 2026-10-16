'use client';

import React from 'react';
import Logo from '@/components/ui/Logo';
import { SOCIAL_LINKS, CONTACT_INFO } from '@/constants/data';
import { STUDIO_NAME } from '@/constants/site';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[var(--color-black)] text-[var(--color-white)] relative z-30 py-5 sm:py-6 border-t border-white/10 select-none">
      <div className="container flex flex-col gap-4 sm:gap-5">
        {/* ROW 1: Logo MULA (Left) & WhatsApp, Email, Social (Right) */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          {/* Left: Reusable Logo MULA */}
          <Logo
            className="group cursor-pointer"
            textClassName="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--color-white)] group-hover:opacity-75 transition-opacity"
          />

          {/* Right: List WhatsApp, Email, Social with Navbar hover effect & Switzer font */}
          <div className="flex flex-wrap items-center gap-5 sm:gap-7 text-xs font-switzer uppercase tracking-wider text-[var(--color-white)] hover-dim-container">
            <a
              href={CONTACT_INFO.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-link-hover text-[var(--color-white)]/80 hover:text-[var(--color-white)] font-switzer text-xs tracking-wider uppercase"
            >
              {CONTACT_INFO.whatsapp.display}
            </a>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="btn-link-hover text-[var(--color-white)]/80 hover:text-[var(--color-white)] font-switzer text-xs tracking-wider uppercase"
            >
              {CONTACT_INFO.email}
            </a>
            {SOCIAL_LINKS.filter((s) => !s.comingSoon).map((link) => (
              <a
                key={link.name}
                href={link.url || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-link-hover text-[var(--color-white)]/80 hover:text-[var(--color-white)] font-switzer text-xs tracking-wider uppercase"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        {/* ROW 2: Copyright & Location */}
        <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-[10px] sm:text-xs tracking-wider text-white/50 font-switzer uppercase">
          <div>
            &copy; {currentYear} {STUDIO_NAME}. ALL RIGHTS RESERVED.
          </div>
          <div>
            BASED IN JAKARTA, INDONESIA
          </div>
        </div>
      </div>
    </footer>
  );
}
