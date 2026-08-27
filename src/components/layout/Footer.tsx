import './Footer.css';

export default function Footer() {

  return (
    <footer 
      id="contact"
      className="footer-simple relative overflow-hidden md:overflow-visible"
    >
      <div className="container section-rows">
        
        {/* CTA & Links — centered */}
        <div className="flex flex-col items-center text-center gap-6">
          <div className="text-body-main text-[var(--color-text)] leading-relaxed">
            Turn your Vision<br/>
            into Something<br/>
            the World Can See
          </div>
          <div className="flex flex-row flex-wrap items-center justify-center gap-6 text-body-main">
            <a href="mailto:stevenmulya@gmail.com" className="btn-link-hover text-[var(--color-text)]">
              Email
            </a>
            <span className="text-[var(--color-text-light)] opacity-50 text-label italic">or</span>
            <a href="https://wa.me/6287773298907" target="_blank" rel="noopener noreferrer" className="btn-link-hover text-[var(--color-text)]">
              WhatsApp
            </a>
          </div>
        </div>

      </div>

    </footer>
  );
}
