"use client";

import { SOCIAL_LINKS, CONTACT_INFO } from '@/constants/data';
import { STUDIO_NAME } from '@/constants/site';

export default function Footer() {
  const currentYear = new Date().getFullYear();



  return (
    <footer className="w-full py-8 border-t border-white/10 mt-auto bg-transparent relative pointer-events-auto" style={{ zIndex: 'var(--z-section)' as unknown as number }}>
      <div className="container flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Copyright */}
        <div className="text-label font-heading uppercase tracking-widest opacity-60 text-[var(--color-white)]">
          &copy; {currentYear} {STUDIO_NAME}. All rights reserved.
        </div>

        {/* Links */}
        <div className="flex items-center gap-8 text-label font-heading uppercase tracking-widest menu-item-spacing text-[var(--color-white)] relative z-[100] pointer-events-auto">
          <a 
            href={`mailto:${CONTACT_INFO.email}`} 
            className="btn-link-hover"
          >
            Email
          </a>
          <a 
            href={CONTACT_INFO.whatsapp.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn-link-hover"
          >
            WhatsApp
          </a>
          {SOCIAL_LINKS.map((link) => (
            <a 
              key={link.name} 
              href={link.url || '#'} 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-link-hover"
            >
              {link.name}
            </a>
          ))}
        </div>

      </div>
    </footer>
  );
}
