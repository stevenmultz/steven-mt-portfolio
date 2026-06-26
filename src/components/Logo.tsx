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
      <span className="logo-symbol">✱</span>
      {!iconOnly && <span className="logo-text">MULATAMA</span>}
    </a>
  );
}
