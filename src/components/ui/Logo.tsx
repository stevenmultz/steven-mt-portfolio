"use client";

import './Logo.css';

import BitmapAsterisk from './BitmapAsterisk';

interface LogoProps {
  iconOnly?: boolean;
}

export default function Logo({ iconOnly = false }: LogoProps) {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.history.pushState(null, '', '/');
  };

  return (
    <a href="/" onClick={handleClick} className="brutalist-logo" aria-label="Mulatama Studio">
      <span className="logo-symbol">
        <BitmapAsterisk size={18} />
      </span>
      {!iconOnly && <span className="logo-text">MULA TAMA</span>}
    </a>
  );
}
