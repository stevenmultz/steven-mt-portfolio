'use client';

import React, { useEffect, useState } from 'react';
import Logo from '@/components/ui/Logo';
import { CONTACT_INFO } from '@/constants/data';
import { STUDIO_NAME } from '@/constants/site';

function formatWibTime(): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(new Date());
}

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [wibTime, setWibTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => setWibTime(formatWibTime());
    const rafId = requestAnimationFrame(updateTime);
    const timer = setInterval(updateTime, 1000);

    return () => {
      cancelAnimationFrame(rafId);
      clearInterval(timer);
    };
  }, []);

  return (
    <footer className="w-full bg-[var(--color-black)] text-[var(--color-white)] relative z-[75] pt-8 pb-[calc(2rem+env(safe-area-inset-bottom,0px))] sm:py-8 border-t border-white/20 select-none">
      <div className="container flex flex-col gap-6 sm:gap-5">
        {/* ROW 1: Logo (Left) & WhatsApp, Email (Right) */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5 sm:gap-4">
          <Logo
            className="group cursor-pointer"
            textClassName="h-[20px] sm:h-[26px] group-hover:opacity-75 transition-opacity"
          />

          {/* Right: WhatsApp & Email compact bar buttons (Black -> White L->R wipe + flicker) */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-2 sm:gap-2.5">
            <a
              href={CONTACT_INFO.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden inline-flex items-center bg-[var(--color-black)] text-[var(--color-white)] border border-[var(--color-white)]/45 hover:border-[var(--color-white)] px-2.5 py-1.5 font-tech font-bold text-micro uppercase tracking-[0.14em] transition-colors"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[var(--color-white)] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
              />
              <span className="relative z-10 transition-colors duration-300 group-hover:text-[var(--color-black)] group-hover:animate-[hover-flicker_0.4s_ease-in-out_forwards]">
                {CONTACT_INFO.whatsapp.display}
              </span>
            </a>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="group relative overflow-hidden inline-flex items-center bg-[var(--color-black)] text-[var(--color-white)] border border-[var(--color-white)]/45 hover:border-[var(--color-white)] px-2.5 py-1.5 font-tech font-bold text-micro uppercase tracking-[0.14em] transition-colors"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[var(--color-white)] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
              />
              <span className="relative z-10 transition-colors duration-300 group-hover:text-[var(--color-black)] group-hover:animate-[hover-flicker_0.4s_ease-in-out_forwards]">
                {CONTACT_INFO.email}
              </span>
            </a>
          </div>
        </div>

        {/* ROW 2: Copyright, Location & Live WIB Clock */}
        <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1.5 text-micro tracking-wider text-white/50 font-tech uppercase">
          <div>
            &copy; {currentYear} {STUDIO_NAME}. ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center gap-2 tabular-nums">
            <span>BASED IN JAKARTA, INDONESIA</span>
            {wibTime && (
              <>
                <span className="text-white/25">/</span>
                <span className="text-white/75">{wibTime} WIB</span>
              </>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
