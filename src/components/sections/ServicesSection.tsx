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
    title: "Planning & Strategy", 
    desc: "Laying the First Steps. Mapping out goals, structure, and content before development begins."
  },
  { 
    id: "02",
    title: "UI/UX Design", 
    desc: "Shaping the Experience. Designing interfaces that are clear, intuitive, and easy to use."
  },
  { 
    id: "03",
    title: "Web Development", 
    desc: "Building the Vehicle. Turning designs into a working, reliable website."
  },
  { 
    id: "04",
    title: "Deployment & Launch", 
    desc: "Preparing the Road Ahead. Getting everything tested, live, and ready for your users."
  },
  { 
    id: "05",
    title: "Support & Maintenance", 
    desc: "Staying by Your Side. Helping with updates and fixes after launch."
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
      const nodes = gsap.utils.toArray('.roadmap-node') as Element[];
      nodes.forEach((node: Element) => {
        // Dot activation
        const dot = node.querySelector('.roadmap-dot');
        ScrollTrigger.create({
          trigger: node,
          start: 'top 60%',
          onEnter: () => dot?.classList.add('active'),
          onLeaveBack: () => dot?.classList.remove('active'),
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
              start: 'top 85%'
            }
          }
        );

        // Text color fill effect for title
        const title = node.querySelector('.roadmap-title');
        gsap.to(title, {
          color: 'rgba(255, 255, 255, 1)',
          ease: 'none',
          scrollTrigger: {
            trigger: node,
            start: 'top 65%',
            end: 'top 35%',
            scrub: true
          }
        });

        const desc = node.querySelector('.roadmap-desc');
        
        // Immediately unblur when entering the screen
        gsap.to(desc, {
          filter: 'blur(0px)',
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: node,
            start: 'top 85%',
          }
        });

        // Text color fill effect for description
        gsap.to(desc, {
          color: 'rgba(255, 255, 255, 1)',
          ease: 'none',
          scrollTrigger: {
            trigger: node,
            start: 'top 65%',
            end: 'top 35%',
            scrub: true
          }
        });
      });
    }

  }, { scope: containerRef });

  return (
    <section ref={containerRef} id="services" className="section bg-black">
      <div className="container">
        <div className="section-header-top works-label-anim services-title mb-[clamp(0.5rem,2vw,1rem)] opacity-0 overflow-hidden">
          <AnimatedText text="Services" as="span" className="section-header-label type-label" splitType="chars" colorfulAppearance={true} duration={0.8} stagger={0.02} delay={0} />
        </div>
        <h2 className="hs-intro-title type-heading-md works-title-anim services-title mb-[clamp(1.5rem,5vw,4rem)] text-white overflow-hidden">
          <AnimatedText text="Every Step, Together" as="span" splitType="chars" colorfulAppearance={true} duration={0.8} stagger={0.02} delay={0.2} />
        </h2>
        
        {/* Roadmap Map Layout */}
        <div className="roadmap-container">
          <div className="roadmap-line">
            <div className="roadmap-line-progress"></div>
          </div>
          
          {ROADMAP_DATA.map((item, index) => (
            <div key={item.id} className={`roadmap-node ${index % 2 === 0 ? 'node-left' : 'node-right'}`}>
              <div className="roadmap-dot"></div>
              
              <div className="roadmap-content">
                <h3 className="roadmap-title">
                  <AnimatedText text={`${item.id}. ${item.title}`} as="span" splitType="chars" colorfulAppearance={true} duration={0.6} stagger={0.015} />
                </h3>
                <p className="roadmap-desc">{item.desc}</p>
              </div>
              

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
