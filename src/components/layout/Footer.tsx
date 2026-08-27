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
          <h3 className="text-body-main uppercase text-[var(--color-text)] leading-relaxed">
            Let's turn your vision into something the world can see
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

      </div>

      {/* Bottom Branding */}
      <div className="absolute bottom-8 left-0 w-full z-10 pointer-events-none">
        <div className="container grid-12">
          <div className="col-span-12 md:col-span-3 text-left">
            <div className="font-heading text-heading-3 uppercase opacity-50 text-[var(--color-text)]">
              MULATAMA
            </div>
          </div>
          {/* Sisa 9 kolom (md:col-span-9) dibiarkan kosong sesuai proporsi 3:9 */}
        </div>
      </div>
    </footer>
  );
}
