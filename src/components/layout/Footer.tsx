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

      {/* Scrolling Marquee */}
      <div className="marquee-container">
        <div className="marquee-content">
          {/* Double the list to make the infinite scroll seamless */}
          {[1, 2].map((group) => (
            <div key={group} className="flex">
              <div className="marquee-item">Web Design & Development<span className="opacity-100 flex items-center justify-center text-white">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 6v12"/><path d="M17.196 9 6.804 15"/><path d="m6.804 9 10.392 6"/></svg>
                </span>
              </div>
              <div className="marquee-item">E-commerce Development<span className="opacity-100 flex items-center justify-center text-white">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 6v12"/><path d="M17.196 9 6.804 15"/><path d="m6.804 9 10.392 6"/></svg>
                </span>
              </div>
              <div className="marquee-item">Backend & CMS Development<span className="opacity-100 flex items-center justify-center text-white">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 6v12"/><path d="M17.196 9 6.804 15"/><path d="m6.804 9 10.392 6"/></svg>
                </span>
              </div>
              <div className="marquee-item">SEO Audit<span className="opacity-100 flex items-center justify-center text-white">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 6v12"/><path d="M17.196 9 6.804 15"/><path d="m6.804 9 10.392 6"/></svg>
                </span>
              </div>
              <div className="marquee-item">Integration Services<span className="opacity-100 flex items-center justify-center text-white">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 6v12"/><path d="M17.196 9 6.804 15"/><path d="m6.804 9 10.392 6"/></svg>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
