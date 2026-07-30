"use client";

import './Logo.css';
import Link from 'next/link';

import BitmapAsterisk from './BitmapAsterisk';

interface LogoProps {
  iconOnly?: boolean;
  text?: string;
}

export default function Logo({ iconOnly = false, text }: LogoProps) {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.history.pushState(null, '', '/');
  };

  return (
    <Link href="/" onClick={handleClick} className="brutalist-logo" aria-label="mulatama">
      <span className="logo-symbol" style={{ color: '#ffffff', textShadow: 'none' }}>
        <BitmapAsterisk size={22} />
      </span>
      {text && (
        <span 
          className="font-normal italic lowercase absolute -right-2 top-0 transform translate-x-full opacity-60 font-body transition-all" 
          style={{ 
            fontSize: 'var(--text-nav-caption)',
            letterSpacing: '0.02em',
            lineHeight: 1,
            color: '#ffffff',
            textShadow: 'none',
            opacity: iconOnly ? 0 : 0.6,
            filter: iconOnly ? 'blur(10px)' : 'blur(0px)',
            transform: iconOnly ? 'scale(0.95)' : 'scale(1)',
            pointerEvents: iconOnly ? 'none' : 'auto',
            display: 'inline-block',
            transition: iconOnly 
              ? 'all 0.5s ease-out' // Smooth blur-out and fade-out
              : 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)' 
          }}
        >
          {text}
        </span>
      )}
    </Link>
  );
}
