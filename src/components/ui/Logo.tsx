"use client";

import type { MouseEvent } from 'react';
import styles from './Logo.module.css';
import Link from 'next/link';
import { STUDIO_NAME } from '@/constants/site';

export default function Logo() {
  const handleClick = (e: MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Link href="/" onClick={handleClick} className={`${styles['brutalist-logo']} brutalist-logo inline-block`} aria-label={`${STUDIO_NAME} — Return to top`} style={{ opacity: 0 }}>
      <span style={{ fontFamily: 'var(--font-digital, "KK Topo", sans-serif)' }} className="text-2xl leading-none font-[600] tracking-[-0.5px]">
        {STUDIO_NAME}
      </span>
    </Link>
  );
}
