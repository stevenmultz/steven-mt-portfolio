"use client";

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AnimatedText from './AnimatedText';
import './FreeFeaturesSection.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const FEATURES = [
  {
    title: "Split Bill",
    desc: "Fairly divide expenses, tax, and tips among friends with ease.",
    link: "https://splitbill-rust.vercel.app/",
    isComingSoon: false
  },
  {
    title: "Time Zone",
    desc: "Find the perfect meeting time across the globe.",
    link: "#",
    isComingSoon: true
  },
  {
    title: "PassGen",
    desc: "Generate secure passwords.",
    link: "#",
    isComingSoon: true
  },
  {
    title: "Coming Soon",
    desc: "More exciting features are on the way.",
    link: "#",
    isComingSoon: true
  },
  {
    title: "Coming Soon",
    desc: "More exciting features are on the way.",
    link: "#",
    isComingSoon: true
  },
  {
    title: "Coming Soon",
    desc: "More exciting features are on the way.",
    link: "#",
    isComingSoon: true
  }
];

export default function FreeFeaturesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Header animation
    gsap.fromTo('.ff-label-anim', 
      { opacity: 0, y: 50 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%'
        }
      }
    );

    gsap.fromTo('.ff-title-anim', 
      { opacity: 0, y: 50 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        delay: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%'
        }
      }
    );

    gsap.fromTo('.ff-desc-anim', 
      { opacity: 0, y: 50 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        delay: 0.6,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%'
        }
      }
    );

    gsap.fromTo('.ff-grid-item', 
      { opacity: 0, y: 40 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        stagger: 0.15, 
        delay: 0.8,
        ease: 'power3.out', 
        scrollTrigger: { 
          trigger: sectionRef.current, 
          start: 'top 85%' 
        } 
      }
    );
  }, { scope: sectionRef });

  return (
    <section className="section bg-black" id="features" ref={sectionRef} style={{ backgroundColor: '#000' }}>
      <div className="container">
        <div className="services-header" style={{ marginBottom: '4rem', textAlign: 'left', display: 'flex', flexDirection: 'column' }}>
          <div className="section-header-top ff-label-anim" style={{ marginBottom: '1rem', opacity: 0.5 }}>
            <span className="section-header-label type-label">Resources</span>
          </div>
          <h2 className="hs-intro-title type-title ff-title-anim" style={{ marginBottom: '1.5rem', color: '#fff' }}>
            <AnimatedText text="Free Features" as="span" splitType="chars" colorfulAppearance={true} duration={0.8} stagger={0.02} delay={0.2} />
          </h2>
          <p className="type-body ff-desc-anim" style={{ margin: 0, opacity: 0.7 }}>
            A collection of handy mini-tools and utilities built to solve everyday problems. Completely free to use.
          </p>
          <p className="type-body ff-desc-anim" style={{ margin: 0, opacity: 0.4, fontSize: '0.85rem', fontFamily: 'monospace', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '1rem' }}>
            Last updated: June 2026
          </p>
        </div>

        <div className="ff-grid">
          {FEATURES.map((feature, idx) => (
            <a key={idx} href={feature.link} className="ff-grid-item">
              <div className="ff-item-top">
                <h3 className="ff-title">{feature.title}</h3>
                {feature.isComingSoon && <span className="ff-badge">Labs</span>}
              </div>
              <p className="ff-desc">{feature.desc}</p>
              <div className="ff-arrow">→</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
