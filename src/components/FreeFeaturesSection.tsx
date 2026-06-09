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
    thumbnail: "/split-bill.jpg",
    isComingSoon: false
  },
  {
    title: "Time Zone",
    desc: "Find the perfect meeting time across the globe.",
    link: "#",
    thumbnail: "",
    isComingSoon: true
  },
  {
    title: "PassGen",
    desc: "Generate secure passwords.",
    link: "#",
    thumbnail: "",
    isComingSoon: true
  },
  {
    title: "Request",
    desc: "Request a feature!",
    link: "#",
    thumbnail: "",
    isComingSoon: true
  }
];

export default function FreeFeaturesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;

    gsap.fromTo('.bento-item',
      { opacity: 0, y: 30, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        }
      }
    );
  }, { scope: sectionRef });

  return (
    <section className="free-features-section" ref={sectionRef}>
      <div className="container">
        
        <div className="features-header">
          <div className="section-header-top" style={{ marginBottom: '1rem', opacity: 0.5 }}>
            <span className="section-header-label type-label" style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Playground & Labs</span>
          </div>
          <h2 className="hs-intro-title type-title" style={{ marginBottom: '1.5rem', color: 'white', overflow: 'hidden', fontSize: 'clamp(2.5rem, 4vw, 4rem)', lineHeight: 1.1, fontFamily: 'var(--font-heading)' }}>
            <AnimatedText text="Free Features." as="span" splitType="chars" colorfulAppearance={true} duration={1.2} stagger={0.03} />
          </h2>
          <p className="features-subtitle">
            Little tools and apps, free for everyone. <br/>
            <span style={{ opacity: 0.6 }}>You can request a feature, I'll do it in my free time.</span>
          </p>
        </div>

        <div className="bento-grid">
          {FEATURES.map((feature, idx) => (
            <a 
              key={idx} 
              href={feature.link} 
              className={`bento-item bento-item-${idx} ${feature.isComingSoon ? 'coming-soon' : ''}`}
            >
              {/* If it's the first large item and has an image, render image background */}
              {idx === 0 && feature.thumbnail && (
                <div className="bento-image-bg">
                  <img src={feature.thumbnail} alt={feature.title} />
                  <div className="bento-image-overlay"></div>
                </div>
              )}

              <div className="bento-content">
                <div className="bento-top">
                  {feature.isComingSoon && <span className="bento-badge">Labs</span>}
                </div>
                <div className="bento-bottom">
                  <h3 className="bento-title">{feature.title}</h3>
                  <p className="bento-desc">{feature.desc}</p>
                </div>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
