import React from 'react';
import BitmapAsterisk from '@/components/ui/BitmapAsterisk';
import './MobileBlocker.css';

export default function MobileBlocker() {
  return (
    <div className="mobile-blocker-container">
      <div className="mb-8 opacity-50 block-asterisk">
        <BitmapAsterisk size={48} />
      </div>
      <h1 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl font-normal tracking-wide mb-4 uppercase">
        Desktop Only
      </h1>
      <p className="font-[family-name:var(--font-body)] text-sm opacity-60 leading-relaxed max-w-[320px] mb-8">
        This brutalist portfolio contains highly intensive WebGL and video experiences. Please open on a desktop computer for the intended experience.
      </p>
      <div className="w-full max-w-[200px] h-[1px] bg-white opacity-20"></div>
    </div>
  );
}
