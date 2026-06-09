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

    // Stacked Cards Animation
    const cards = gsap.utils.toArray('.stacked-card') as HTMLElement[];
    
    cards.forEach((card, i) => {
      ScrollTrigger.create({
        trigger: card,
        start: `top top+=${100 + i * 40}`, // Stagger the pinning point
        endTrigger: '.stacked-cards-wrapper',
        end: `bottom bottom-=${(cards.length - i - 1) * 40}`,
        pin: true,
        pinSpacing: false, // Allows the next card to scroll up and cover it
        id: `card-${i}`
      });
      
      // Scale down previous cards slightly as new ones stack on top
      if (i > 0) {
        gsap.to(cards[i - 1], {
          scale: 0.95 - (0.02 * i),
          opacity: 0.6,
          scrollTrigger: {
            trigger: card,
            start: `top top+=${100 + i * 40}`,
            end: `top top+=${100 + (i-1) * 40}`,
            scrub: true
          }
        });
      }
    });

  }, { scope: sectionRef });

  return (
    <section className="section" id="features" ref={sectionRef} style={{ paddingBottom: '20vh' }}>
      <div className="container">
        <div style={{ marginBottom: '4rem' }}>
          <AnimatedText text="FREE FEATURES." className="type-title" />
          <p className="type-body animate-fade-in" style={{ animationDelay: '0.2s', marginTop: '1rem', opacity: 0.7 }}>
            A collection of handy tools and utilities, free to use.
          </p>
        </div>

        <div className="stacked-cards-wrapper" style={{ position: 'relative' }}>
          {FEATURES.map((feature, idx) => (
            <div key={idx} className="stacked-card">
              <div className="stacked-card-inner">
                {feature.thumbnail && (
                  <div className="stacked-bg-image">
                    <img src={feature.thumbnail} alt={feature.title} />
                    <div className="stacked-overlay"></div>
                  </div>
                )}
                <div className="stacked-content">
                  <div className="stacked-top">
                    {feature.isComingSoon && <span className="stacked-badge">Labs</span>}
                  </div>
                  <div className="stacked-bottom">
                    <h3 className="stacked-title">{feature.title}</h3>
                    <p className="stacked-desc">{feature.desc}</p>
                    <a href={feature.link} className="stacked-link">EXPLORE ↗</a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
