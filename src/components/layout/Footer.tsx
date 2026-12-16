'use client';

import React from 'react';
import Logo from '@/components/ui/Logo';
import BracketButton from '@/components/ui/BracketButton';
import { SOCIAL_LINKS, CONTACT_INFO } from '@/constants/data';
import { STUDIO_NAME } from '@/constants/site';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[var(--color-black)] text-[var(--color-white)] relative z-[75] pt-8 pb-[calc(2rem+env(safe-area-inset-bottom,0px))] sm:py-8 border-t border-white/20 select-none">
      <div className="container flex flex-col gap-6 sm:gap-5">
        {/* ROW 1: Logo (Left) & WhatsApp, Email, Social (Right) */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5 sm:gap-4">
          <Logo
            className="group cursor-pointer"
            textClassName="h-[20px] sm:h-[26px] group-hover:opacity-75 transition-opacity"
          />

          {/* Right: List WhatsApp, Email, Social — clean vertical stack on mobile, row on desktop */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-3 sm:gap-7 text-[var(--color-white)] hover-dim-container">
            <BracketButton
              label={CONTACT_INFO.whatsapp.display}
              href={CONTACT_INFO.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-white)]/80 hover:text-[var(--color-white)]"
            />
            <BracketButton
              label={CONTACT_INFO.email}
              href={`mailto:${CONTACT_INFO.email}`}
              className="text-[var(--color-white)]/80 hover:text-[var(--color-white)]"
            />
            {SOCIAL_LINKS.filter((s) => !s.comingSoon).map((link) => (
              <BracketButton
                key={link.name}
                label={link.name}
                href={link.url || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-white)]/80 hover:text-[var(--color-white)]"
              />
            ))}
          </div>
        </div>

        {/* ROW 2: Copyright & Location */}
        <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1.5 text-micro tracking-wider text-white/50 font-tech uppercase">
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
