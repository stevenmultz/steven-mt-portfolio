"use client";

import type { CSSProperties, MouseEvent } from 'react';
import styles from './Logo.module.css';
import Link from 'next/link';
import { STUDIO_NAME } from '@/constants/site';
import { scrollToTarget } from '@/lib/scroll';

interface LogoProps {
  className?: string;
  textClassName?: string;
  style?: CSSProperties;
}

export default function Logo({
  className = '',
  textClassName = 'text-2xl leading-none font-[600] tracking-[-0.5px]',
  style,
}: LogoProps) {
  const handleClick = (e: MouseEvent) => {
    e.preventDefault();
    scrollToTarget(0);
  };

  return (
    <Link
      href="/"
      onClick={handleClick}
      className={`${styles['brutalist-logo']} brutalist-logo inline-block ${className}`.trim()}
      aria-label={`${STUDIO_NAME} — Return to top`}
      style={style}
    >
      <span
        style={{ fontFamily: 'var(--font-digital, "KK Topo", sans-serif)' }}
        className={textClassName}
      >
        {STUDIO_NAME}
      </span>
    </Link>
  );
}
