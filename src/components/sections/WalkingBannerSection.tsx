"use client";

import React from 'react';
import './WalkingBannerSection.css';

export default function WalkingBannerSection() {
  return (
    <section className="section bg-black overflow-hidden" style={{ paddingTop: 'calc(var(--layout-padding-y) / 2)', paddingBottom: 'calc(var(--layout-padding-y) / 2)' }}>
      {/* Reverse Marquee */}
      <div className="banner-marquee-container">
        <div className="banner-marquee-content">
          <span className="banner-marquee-text">Open to full-time, contract, or freelance work — remote or onsite abroad with visa sponsorship.</span>
          <span className="banner-marquee-text opacity-50">•</span>
          <span className="banner-marquee-text">Open to full-time, contract, or freelance work — remote or onsite abroad with visa sponsorship.</span>
          <span className="banner-marquee-text opacity-50">•</span>
          <span className="banner-marquee-text">Open to full-time, contract, or freelance work — remote or onsite abroad with visa sponsorship.</span>
          <span className="banner-marquee-text opacity-50">•</span>
          <span className="banner-marquee-text">Open to full-time, contract, or freelance work — remote or onsite abroad with visa sponsorship.</span>
          <span className="banner-marquee-text opacity-50">•</span>
        </div>
      </div>
    </section>
  );
}
