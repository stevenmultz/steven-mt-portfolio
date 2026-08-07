import './Footer.css';
import { SOCIAL_LINKS } from '@/constants/data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer 
      className="footer-simple relative overflow-hidden md:overflow-visible"
      style={{
        paddingTop: 'var(--section-spacing-y)',
        paddingBottom: 'var(--section-spacing-y)'
      }}
    >
      <div className="container">
        <div className="grid-12-loose text-left items-start">
          
          {/* Column 1: Typography Logo (3 Kolom) */}
          <div className="col-span-12 md:col-span-3 lg:col-span-3 flex flex-col items-start justify-start w-full relative">
            <h2 className="text-left font-heading text-heading-2 tracking-widest text-white uppercase leading-none">
              MULATAMA
            </h2>
            {/* Copyright */}
            <div className="mt-0 text-label opacity-60 tracking-wide uppercase font-heading" style={{ color: 'var(--color-text-light)' }}>
              &copy; {currentYear} Mulatama
            </div>
          </div>

          {/* Column 2: Navigation (3 Kolom) */}
          <div className="col-span-6 md:col-span-3 lg:col-span-3 flex flex-col items-start mt-8 md:mt-0 lg:mt-0">
            <div className="text-label uppercase tracking-[0.1em] text-[var(--color-text-light)] menu-title-spacing font-heading">Nav.</div>
            <div className="flex flex-col items-start menu-item-spacing">
              <a href="#about" className="btn-link-hover text-heading-2 font-medium normal-case capitalize tracking-normal text-[var(--color-text-light)] hover:text-white transition-colors no-underline pb-1" style={{ fontFamily: 'var(--font-display)', lineHeight: '1.1' }}>About</a>
              <a href="#services" className="btn-link-hover text-heading-2 font-medium normal-case capitalize tracking-normal text-[var(--color-text-light)] hover:text-white transition-colors no-underline pb-1" style={{ fontFamily: 'var(--font-display)', lineHeight: '1.1' }}>Services</a>
              <a href="#works" className="btn-link-hover text-heading-2 font-medium normal-case capitalize tracking-normal text-[var(--color-text-light)] hover:text-white transition-colors no-underline pb-1" style={{ fontFamily: 'var(--font-display)', lineHeight: '1.1' }}>Projects</a>
              {/* <a href="#features" className="btn-link-hover text-heading-2 font-medium normal-case capitalize tracking-normal text-[var(--color-text-light)] hover:text-white transition-colors no-underline pb-1" style={{ fontFamily: 'var(--font-display)', lineHeight: '1.1' }}>Journal</a> */}
            </div>
          </div>

          {/* Column 3: Contact (4 Kolom) */}
          <div className="col-span-6 md:col-span-4 lg:col-span-4 flex flex-col items-start mt-8 md:mt-0 lg:mt-0">
            <div className="text-label uppercase tracking-[0.1em] text-[var(--color-text-light)] menu-title-spacing font-heading">Contact</div>
            <div className="flex flex-col items-start menu-item-spacing">
              <a href="mailto:stevenmulya@gmail.com" className="btn-link-hover text-body-main normal-case lowercase tracking-normal text-[var(--color-text-light)] hover:text-white transition-colors no-underline pb-1" style={{ fontFamily: 'var(--font-body)' }}>stevenmulya@gmail.com</a>
              <a href="https://wa.me/6287773298907" target="_blank" rel="noopener noreferrer" className="btn-link-hover text-body-main normal-case tracking-normal text-[var(--color-text-light)] hover:text-white transition-colors no-underline pb-1" style={{ fontFamily: 'var(--font-body)' }}>+62 877-7329-8907</a>
            </div>
          </div>

          {/* Column 4: Social (2 Kolom) */}
          <div className="col-span-6 md:col-span-2 lg:col-span-2 flex flex-col items-start mt-8 md:mt-0 lg:mt-0">
            <div className="text-label uppercase tracking-[0.1em] text-[var(--color-text-light)] menu-title-spacing font-heading">Connect</div>
            <div className="flex flex-col items-start menu-item-spacing">
              {SOCIAL_LINKS.map((social) => (
                <a 
                  key={social.name}
                  href={social.comingSoon ? "#_" : social.url}
                  target={social.comingSoon ? undefined : "_blank"}
                  rel={social.comingSoon ? undefined : "noopener noreferrer"}
                  className="btn-link-hover text-body-main normal-case capitalize tracking-normal text-[var(--color-text-light)] hover:text-white transition-colors no-underline pb-1 group relative w-fit font-[var(--font-body)]"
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
      </div>


    </footer>
  );
}




