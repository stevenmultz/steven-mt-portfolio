import './Footer.css';

export default function Footer() {

  return (
    <footer 
      id="contact"
      className="footer-simple relative overflow-hidden md:overflow-visible"
    >
      <div className="container section-rows">
        
        {/* CTA & Links */}
        <div className="flex flex-col items-start md:items-center text-left md:text-center gap-6 md:gap-8">
          <div className="text-[length:var(--text-heading-2)] text-[var(--color-text)] leading-tight tracking-tight">
            Turn your Vision<br/>
            into Something<br/>
            the World Can See
          </div>
          <div className="flex flex-row flex-wrap items-center justify-start md:justify-center gap-4 md:gap-6 text-label font-heading uppercase tracking-widest opacity-80">
            <a href="mailto:stevenmulya@gmail.com" className="btn-link-hover text-[var(--color-text)]">
              Email
            </a>
            <span className="text-[var(--color-text-light)] opacity-50 italic lowercase font-body">or</span>
            <a href="https://wa.me/6287773298907" target="_blank" rel="noopener noreferrer" className="btn-link-hover text-[var(--color-text)]">
              WhatsApp
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-full container flex justify-start md:justify-center">
          <div className="text-label opacity-40 font-heading uppercase tracking-widest" style={{ color: 'var(--color-text-light)' }}>
            &copy; {new Date().getFullYear()} Mulatama
          </div>
        </div>

      </div>

    </footer>
  );
}
