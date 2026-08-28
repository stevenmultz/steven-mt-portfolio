"use client";

import type { MouseEvent } from 'react';
import './Logo.css';
import Link from 'next/link';

export default function Logo() {
  const handleClick = (e: MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.history.pushState(null, '', '/');
  };

  return (
    <Link href="/" onClick={handleClick} className="brutalist-logo" aria-label="mulatama">
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 7V25M8 11.38L24 20.62M8 20.62L24 11.38" stroke="white" strokeWidth="4.5" strokeLinecap="round"/>
      </svg>
    </Link>
  );
}
