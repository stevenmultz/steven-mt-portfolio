"use client";

import './Logo.css';

export default function Logo() {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.history.pushState(null, '', '/');
  };

  return (
    <a href="/" onClick={handleClick} className="logo-container" aria-label="Mulatama Studio">
      <div className="logo-box logo-blue">[]</div>
      <div className="logo-box logo-yellow">&amp;</div>
      <div className="logo-box logo-green">+</div>
      <div className="logo-box logo-red">&gt;</div>
      <span className="logo-text">Mulatama Studio</span>
    </a>
  );
}
