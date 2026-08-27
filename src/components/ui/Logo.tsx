"use client";

import type { MouseEvent } from 'react';
import './Logo.css';
import Link from 'next/link';

import BitmapAsterisk from './BitmapAsterisk';

interface LogoProps {
  iconOnly?: boolean;
}

export default function Logo({ iconOnly = false }: LogoProps) {
  const handleClick = (e: MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.history.pushState(null, '', '/');
  };

  return (
    <Link href="/" onClick={handleClick} className="brutalist-logo" aria-label="mulatama">
      <span className="logo-symbol" style={{ color: '#ffffff', textShadow: 'none' }}>
        <BitmapAsterisk size={22} />
      </span>
    </Link>
  );
}
