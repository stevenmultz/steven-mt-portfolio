"use client";

import type { CSSProperties, MouseEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './Logo.module.css';
import { STUDIO_NAME } from '@/constants/site';
import { scrollToTarget } from '@/lib/scroll';

interface LogoProps {
  className?: string;
  textClassName?: string;
  style?: CSSProperties;
}

export default function Logo({
  className = '',
  textClassName = 'h-[20px] md:h-[24px]',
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
      className={`${styles['brutalist-logo']} brutalist-logo inline-flex items-center ${className}`.trim()}
      aria-label={`${STUDIO_NAME} — Return to top`}
      style={style}
    >
      <Image
        src="/logo-mulaworks-distressed.png"
        alt={STUDIO_NAME}
        width={918}
        height={129}
        className={`w-auto object-contain ${textClassName}`.trim()}
        priority
      />
    </Link>
  );
}
