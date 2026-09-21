"use client";

import type { MouseEvent } from 'react';
import styles from './Logo.module.css';
import Link from 'next/link';

export default function Logo() {
  const handleClick = (e: MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Link href="/" onClick={handleClick} className={`${styles['brutalist-logo']} brutalist-logo inline-block`} aria-label="mula" style={{ opacity: 0 }}>
      <span style={{ fontFamily: 'var(--font-digital, "KK Topo", sans-serif)', WebkitFontSmoothing: 'none', fontSmooth: 'never' }} className="text-2xl leading-none font-[600] tracking-[-0.5px]">
        MULA
      </span>
    </Link>
  );
}
