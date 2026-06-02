"use client";
import './PartnersSection.css';

export default function PartnersSection() {
  return (
    <section className="page-section partners-page-section">
      <div className="partners-section container">
        <div className="marquee-container">
          <div className="marquee-track">
            {[1, 2].map((track) => (
              <div key={track} className="marquee-inner">
                <div className="partner-box bg-blue"><img src="/logo1.png" alt="Client Logo 1" /></div>
                <div className="partner-box bg-yellow"><img src="/logo2.png" alt="Client Logo 2" /></div>
                <div className="partner-box bg-green"><img src="/logo3.png" alt="Client Logo 3" /></div>
                <div className="partner-box bg-red"><img src="/logo4.png" alt="Client Logo 4" /></div>
                <div className="partner-box bg-blue"><img src="/logo5.png" alt="Client Logo 5" /></div>
                <div className="partner-box bg-yellow"><img src="/logo6.png" alt="Client Logo 6" /></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
