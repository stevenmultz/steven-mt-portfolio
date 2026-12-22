'use client';

import React, { useEffect, useState } from 'react';
import { STUDIO_NAME } from '@/constants/site';

function formatUtcTime(): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'UTC',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(new Date());
}

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [utcTime, setUtcTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => setUtcTime(formatUtcTime());
    const rafId = requestAnimationFrame(updateTime);
    const timer = setInterval(updateTime, 1000);

    return () => {
      cancelAnimationFrame(rafId);
      clearInterval(timer);
    };
  }, []);

  return (
    <footer className="w-full bg-[var(--color-black)] text-[var(--color-white)] relative z-[75] pt-0 pb-[calc(2rem+env(safe-area-inset-bottom,0px))] md:pb-8 select-none">
      <div className="container pt-8 md:pt-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-micro tracking-[0.12em] text-white/50 font-tech uppercase">
        <span>
          &copy; {currentYear} {STUDIO_NAME}. ALL RIGHTS RESERVED.
        </span>

        <span className="flex items-center gap-2 tabular-nums">
          <span>JAKARTA, INDONESIA</span>
          {utcTime && (
            <>
              <span className="text-white/25">/</span>
              <span className="text-white/75">{utcTime} UTC</span>
            </>
          )}
        </span>
      </div>
    </footer>
  );
}
