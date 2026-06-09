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
    gsap.fromTo('.ff-grid-item', 
      { opacity: 0, y: 40 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        stagger: 0.1, 
        ease: 'power3.out', 
        scrollTrigger: { 
          trigger: '.ff-grid', 
          start: 'top 85%' 
        } 
      }
    );
  }, { scope: sectionRef });

  return (
    <section className="section bg-black" id="features" ref={sectionRef} style={{ backgroundColor: '#000' }}>
      <div className="container">
        <div style={{ marginBottom: '4rem', textAlign: 'center' }}>
          <AnimatedText text="FREE FEATURES." className="type-title" />
          <p className="type-body animate-fade-in" style={{ animationDelay: '0.2s', marginTop: '1rem', opacity: 0.7 }}>
            A collection of handy tools and utilities, free to use.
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
