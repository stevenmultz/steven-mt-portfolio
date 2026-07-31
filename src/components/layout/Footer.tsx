import './Footer.css';
import { SOCIAL_LINKS } from '@/constants/data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-simple pb-8 pt-16 relative overflow-hidden md:overflow-visible">
      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 mb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-20 w-full text-center lg:text-left items-start">
          
          {/* Column 1 & 2: Typography Logo */}
          <div className="lg:col-span-2 flex flex-col items-center lg:items-start justify-center w-full">
            <h2 
              className="relative type-hero tracking-widest text-center md:text-left"
              style={{ 
                fontFamily: 'var(--font-digital, "DigitalDisco", sans-serif)',
                fontWeight: 'normal',
                color: '#ffffff',
                lineHeight: 1
              }}
            >
              MULATAMA
              <span 
                className="absolute font-light tracking-normal italic font-body whitespace-nowrap"
                style={{
                  fontSize: 'var(--text-body-2)',
                  bottom: '-0.2rem',
                  left: '0.05em',
                  color: 'rgba(255,255,255,0.7)'
                }}
              >
                a portfolio by Steven Mulya
              </span>
            </h2>
          </div>

          {/* Column 3: Navigation */}
          <div className="flex flex-col items-center lg:items-start gap-2">
            <h3 className="type-caption text-[var(--color-text-light)] mb-3" style={{ fontFamily: 'var(--font-heading)' }}>Nav.</h3>
            <a href="#about" className="btn-link-hover text-[length:var(--text-body-1)] normal-case capitalize tracking-normal text-[var(--color-text-light)] hover:text-white transition-colors no-underline pb-1" style={{ fontFamily: 'var(--font-heading)' }}>About</a>
            <a href="#services" className="btn-link-hover text-[length:var(--text-body-1)] normal-case capitalize tracking-normal text-[var(--color-text-light)] hover:text-white transition-colors no-underline pb-1" style={{ fontFamily: 'var(--font-heading)' }}>Services</a>
            <a href="#works" className="btn-link-hover text-[length:var(--text-body-1)] normal-case capitalize tracking-normal text-[var(--color-text-light)] hover:text-white transition-colors no-underline pb-1" style={{ fontFamily: 'var(--font-heading)' }}>Projects</a>
            <a href="#features" className="btn-link-hover text-[length:var(--text-body-1)] normal-case capitalize tracking-normal text-[var(--color-text-light)] hover:text-white transition-colors no-underline pb-1" style={{ fontFamily: 'var(--font-heading)' }}>Journal</a>
          </div>

          {/* Column 4: Contact */}
          <div className="flex flex-col items-center lg:items-start gap-2">
            <h3 className="type-caption text-[var(--color-text-light)] mb-3" style={{ fontFamily: 'var(--font-heading)' }}>Contact</h3>
            <a href="mailto:stevenmulya@gmail.com" className="btn-link-hover text-[length:var(--text-body-2)] normal-case lowercase tracking-normal text-[var(--color-text-light)] hover:text-white transition-colors no-underline pb-1" style={{ fontFamily: 'var(--font-body)' }}>stevenmulya@gmail.com</a>
            <a href="https://wa.me/6287773298907" target="_blank" rel="noopener noreferrer" className="btn-link-hover text-[length:var(--text-body-2)] normal-case tracking-normal text-[var(--color-text-light)] hover:text-white transition-colors no-underline pb-1" style={{ fontFamily: 'var(--font-body)' }}>+62 877-7329-8907</a>
          </div>

          {/* Column 5: Connect */}
          <div className="flex flex-col items-center lg:items-start gap-2">
            <h3 className="type-caption text-[var(--color-text-light)] mb-3" style={{ fontFamily: 'var(--font-heading)' }}>Connect</h3>
            {SOCIAL_LINKS.map((social) => (
              <a 
                key={social.name}
                href={social.comingSoon ? "#_" : social.url}
                target={social.comingSoon ? undefined : "_blank"}
                rel={social.comingSoon ? undefined : "noopener noreferrer"}
                className="btn-link-hover text-[length:var(--text-body-2)] normal-case capitalize tracking-normal text-[var(--color-text-light)] hover:text-white transition-colors no-underline pb-1 group relative w-fit" 
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {social.name}
                {social.comingSoon && (
                  <span className="absolute left-[calc(100%+20px)] top-1/2 -translate-y-1/2 bg-[#1a1a1a] border border-white/10 text-white text-[10px] px-2.5 py-1 rounded opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap pointer-events-none uppercase tracking-widest font-sans shadow-lg">
                    Coming Soon
                  </span>
                )}
              </a>
            ))}
          </div>

        </div>
      </div>

      {/* Massive spacing and clear border for Copyright section */}
      <div className="w-full mt-32" style={{ marginTop: '8rem' }}>
        <div className="footer-center-content type-body-2 flex flex-col items-center justify-center pt-8" style={{ color: 'var(--color-text-light)', width: '100%' }}>
          &copy; {currentYear} Mulatama — a portfolio by Steven Mulya Tjendratama.
        </div>
      </div>
    </footer>
  );
}
