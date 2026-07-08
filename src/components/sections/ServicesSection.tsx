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
    title: "Web Strategy & Architecture", 
    desc: "Planning the right tech stack, database, hosting, and goals like SEO or analytics before development starts.",
    image: "/split-bill.jpg"
  },
  { 
    id: "02",
    title: "UI/UX Design", 
    desc: "Designing clean, user-friendly interfaces — or consulting on your existing design direction.",
    image: "/weatherstation.jpg"
  },
  { 
    id: "03",
    title: "Web Development", 
    desc: "Building responsive websites for desktop and mobile based on approved design and strategy.",
    image: "/videotron-jetson.jpg"
  },
  { 
    id: "04",
    title: "Deployment & DevOps", 
    desc: "Handling domain, DNS, testing, and security checks to safely take your site live.",
    image: "/mechanical-trigger.jpg"
  },
  { 
    id: "05",
    title: "Maintenance & Analytics", 
    desc: "Ongoing support with performance monitoring and user behavior tracking via Google Analytics.",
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
              start: 'top 85%'
            }
          }
        );

        // Text color fill effect (reading guideline)
        const title = node.querySelector('.roadmap-title');
        const desc = node.querySelector('.roadmap-desc');
        gsap.to([title, desc], {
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
    <section ref={containerRef} id="services" className="bg-black" style={{ paddingTop: 'clamp(4rem, 15vw, 8rem)', paddingBottom: 'clamp(3rem, 10vw, 6rem)' }}>
      <div className="container">
        <div className="section-header-top works-label-anim" style={{ marginBottom: 'clamp(0.5rem, 2vw, 1rem)', opacity: 0, overflow: 'hidden', textAlign: 'center' }}>
          <AnimatedText text="Services" as="span" className="section-header-label type-label" splitType="chars" colorfulAppearance={true} duration={0.8} stagger={0.02} delay={0} />
        </div>
        <h2 className="hs-intro-title type-heading-md works-title-anim" style={{ marginBottom: 'clamp(1.5rem, 5vw, 4rem)', color: 'white', overflow: 'hidden', textAlign: 'center' }}>
          <AnimatedText text="What I Can Do For You" as="span" splitType="chars" colorfulAppearance={true} duration={0.8} stagger={0.02} delay={0.2} />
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
                <div className="roadmap-step-num">{item.id}</div>
                <h3 className="roadmap-title">
                  <AnimatedText text={item.title} as="span" splitType="chars" colorfulAppearance={true} duration={0.6} stagger={0.015} />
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
