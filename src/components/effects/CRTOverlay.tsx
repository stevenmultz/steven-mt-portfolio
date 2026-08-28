"use client";

import "./CRTOverlay.css";

export default function CRTOverlay() {
  return (
    <div className="crt-overlay">
      <div className="crt-bezel"></div>
      <div className="crt-scanline"></div>
      <div className="crt-flicker"></div>
    </div>
  );
}
