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
          <div className="text-body-main text-[var(--color-text)] leading-relaxed">
            Turn your Vision<br/>
            into Something<br/>
            the World Can See
          </div>
          <div className="flex flex-row flex-wrap items-center justify-start md:justify-center gap-4 md:gap-6 text-label md:text-body-main">
            <a href="mailto:stevenmulya@gmail.com" className="btn-link-hover text-[var(--color-text)]">
              Email
            </a>
            <span className="text-[var(--color-text-light)] opacity-50 text-[0.6rem] md:text-label italic">or</span>
            <a href="https://wa.me/6287773298907" target="_blank" rel="noopener noreferrer" className="btn-link-hover text-[var(--color-text)]">
              WhatsApp
            </a>
          </div>
        </div>

      </div>

    </footer>
  );
}
