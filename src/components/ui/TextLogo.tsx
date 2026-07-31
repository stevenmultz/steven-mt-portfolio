"use client";

import React, { forwardRef } from 'react';

interface TextLogoProps {
  className?: string;
  as?: React.ElementType;
}

const TextLogo = forwardRef<HTMLElement, TextLogoProps>(
  ({ className = '', as = 'h2' }, ref) => {
    // Cast to any to prevent TS 'never' children error on dynamic tags
    const Tag = as as any;
    
    return (
      <Tag 
        ref={ref}
        className={`tracking-widest transform-gpu ${className}`}
        style={{ 
          fontFamily: 'var(--font-digital, "DigitalDisco", sans-serif)',
          fontWeight: 'normal',
          color: '#ffffff',
          lineHeight: 1
        }}
      >
        {/* Menggunakan Flexbox column agar posisi selalu mengalir ke bawah dan TIDAK PERNAH menimpa tulisan MULATAMA */}
        <span className="inline-flex flex-col items-start text-left">
          <span className="leading-none block">MULATAMA</span>
          <span 
            className="block font-light tracking-normal italic font-body whitespace-nowrap"
            style={{
              fontSize: '0.22em', /* Ukuran 22% dari MULATAMA */
              color: 'rgba(255,255,255,0.7)',
              marginTop: '0', 
              transform: 'translateY(-50%)', /* Memaksa elemen naik secara visual (50% dari tingginya sendiri) */
              paddingLeft: '0.05em',
              textShadow: 'none'
            }}
          >
            a portfolio by Steven Mulya
          </span>
        </span>
      </Tag>
    );
  }
);

TextLogo.displayName = 'TextLogo';
export default TextLogo;
