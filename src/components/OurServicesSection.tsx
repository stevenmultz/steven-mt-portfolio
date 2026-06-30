import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import AnimatedText from './AnimatedText';
import './OurServicesSection.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const SERVICE_VIDEOS = [
  "/website-service.mp4",
  "/website-service-2.mp4",
  "/mobile-service.mp4",
  "/mobile-service-2.mp4"
];

export default function OurServicesSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      
      setTimeout(() => {
        setActiveVideoIndex((prev) => (prev + 1) % SERVICE_VIDEOS.length);
        
        setTimeout(() => {
          setIsTransitioning(false);
        }, 100);
      }, 500); // 500ms for curtain to close

    }, 5000); // 5 seconds interval
    return () => clearInterval(interval);
  }, []);

  useGSAP(() => {
    if (!containerRef.current) return;

    // Services Split Layout Animation
    gsap.fromTo('.services-video-col',
      { opacity: 0, x: -50 },
      { opacity: 1, x: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.services-split-layout', start: 'top 75%' } }
    );

    const serviceItems = gsap.utils.toArray('.services-list-col h3, .service-list-item');
    gsap.fromTo(serviceItems,
      { opacity: 0, x: 50 },
      { opacity: 1, x: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out', scrollTrigger: { trigger: '.services-split-layout', start: 'top 75%' } }
    );
    gsap.fromTo('.works-label-anim', 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: containerRef.current, start: 'top 85%' } }
    );

  }, { scope: containerRef });

  return (
    <section ref={containerRef} id="services" className="bg-black" style={{ paddingTop: 'clamp(4rem, 15vw, 8rem)', paddingBottom: 'clamp(3rem, 10vw, 6rem)' }}>
      <div className="container">
        <div className="section-header-top works-label-anim" style={{ marginBottom: 'clamp(0.5rem, 2vw, 1rem)', opacity: 0 }}>
          <span className="section-header-label type-label">What I Can Offer You</span>
        </div>
        <h2 className="hs-intro-title type-heading-md works-title-anim" style={{ marginBottom: 'clamp(1.5rem, 5vw, 4rem)', color: 'white', overflow: 'hidden' }}>
          <AnimatedText text="Services & Solutions" as="span" splitType="chars" colorfulAppearance={true} duration={0.8} stagger={0.02} delay={0.2} />
        </h2>
        
        {/* Services Section Split Layout */}
        <div className="services-split-layout">
          <div className="services-video-col">
            <div className="services-video-wrapper">
              {SERVICE_VIDEOS.map((src, index) => (
                <video 
                  key={src}
                  src={src} 
                  autoPlay 
                  loop 
                  muted 
                  playsInline 
                  className={`services-video ${index === activeVideoIndex ? 'active' : ''}`}
                />
              ))}
              
              {/* TV Curtain Transition Elements */}
              <div className={`tv-curtain-container ${isTransitioning ? 'closed' : ''}`}>
                <div className="tv-curtain tv-curtain-top"></div>
                <div className="tv-curtain tv-curtain-bottom"></div>
              </div>
            </div>
            <div className="services-video-progress-container">
              {SERVICE_VIDEOS.map((_, index) => (
                <div key={index} className="services-video-progress-slot">
                  {index < activeVideoIndex && <div style={{ width: '100%', height: '100%', backgroundColor: '#fff' }} />}
                  {index === activeVideoIndex && <div className="services-video-progress-bar"></div>}
                </div>
              ))}
            </div>
          </div>
          
          <div className="services-list-col">
            <h3 style={{ fontSize: 'var(--text-body-desktop)', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.05em', margin: 0, marginBottom: '1.5rem' }}>Areas of Focus</h3>
            <div className="service-list-container" style={{ marginTop: 0 }}>
              {[
                { label: "Tech Strategy", desc: "Strategic technology planning and digital consulting to help businesses build scalable and future-ready solutions." },
                { label: "Creative Concept", desc: "Creative direction and user-centered design that transform ideas into engaging digital experiences." },
                { label: "Web Development", desc: "Custom web development focused on performance, scalability, and seamless functionality." },
                { label: "Deployment & QA", desc: "Comprehensive testing and deployment to ensure every product is reliable, secure, and ready for launch." },
                { label: "System Support", desc: "Ongoing maintenance, optimization, and technical support to ensure long-term system stability and growth." }
              ].map((service, index) => (
                <div key={index} className="service-list-item">
                  <span className="service-label-pill">{service.label}</span>
                  <p className="service-desc-text">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
