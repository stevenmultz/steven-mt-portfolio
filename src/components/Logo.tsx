"use client";

import './Logo.css';

export default function Logo() {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.history.pushState(null, '', '/');
  };

  return (
    <a href="/" onClick={handleClick} className="brutalist-logo" aria-label="Mulatama Studio">
      <span className="logo-symbol">✱</span>
      <span className="logo-text">MULATAMA</span>
    </a>
  );
}
