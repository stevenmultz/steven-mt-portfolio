"use client";

import React, { forwardRef } from 'react';

interface TextLogoProps {
  className?: string;
  as?: React.ElementType;
  style?: React.CSSProperties;
}

const TextLogo = forwardRef<HTMLElement, TextLogoProps>(
  ({ className = '', as = 'h2', style = {} }, ref) => {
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
          lineHeight: 1,
          ...style
        }}
      >
        {/* Menggunakan Flexbox column agar posisi selalu mengalir ke bawah dan TIDAK PERNAH menimpa tulisan MULATAMA */}
        <span className="inline-flex flex-col items-start text-left">
          <span className="leading-none block">MULATAMA</span>
          <span 
            className="block font-light tracking-normal italic font-body whitespace-nowrap"
            style={{
              fontSize: '0.17em', /* Ukuran 17% dari MULATAMA */
              color: 'rgba(255,255,255,0.7)',
              marginTop: '0', 
              transform: 'translateY(-120%)', /* Memaksa elemen naik secara visual agar lebih dekat */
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
