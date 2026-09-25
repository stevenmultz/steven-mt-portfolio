"use client";

import { SOCIAL_LINKS, CONTACT_INFO } from '@/constants/data';
import { STUDIO_NAME } from '@/constants/site';

export default function Footer() {
  const currentYear = new Date().getFullYear();



  return (
    <footer className="w-full py-8 border-t border-white/10 mt-auto bg-transparent relative z-10">
      <div className="container flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Copyright */}
        <div className="text-label font-heading uppercase tracking-widest opacity-40 text-text-light">
          &copy; {currentYear} {STUDIO_NAME}. All rights reserved.
        </div>

        {/* Links */}
        <div className="flex items-center gap-8 text-label font-heading uppercase tracking-widest menu-item-spacing text-ivory">
          <a 
            href={`mailto:${CONTACT_INFO.email}`} 
            className="btn-link-hover pb-1"
          >
            Email
          </a>
          <a 
            href={CONTACT_INFO.whatsapp.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn-link-hover pb-1"
          >
            WhatsApp
          </a>
          {SOCIAL_LINKS.map((link) => (
            <a 
              key={link.name} 
              href={link.url || '#'} 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-link-hover pb-1"
            >
              {link.name}
            </a>
          ))}

        </div>

      </div>
    </footer>
  );
}
