"use client";

import './HeroAuroraBackground.css';

export default function HeroAuroraBackground() {
  return (
    <div className="aurora-bg-container">
      <div className="aurora-bg">
        <div className="aurora-blob aurora-blob-1"></div>
        <div className="aurora-blob aurora-blob-2"></div>
        <div className="aurora-blob aurora-blob-3"></div>
      </div>
      <div className="noise-overlay"></div>
    </div>
  );
}
