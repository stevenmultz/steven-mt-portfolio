"use client";

import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AnimatedText from '../ui/AnimatedText';
import Image from 'next/image';
import './FeaturesSection.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function FeaturesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(4);
  const [expandedItems, setExpandedItems] = useState<Set<number>>(new Set());
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const toggleExpand = (idx: number, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setExpandedItems(prev => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  useEffect(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth <= 767) {
        setItemsPerView(1);
      } else if (window.innerWidth <= 991) {
        setItemsPerView(3);
      } else {
        setItemsPerView(4);
      }
    };
    
    updateItemsPerView();
    window.addEventListener('resize', updateItemsPerView);
    return () => window.removeEventListener('resize', updateItemsPerView);
  }, []);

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

    // Scale up animation for the images with echo ghost effect
    const imageCols = gsap.utils.toArray('.ff-image-col');
    imageCols.forEach((col: any) => {
      const main = col.querySelector('.ff-image-main');
      const g1 = col.querySelector('.ghost-1');
      const g2 = col.querySelector('.ghost-2');
      const g3 = col.querySelector('.ghost-3');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: col,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        }
      });

      // Ghosts start earlier so they are larger than the main image as it grows
      tl.fromTo(g3, { scale: 0, opacity: 0.3 }, { scale: 1, opacity: 0, duration: 1.2, ease: 'power3.out' }, 0);
      tl.fromTo(g2, { scale: 0, opacity: 0.6 }, { scale: 1, opacity: 0, duration: 1.2, ease: 'power3.out' }, 0.1);
      tl.fromTo(g1, { scale: 0, opacity: 1.0 }, { scale: 1, opacity: 0, duration: 1.2, ease: 'power3.out' }, 0.2);
      
      // Main image starts last
      tl.fromTo(main, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.2, ease: 'power3.out' }, 0.3);
    });
  }, { scope: sectionRef });

  const featuresList = [
    {
      src: '/videotron-deadpanel-detect.jpg',
      title: 'Computer Vision',
      date: '2025',
      desc: "My thesis project focused on detecting dead panels on LED videotrons using a Roboflow-trained AI model deployed on Jetson Nano. The system captures frames every 5 minutes for power efficiency and sends instant alerts via Telegram.",
      isLocked: false,
      link: '#'
    },
    {
      src: '/flutter-detailpage.png',
      title: 'IoT Mobile Apps',
      date: '2024',
      desc: "For a university project, I built an ESP32-based device with a custom PCB and multi-sensor input (humidity, light, air quality) synced to Firebase, paired with a self-built Flutter app for real-time remote environmental monitoring.",
      isLocked: false,
      link: '#'
    },
    {
      src: '/mechanical-trigger.jpg',
      title: 'Mechanical Triggers',
      date: '2024',
      desc: "A university project where I designed and assembled a microcontroller-free PCB to automate curtain movement using light sensors, a servo motor, and limit switches — closing at night, opening at dawn to save energy, inspired by daylight use in hospitals and glass buildings.",
      isLocked: false,
      link: '#'
    },
    {
      src: '/autocad.jpg',
      title: '3D CAD Design',
      date: '2024',
      desc: "As part of a university project, I engineered a 3-tier stacked casing in AutoCAD for a smart air purifier, housing a custom PCB, centrifugal fan, and filter system — built for airflow efficiency, secure assembly, and easy maintenance.",
      isLocked: false,
      link: '#'
    },
    { 
      src: '/explore-chatwoot.svg', 
      title: 'Chatwoot', 
      date: 'June 2026',
      desc: "Self-hosting Chatwoot as an omnichannel inbox — merging Telegram, WhatsApp, Instagram, TikTok, Tokopedia, and Shopee into one dashboard — has been a great learning experience, with n8n as middleware translating each platform's API and syncing key conversations to Slack, all without relying on any SaaS subscription.", 
      isLocked: false, 
      link: '#' 
    },
    { 
      src: '/explore-nifi.svg', 
      title: 'Apache NiFi', 
      date: 'May 2026',
      desc: "Learning Apache NiFi to migrate tens of thousands of employee records from multiple source tables into Odoo has been a solid learning experience — its visual flow design, batch processing, and real-time provenance tracking made a complex, large-scale data migration far more manageable and transparent than writing manual ETL scripts.", 
      isLocked: false, 
      link: '#' 
    },
    { 
      src: '/split-bill.jpg', 
      title: 'Split Bill AI', 
      date: 'May 2026',
      desc: "Built a split-bill web app using Gemini AI and Antigravity — snap a photo of the receipt, AI extracts the items, prices, and tax into text, then you assign names and items per person, and it automatically calculates who owes what, cross-checking the summed totals against the original bill to catch any errors.", 
      isLocked: false, 
      link: 'https://splitbill-rust.vercel.app/' 
    },
    { 
      src: '/explore-figma-weave.jpg', 
      title: 'Figma Weave', 
      date: 'July 2026',
      desc: `Just starting to explore Figma Weave, recommended by my designer as a great entry point into AI-assisted design — since I come from a tech-heavy background, this feels like the right tool to finally get hands-on with design workflows instead of just admiring them from a distance.`, 
      isLocked: false, 
      link: '#' 
    },
    { 
      src: '/explore-font.jpg', 
      title: 'Typography Basics', 
      date: 'June 2026',
      desc: `Also diving into font fundamentals as a beginner — beyond layout and color theory, I've realized typography is just as critical to good design, so I'm leveling up on things like font pairing, hierarchy, and readability to stop being "design-blind" outside of pure tech tools.`, 
      isLocked: false, 
      link: '#' 
    }
  ];

  const maxIndex = Math.max(0, featuresList.length - itemsPerView);

  const handlePrev = () => {
    setCurrentIndex(prev => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex(prev => Math.min(maxIndex, prev + 1));
  };

  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent | React.MouseEvent) => {
    setTouchEnd(null);
    if ('touches' in e) {
      setTouchStart(e.targetTouches[0].clientX);
    } else {
      setTouchStart((e as React.MouseEvent).clientX);
      setIsDragging(true);
    }
  };

  const onTouchMove = (e: React.TouchEvent | React.MouseEvent) => {
    if (!touchStart) return;
    if ('touches' in e) {
      setTouchEnd(e.targetTouches[0].clientX);
    } else if (isDragging) {
      setTouchEnd((e as React.MouseEvent).clientX);
    }
  };

  const onTouchEnd = () => {
    setIsDragging(false);
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    
    if (distance > minSwipeDistance) handleNext();
    if (distance < -minSwipeDistance) handlePrev();
    
    setTouchStart(null);
    setTouchEnd(null);
  };

  return (
    <section className="section free-features-section" id="features" ref={sectionRef}>
      <div className="container">
        <div className="services-header" style={{ textAlign: 'left', display: 'flex', flexDirection: 'column' }}>
          <div className="section-header-top ff-label-anim" style={{ marginBottom: '1rem', opacity: 0.5, overflow: 'hidden' }}>
            <AnimatedText text="Explore" as="span" className="section-header-label type-label" splitType="chars" duration={0.8} stagger={0.02} delay={0} />
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem', width: '100%' }}>
            <h2 className="hs-intro-title type-heading-md ff-title-anim" style={{ margin: 0, color: '#fff', overflow: 'hidden', paddingBottom: '0.1em' }}>
              <AnimatedText text="What I've Been Learning Recently" as="span" splitType="chars" colorfulAppearance={true} duration={0.8} stagger={0.02} delay={0.2} />
            </h2>
            
            <div className="ff-desc-anim" style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              width: '100%'
            }}>
              <span style={{ 
                fontSize: '0.85rem', 
                letterSpacing: '0.05em',
                userSelect: 'none',
                fontFamily: 'var(--font-body)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem'
              }}>
                <span style={{ color: 'var(--color-primary, #ccc)' }}>Showing</span>
                <strong style={{ color: '#fff' }}>{currentIndex + 1}&ndash;{Math.min(currentIndex + itemsPerView, featuresList.length)}</strong>
                <span style={{ opacity: 0.5 }}>of</span>
                <strong style={{ color: '#fff' }}>{featuresList.length} items</strong>
              </span>
              <div style={{ display: 'flex', gap: '0.2rem' }}>
                <button 
                  onClick={handlePrev} 
                  disabled={currentIndex === 0}
                  className={`carousel-arrow ${currentIndex === 0 ? 'disabled' : ''}`}
                  aria-label="Previous item"
                  style={{ width: 'auto', padding: '0 0.5rem', fontSize: 'var(--font-size-h6-desktop)', fontFamily: 'var(--font-heading)', letterSpacing: '0.05em' }}
                >
                  Prev.
                </button>
                <button 
                  onClick={handleNext} 
                  disabled={currentIndex === maxIndex}
                  className={`carousel-arrow ${currentIndex === maxIndex ? 'disabled' : ''}`}
                  aria-label="Next item"
                  style={{ width: 'auto', padding: '0 0.5rem', fontSize: 'var(--font-size-h6-desktop)', fontFamily: 'var(--font-heading)', letterSpacing: '0.05em' }}
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>

        <div 
          className="ff-carousel-viewport"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          onMouseDown={onTouchStart}
          onMouseMove={onTouchMove}
          onMouseUp={onTouchEnd}
          onMouseLeave={onTouchEnd}
          style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
        >
          <div className="ff-carousel-track" style={{ transform: `translateX(calc(${currentIndex} * -1 * (var(--slide-width) + 2rem)))` }}>
            {featuresList.map((item, idx) => {
              const content = (
                <>
                  <div className="ff-image-col" style={{ backgroundColor: 'transparent' }}>
                    <div className="ff-image-ghost ghost-3" style={{ backgroundColor: '#333333', zIndex: 0, position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}></div>
                    <div className="ff-image-ghost ghost-2" style={{ backgroundColor: '#888888', zIndex: 1, position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}></div>
                    <div className="ff-image-ghost ghost-1" style={{ backgroundColor: '#ffffff', zIndex: 2, position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}></div>
                    
                    <div className="ff-image-main" style={{ 
                      zIndex: 3, 
                      position: 'absolute', 
                      top: 0, left: 0, 
                      width: '100%', height: '100%', 
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      backgroundColor: item.src.includes('.svg') ? 'white' : '#111' 
                    }}>
                      {item.title === 'Split Bill AI' && (
                        <a 
                          href={item.link} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="visit-site-badge"
                        >
                          Visit Site ↗
                        </a>
                      )}
                      <Image 
                        src={item.src} 
                        alt={item.title} 
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        draggable={false}
                        className={`ff-image-inner ${item.isLocked ? 'locked-img' : ''}`}
                        style={item.src.includes('.svg') ? { objectFit: 'contain', padding: '2rem' } : { objectFit: 'cover' }}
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
                  </div>
                  <div className="ff-text-content">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', width: '100%', marginBottom: '0.2rem' }}>
                      <h3 className="ff-item-title">{item.title}</h3>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontSize: '0.75rem', opacity: 0.6, fontFamily: 'var(--font-body)' }}>{item.date}</span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                      <p className="ff-item-desc" style={{
                        display: '-webkit-box',
                        WebkitLineClamp: expandedItems.has(idx) ? 'unset' : 5,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden'
                      }}>
                        {item.desc}
                      </p>
                      <button 
                        onClick={(e) => toggleExpand(idx, e)}
                        style={{ 
                          background: 'none', border: 'none', color: '#fff', 
                          opacity: 0.7, padding: 0, marginTop: '0.5rem', 
                          cursor: 'pointer', textDecoration: 'underline', 
                          fontSize: '0.8rem' 
                        }}
                      >
                        {expandedItems.has(idx) ? 'Read Less' : 'Read More'}
                      </button>
                    </div>
                  </div>
                </>
              );

              return (
                <div key={idx} className={`ff-item-wrapper ${item.isLocked ? 'is-locked' : 'is-unlocked'}`}>
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

