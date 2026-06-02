"use client";
import AnimatedText from './AnimatedText';
import './ServicesSection.css';

export default function ServicesSection() {
  return (
    <section id="services" className="page-section bg-yellow">
      <div className="container">
        <div className="fluid-header services-header">
          <AnimatedText text="Services & Capabilities" as="h2" splitType="words" className="services-title" />
        </div>
        
        <div className="services-grid">
          <div>
            <AnimatedText text="01 //" as="div" className="service-number text-blue" />
            <AnimatedText text="Frontend Engineering" as="h3" splitType="words" className="service-heading" />
            <AnimatedText text="Building blazing fast, robust, and flawlessly animated user interfaces using Next.js, React, and GSAP. Bringing designs to life with pixel-perfect precision." splitType="lines" as="p" className="service-desc" />
          </div>
          <div>
            <AnimatedText text="02 //" as="div" className="service-number text-red" />
            <AnimatedText text="Creative Development" as="h3" splitType="words" className="service-heading" />
            <AnimatedText text="Creating immersive WebGL experiences and custom interactive shaders using Three.js and React Three Fiber to push the boundaries of the modern web." splitType="lines" as="p" className="service-desc" />
          </div>
          <div>
            <AnimatedText text="03 //" as="div" className="service-number text-green" />
            <AnimatedText text="System Architecture" as="h3" splitType="words" className="service-heading" />
            <AnimatedText text="Designing scalable full-stack architectures that can handle massive traffic spikes seamlessly, ensuring your digital presence is unbreakable." splitType="lines" as="p" className="service-desc" />
          </div>
        </div>
      </div>
    </section>
  );
}
