"use client";

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AnimatedText from './AnimatedText';
import Image from 'next/image';
import './FreeFeaturesSection.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function FreeFeaturesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Header animation
    gsap.fromTo('.ff-label-anim', 
      { opacity: 0, y: 50 },
      { 
        opacity: 0.5, 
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
      { opacity: 0, y: 40 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        stagger: 0.2, 
        delay: 0.4,
        ease: 'power3.out', 
        scrollTrigger: { 
          trigger: sectionRef.current, 
          start: 'top 85%' 
        } 
      }
    );

    // TV Curtain Animation for the images, individually triggered
    const imageCols = gsap.utils.toArray('.ff-image-col');
    imageCols.forEach((col: any, i) => {
      gsap.to(col, {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 1.5,
        ease: 'power3.inOut',
        scrollTrigger: {
          trigger: col,
          start: 'top 85%',
        }
      });
    });
  }, { scope: sectionRef });

  const featuresList = [
    { src: '/split-bill.jpg', title: 'Splitbill', desc: 'A simple web app to easily calculate and split bills among friends.', isLocked: false, link: 'https://splitbill-rust.vercel.app/' },
    { src: '/web-service-two.jpg', title: 'Time Zone', desc: 'Global timezone converter and meeting planner.', isLocked: true, link: '#' },
    { src: '/web-service-three.jpg', title: 'PassGen', desc: 'Secure local password generator utility.', isLocked: true, link: '#' }
  ];

  return (
    <section className="section free-features-section" id="features" ref={sectionRef}>
      <div className="container">
        <div className="services-header" style={{ textAlign: 'left', display: 'flex', flexDirection: 'column' }}>
          <div className="section-header-top ff-label-anim" style={{ marginBottom: '1rem', opacity: 0.5, overflow: 'hidden' }}>
            <AnimatedText text="Resources" as="span" className="section-header-label type-label" splitType="chars" duration={0.8} stagger={0.02} delay={0} />
          </div>
          <h2 className="hs-intro-title type-heading-md ff-title-anim" style={{ marginBottom: '1.5rem', color: '#fff', overflow: 'hidden' }}>
            <AnimatedText text="Free Features" as="span" splitType="chars" colorfulAppearance={true} duration={0.8} stagger={0.02} delay={0.2} />
          </h2>
          <p className="type-body ff-desc-anim" style={{ margin: 0, opacity: 0.7 }}>
            A visual showcase of experimental layouts and concepts. More features coming soon.
          </p>
        </div>

        <div className="ff-image-columns">
          {featuresList.map((item, idx) => {
            const content = (
              <>
                <div className="ff-image-col">
                  <img 
                    src={item.src} 
                    alt={item.title} 
                    className={`ff-image-inner ${item.isLocked ? 'locked-img' : ''}`}
                  />
                  {item.isLocked && (
                    <div className="ff-locked-overlay">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                        <path d="M7 11V7a5 5 0 0110 0v4"></path>
                      </svg>
                      <span>Coming Soon</span>
                    </div>
                  )}
                </div>
                <div className="ff-text-content">
                  <h3 className="ff-item-title">{item.title}</h3>
                  <p className="ff-item-desc">{item.desc}</p>
                </div>
              </>
            );

            return item.isLocked ? (
              <div key={idx} className="ff-item-wrapper is-locked">
                {content}
              </div>
            ) : (
              <a key={idx} href={item.link} target="_blank" rel="noopener noreferrer" className="ff-item-wrapper is-unlocked">
                {content}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
