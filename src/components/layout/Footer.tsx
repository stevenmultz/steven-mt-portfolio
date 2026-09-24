"use client";

import { SOCIAL_LINKS, CONTACT_INFO } from '@/constants/data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full py-8 border-t border-white/10 mt-auto bg-transparent relative z-10">
      <div className="container flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Copyright */}
        <div className="text-label font-heading uppercase tracking-widest opacity-40" style={{ color: 'var(--color-text-light)' }}>
          &copy; {currentYear} MULA STUDIO. All rights reserved.
        </div>

        {/* Links */}
        <div className="flex items-center gap-8 text-label font-heading uppercase tracking-widest">
          <a 
            href={`mailto:${CONTACT_INFO.email}`} 
            className="text-[var(--color-text-light)] opacity-60 hover:opacity-100 hover:text-[var(--color-text)] transition-all duration-300"
          >
            Email
          </a>
          <a 
            href={CONTACT_INFO.whatsapp.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-[var(--color-text-light)] opacity-60 hover:opacity-100 hover:text-[var(--color-text)] transition-all duration-300"
          >
            WhatsApp
          </a>
          {SOCIAL_LINKS.map((link) => (
            <a 
              key={link.name} 
              href={link.url || '#'} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[var(--color-text-light)] opacity-60 hover:opacity-100 hover:text-[var(--color-text)] transition-all duration-300"
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={handleBackToTop}
            className="text-[var(--color-text-light)] opacity-60 hover:opacity-100 hover:text-[var(--color-text)] transition-all duration-300 cursor-pointer"
          >
            Back to Top &uarr;
          </button>
        </div>

      </div>
    </footer>
  );
}
