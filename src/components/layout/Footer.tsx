import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer 
      id="contact"
      className="footer-simple relative overflow-hidden md:overflow-visible"
      style={{
        paddingTop: 'calc(var(--section-spacing-y) * 2)',
        paddingBottom: 'calc(var(--section-spacing-y) / 4)'
      }}
    >
      <div className="container flex flex-col gap-[var(--spacing-content-gap)]">
        
        {/* ROW 0: Core Values */}
        <div className="grid-12">
          <div className="col-span-12 md:col-span-3 flex flex-col items-start">
            <div className="section-header-top overflow-hidden">
              <span className="section-header-label text-label uppercase tracking-[0.15em] text-[var(--color-text)] opacity-50">Foundation</span>
            </div>
          </div>
          <div className="col-span-12 md:col-span-3 flex flex-col items-start">
            <div className="section-header-top overflow-hidden">
              <span className="section-header-label text-label uppercase tracking-[0.15em] text-[var(--color-text)] opacity-50">Presence</span>
            </div>
          </div>
          <div className="col-span-12 md:col-span-3 flex flex-col items-start">
            <div className="section-header-top overflow-hidden">
              <span className="section-header-label text-label uppercase tracking-[0.15em] text-[var(--color-text)] opacity-50">Grow</span>
            </div>
          </div>
          <div className="col-span-12 md:col-span-3 flex flex-col items-start">
            <div className="section-header-top overflow-hidden">
              <span className="section-header-label text-label uppercase tracking-[0.15em] text-[var(--color-text)] opacity-50">Evolve</span>
            </div>
          </div>
        </div>

        {/* ROW 1: CTA & Links */}
        <div className="grid-12">
          <div className="col-span-12 md:col-span-6 flex flex-col items-start justify-center">
            <h3 className="text-body-main uppercase text-[var(--color-text)] leading-relaxed">
              Ready to build your own website?
            </h3>
          </div>
          <div className="col-span-12 md:col-span-6 flex flex-row flex-wrap items-center justify-start md:justify-end gap-4 text-body-main">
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




