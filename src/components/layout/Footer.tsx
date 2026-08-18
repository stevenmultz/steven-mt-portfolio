import './Footer.css';

export default function Footer() {

  return (
    <footer 
      id="contact"
      className="footer-simple relative overflow-hidden md:overflow-visible"
    >
      <div className="container section-rows">
        
        {/* ROW 1: CTA & Links — centered */}
        <div className="flex flex-col items-center text-center gap-6">
          <h3 className="text-body-main uppercase text-[var(--color-text)] leading-relaxed">
            Ready to build your own website?
          </h3>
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

        {/* ROW 2: Core Values — desktop only, centered */}
        <div className="hidden md:flex flex-row items-center justify-center gap-8 md:gap-12">
          {['Planning', 'Design', 'Development', 'Deployment'].map((value) => (
            <span 
              key={value}
              className="text-label uppercase tracking-[0.15em] text-[var(--color-text)] opacity-50"
            >
              {value}
            </span>
          ))}
        </div>

      </div>
    </footer>
  );
}
