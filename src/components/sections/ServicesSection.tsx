import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import AnimatedText from '../ui/AnimatedText';
import './ServicesSection.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const ROADMAP_DATA = [
  { 
    id: "01",
    title: "Planning", 
    desc: "Strategic technology planning and digital consulting to help businesses build scalable and future-ready solutions.",
    image: "/split-bill.jpg"
  },
  { 
    id: "02",
    title: "Design", 
    desc: "Creative direction and user-centered design that transform ideas into engaging digital experiences.",
    image: "/weatherstation.jpg"
  },
  { 
    id: "03",
    title: "Develop", 
    desc: "Custom web development focused on performance, scalability, and seamless functionality.",
    image: "/videotron-jetson.jpg"
  },
  { 
    id: "04",
    title: "Launch", 
    desc: "Comprehensive testing and deployment to ensure every product is reliable, secure, and ready for launch.",
    image: "/mechanical-trigger.jpg"
  },
  { 
    id: "05",
    title: "Maintenance", 
    desc: "Ongoing maintenance, optimization, and technical support to ensure long-term system stability and growth.",
    image: "/videotron-deadpanel.jpg"
  }
];

export default function ServicesSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    // Header animation
    gsap.fromTo('.works-label-anim', 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: containerRef.current, start: 'top 85%' } }
    );

    // Roadmap Line animation
    const roadmapContainer = containerRef.current.querySelector('.roadmap-container');
    if (roadmapContainer) {
      // Animate line progress
      gsap.to('.roadmap-line-progress', {
        height: '100%',
        ease: 'none',
        scrollTrigger: {
          trigger: roadmapContainer,
          start: 'top 30%',
          end: 'bottom 70%',
          scrub: true
        }
      });

      // Animate each node
      const nodes = gsap.utils.toArray('.roadmap-node');
      nodes.forEach((node: any) => {
        // Dot activation
        const dot = node.querySelector('.roadmap-dot');
        ScrollTrigger.create({
          trigger: node,
          start: 'top 60%',
          onEnter: () => dot.classList.add('active'),
          onLeaveBack: () => dot.classList.remove('active'),
        });

        // Content fade & slide
        gsap.fromTo(node, 
          { opacity: 0, y: 50 },
          { 
            opacity: 1, 
            y: 0, 
            duration: 0.8, 
            ease: 'power3.out',
            scrollTrigger: {
              trigger: node,
              start: 'top 75%'
            }
          }
        );
      });
    }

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
        
        {/* Roadmap Map Layout */}
        <div className="roadmap-container">
          <div className="roadmap-line">
            <div className="roadmap-line-progress"></div>
          </div>
          
          {ROADMAP_DATA.map((item) => (
            <div key={item.id} className="roadmap-node">
              <div className="roadmap-dot"></div>
              
              <div className="roadmap-content">
                <div className="roadmap-step-num">{item.id}</div>
                <h3 className="roadmap-title">{item.title}</h3>
                <p className="roadmap-desc">{item.desc}</p>
              </div>
              
              <div className="roadmap-image-wrapper">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="roadmap-image"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
