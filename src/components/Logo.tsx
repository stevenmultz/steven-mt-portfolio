"use client";

import './Logo.css';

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
      <span className="logo-symbol" style={{ fontFamily: "'Terminal Grotesque Local', monospace", fontWeight: 'normal', WebkitFontSmoothing: 'none' }}>✱</span>
      {!iconOnly && <span className="logo-text" style={{ fontFamily: "'Terminal Grotesque Local', monospace", fontWeight: 'normal', WebkitFontSmoothing: 'none', letterSpacing: '1px', WebkitTextStroke: '0.5px currentColor' }}>MULATAMA</span>}
    </a>
  );
}
