import styles from './Footer.module.css';
import { CONTACT_INFO } from '@/constants/data';

export default function Footer() {
  return (
    <footer
      id="contact"
      className={`${styles['footer-simple']} relative overflow-hidden md:overflow-visible`}
    >
      <div className="container section-rows">

        {/* CTA & Links */}
        <div className="flex flex-col items-start md:items-center text-left md:text-center gap-6 md:gap-8">
          <div className="text-[length:var(--text-heading-2)] text-[var(--color-text)] leading-tight tracking-tight">
            Turn your vision<br />
            into something<br />
            the world can see.
          </div>
          <div className={`${styles['footer-contact-links']} flex flex-row items-center justify-start md:justify-center gap-6 md:gap-8 text-label font-heading uppercase tracking-widest opacity-80 mt-2`}>
            <a href={`mailto:${CONTACT_INFO.email}`} className={`${styles['contact-link']} btn-link-hover text-[var(--color-text)] transition-all duration-300`}>
              Email
            </a>
            <span className="text-[var(--color-text-light)] opacity-30 text-[10px]">/</span>
            <a href={CONTACT_INFO.whatsapp.url} target="_blank" rel="noopener noreferrer" className={`${styles['contact-link']} btn-link-hover text-[var(--color-text)] transition-all duration-300`}>
              WhatsApp
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="absolute bottom-[calc(2rem+env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 w-full container flex justify-start md:justify-center">
          <div className="text-label opacity-40 font-heading uppercase tracking-widest" style={{ color: 'var(--color-text-light)' }}>
            &copy; {new Date().getFullYear()} MULA. All rights reserved.
          </div>
        </div>

      </div>
    </footer>
  );
}
