"use client";

import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import './EducationSection.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Removed Air Purifier as requested
const MEDIA_ITEMS = [
  { 
    id: 2, 
    label: "Pure Hardware Automation: Microprocessor-Free Ambient Light Curtain Controller via Custom PCB",
    brief: "Engineered a purely analog automation system driven entirely by raw hardware logic. Designed a custom PCB utilizing light sensors and mechanical limit switches to actuate a motorized curtain mechanism, translating natural day-night cycles into direct mechanical action without the use of microcontrollers.",
    images: [
      { id: 'mt2', src: '/mechanical-trigger-1.jpg', label: "Component Detail", description: "Close-up of parts" },
      { id: 'mt1', src: '/mechanical-trigger.jpg', label: "Trigger Mechanism", description: "Main structure design" },
    ]
  },
  { 
    id: 3, 
    label: "End-to-End IoT Weather Station: Real-Time Environmental Monitoring with ESP32, Firebase, and Flutter",
    brief: "Engineered a complete hardware-to-software pipeline. Built custom ESP32 sensor nodes to capture live environmental metrics (temperature, humidity, light), syncing seamlessly to a responsive Flutter mobile dashboard via Firebase for real-time visualization.",
    images: [
      { id: 'fw2', src: '/flutter-homepage.png', label: "Home Page", description: "Current weather overview" },
      { id: 'fw1', src: '/flutter-landingpage.png', label: "Landing Page", description: "App intro & branding" },
      { id: 'fw3', src: '/flutter-searchcitypage.png', label: "Search City", description: "Search weather by location" },
      { id: 'fw4', src: '/flutter-detailpage.png', label: "Detail Page", description: "Detailed forecast" },
      { id: 'fw5', src: '/flutter-newspage.png', label: "News Page", description: "Climate & weather news" },
      { id: 'fw6', src: '/weatherstation.jpg', label: "Hardware Setup", description: "Physical ESP32 station" },
    ]
  },
  { 
    id: 4, 
    label: "Edge AI Vision System: Automated Videotron Anomaly Detection with Jetson Nano, Roboflow, and Telegram",
    brief: "Developed an edge-computing quality assurance pipeline for commercial LED displays. Built and trained a custom computer vision model using Roboflow deployed on a Jetson Nano. The system performs continuous 15-second interval analyses, instantly dispatching Telegram alerts to maintenance teams upon detecting dead panels or visual anomalies.",
    images: [
      { id: 'vt5', src: '/videotron-deadpanel-detect.jpg', label: "AI Detection", description: "Computer vision defect detection" },
      { id: 'vt1', src: '/videotron-jetson.jpg', label: "Hardware Setup", description: "NVIDIA Jetson Nano deployment" },
      { id: 'vt2', src: '/videotron-webcam.jpg', label: "Camera Setup", description: "Webcam monitoring installation" },
      { id: 'vt3', src: '/videotron-training-asset.jpg', label: "Data Training", description: "AI Model training dataset" },
      { id: 'vt4', src: '/videotron-deadpanel.jpg', label: "Defect Example", description: "Dead panel issue on display" },
      { id: 'vt6', src: '/videotron-notif-telegram.jpg', label: "Alert System", description: "Telegram notification bot" },
      { id: 'vt7', src: '/videotron-monitor-jetson.jpg', label: "Monitoring", description: "Jetson performance tracking" },
    ]
  },
  { 
    id: 5, 
    label: "Certifications",
    brief: "A curated collection of professional certifications validating continuous learning across multiple domains, including Cloud Architecture (AWS), programming languages, and modern web development practices.",
    images: [
      { id: 'c1', src: '/certificate-internship.jpg', label: '"Certificate of Internship" by NTT DATA', description: "Internship Completion" },
      { id: 'c2', src: '/certificate-aws-fundamentals.jpg', label: '"Getting Started with AWS Services Fundamentals for Beginners" by SimpleLearn', description: "Cloud Concepts & Foundations" },
      { id: 'c3', src: '/certificate-aws-beginner.jpg', label: '"AWS for Beginners" by SimpleLearn', description: "Intro to AWS Services" },
      { id: 'c4', src: '/certificate-python.png', label: '"Python" by Kaggle', description: "Mastering Python Basics" },
      { id: 'c5', src: '/certificate-intro-programming.png', label: '"Intro to Programming" by Kaggle', description: "Programming Foundations" },
      { id: 'c6', src: '/certificate-web-responsive-design.jpg', label: '"Responsive Web Design" by FreeCodeCamp', description: "Building Responsive Layouts" },
    ]
  }
];

const BoxlessGallery = ({ item }: { item: any }) => {
  return (
    <div className="boxless-gallery">
      <div 
        className="boxless-main-img" 
        style={{ position: 'relative', width: '100%', minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >
        <div className="gallery-rotator" style={{ position: 'relative', width: '100%', maxWidth: '450px', aspectRatio: '4/3', transformStyle: 'preserve-3d' }}>
          {item.images.map((img: any, idx: number) => (
            <div 
              key={idx} 
              className="boxless-img-layer" 
              style={{ 
                position: 'absolute', 
                top: 0, 
                left: 0, 
                width: '100%', 
                height: '100%', 
                opacity: 1, /* Initial opacity is 1 for all, stacked via zIndex */
                zIndex: item.images.length - idx,
                willChange: 'transform, opacity',
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
                backgroundColor: '#111'
              }}
            >
              <Image 
                src={img.src} 
                alt={img.label} 
                fill 
                style={{ objectFit: 'contain' }} 
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const CertificateList = ({ item }: { item: any }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  React.useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth <= 991;
      setIsMobile(mobile);
      if (!mobile) {
        setIsOpen(true);
      }
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="hs-accordion-wrapper hs-cert-list">
      <div className={`hs-accordion-item ${isOpen || !isMobile ? 'open' : ''}`}>
        <div 
          className="hs-accordion-header" 
          onClick={() => { if (isMobile) setIsOpen(!isOpen) }}
          style={{ 
            cursor: isMobile ? 'pointer' : 'default', 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            borderBottom: isMobile ? '1px solid rgba(255,255,255,0.2)' : 'none', 
            paddingBottom: '0.5rem', 
            marginBottom: '1rem' 
          }}
        >
          <h4 className="type-heading-sm hs-heading" style={{ margin: 0, color: 'rgba(255,255,255,0.7)' }}>Certificates Earned</h4>
          {isMobile && (
            <span className="hs-accordion-icon" style={{ transition: 'transform 0.3s ease', transform: isOpen ? 'rotate(90deg)' : 'rotate(0deg)' }}>
              {'>'}
            </span>
          )}
        </div>
        <div 
          className="hs-accordion-content" 
          style={{ 
            display: 'grid', 
            gridTemplateRows: (isOpen || !isMobile) ? '1fr' : '0fr', 
            transition: 'grid-template-rows 0.3s ease' 
          }}
        >
          <div style={{ overflow: 'hidden' }}>
            <ul style={{ listStyleType: 'disc', paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', paddingBottom: isMobile ? '1rem' : '0', margin: 0 }}>
              {item.images.map((cert: any, i: number) => (
                <li key={i} className="type-body" style={{ color: 'rgba(255,255,255,0.9)' }}>
                  {cert.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

const SplitTextWrapper = ({ text, className }: { text: string, className?: string }) => {
  return (
    <span className={className} style={{ display: 'inline-block' }}>
      {text.split(' ').map((word, wIdx, wordsArr) => (
        <span key={wIdx} style={{ display: 'inline-block', whiteSpace: 'nowrap', marginRight: wIdx === wordsArr.length - 1 ? '0' : '0.25em' }}>
          {word.split('').map((char, cIdx) => (
            <span key={cIdx} style={{ overflow: 'hidden', display: 'inline-block' }}>
              <span 
                className="hs-char-anim" 
                style={{ display: 'inline-block' }}
              >
                {char}
              </span>
            </span>
          ))}
        </span>
      ))}
    </span>
  );
};

export default function EducationSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  // Number of panels = Intro + MEDIA_ITEMS.length + Outro
  const totalPanels = MEDIA_ITEMS.length + 2;

  useGSAP(() => {
    if (!containerRef.current || !trackRef.current) return;

    const getScrollAmount = () => {
      let trackWidth = trackRef.current ? trackRef.current.scrollWidth : 0;
      return -(trackWidth - window.innerWidth);
    };

    const totalPanels = MEDIA_ITEMS.length + 2;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 0px)", () => {
      const tween = gsap.to(trackRef.current, {
        x: getScrollAmount,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: 1, // Soften the main track scroll slightly
          // Reduce sensitivity of scroll so the text is easier to read
          end: () => `+=${trackRef.current ? trackRef.current.scrollWidth * 1.5 : 0}`,
          invalidateOnRefresh: true
        }
      });

      // Animate the logo marker across the timeline dots
      const marker = document.querySelector('.hs-timeline-marker');
      const navContainer = document.querySelector('.hs-timeline-nav');
      if (marker && navContainer) {
        gsap.to(marker, {
          x: () => navContainer.clientWidth - 6, // 6px is the width of a single dot
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            scrub: 1, // exact same scrub as the track tween
            end: () => `+=${trackRef.current ? trackRef.current.scrollWidth * 1.5 : 0}`,
            invalidateOnRefresh: true
          }
        });
      }

      // Add Appearance Animations for each project panel
      gsap.utils.toArray('.hs-panel').forEach((panel: any, i: number) => {
        
        // Toggle active class on the timeline dot
        ScrollTrigger.create({
          trigger: panel,
          containerAnimation: tween,
          start: "left center",
          end: "right center",
          toggleClass: { targets: `.hs-dot-${i}`, className: "active" }
        });

        const textSide = panel.querySelector('.hs-text-side');
        const imgSide = panel.querySelector('.hs-image-side');
        const outroContent = panel.querySelector('.hs-outro-content');
        const introText = panel.querySelector('.hs-intro-text');

        const elementsToAnimate = [];
        if (textSide) elementsToAnimate.push(textSide);
        if (imgSide) elementsToAnimate.push(imgSide);
        if (outroContent) elementsToAnimate.push(outroContent);
        if (introText) elementsToAnimate.push(introText);

        if (elementsToAnimate.length > 0) {
          // Initial hidden state: slightly pushed down (y: 100)
          gsap.set(elementsToAnimate, { opacity: 0, y: 100, x: 0 });

          // Entrance animation matching Hero effect (y: 100 -> 0, power4.out)
          gsap.to(elementsToAnimate, {
            opacity: 1,
            y: 0,
            stagger: 0.1,
            ease: "power4.out",
            scrollTrigger: {
              trigger: panel,
              containerAnimation: tween,
              start: "left 95%", 
              end: "left 15%",   
              scrub: true,
            }
          });
        }

        // --- Image Scroll Animation (Simple Crossfade Slideshow) ---
        const imageLayers = panel.querySelectorAll('.boxless-img-layer');
        const numImages = imageLayers.length;

        if (numImages > 1) {
          gsap.set(imageLayers, {
            opacity: (i) => i === 0 ? 1 : 0,
            zIndex: (i) => numImages - i
          });

          const imgTl = gsap.timeline({
            scrollTrigger: {
              trigger: panel,
              containerAnimation: tween,
              start: "left 75%", // Starts animating when the panel enters well into view
              end: "right 25%",  // Finishes when panel is leaving view
              scrub: true,
            }
          });

          // Create a seamless crossfade sequence as the user scrolls
          imageLayers.forEach((img: any, idx: number) => {
            if (idx > 0) {
              imgTl.to(imageLayers[idx - 1], { opacity: 0, duration: 1, ease: 'none' }, `stage${idx}`)
                   .to(img, { opacity: 1, duration: 1, ease: 'none' }, `stage${idx}`)
                   .to({}, { duration: 0.5 }); // hold the frame briefly
            }
          });
        }

        const chars = panel.querySelectorAll('.hs-char-anim');
        if (chars.length > 0) {
          gsap.set(chars, { yPercent: 100, opacity: 0 });
          
          // Separate Intro panel logic so it triggers vertically, not via horizontal containerAnimation
          const isIntro = panel.classList.contains('hs-intro-panel');

          gsap.to(chars, {
            yPercent: 0,
            opacity: 1,
            duration: 1.2,
            stagger: 0.03,
            ease: "power4.out",
            scrollTrigger: isIntro ? {
              trigger: sectionRef.current,
              start: "top 70%",
              toggleActions: "play none none reverse"
            } : {
              trigger: panel,
              containerAnimation: tween,
              start: "left 85%",
              toggleActions: "play none none reverse"
            }
          });

          const colors = ['#ffffff', '#cccccc', '#999999', '#666666'];
          chars.forEach((el: any, j: number) => {
            const color = colors[j % 4];
            gsap.to(el, {
              color: color,
              textShadow: `0 10px 20px ${color}80`,
              duration: 0.4,
              delay: j * 0.03,
              scrollTrigger: isIntro ? {
                trigger: sectionRef.current,
                start: "top 70%",
                toggleActions: "play none none reverse"
              } : {
                trigger: panel,
                containerAnimation: tween,
                start: "left 85%",
                toggleActions: "play none none reverse"
              }
            });
            gsap.to(el, {
              color: 'white',
              textShadow: 'none',
              duration: 0.6,
              delay: (j * 0.03) + 0.8,
              clearProps: 'color,textShadow',
              scrollTrigger: isIntro ? {
                trigger: sectionRef.current,
                start: "top 70%",
                toggleActions: "play none none reverse"
              } : {
                trigger: panel,
                containerAnimation: tween,
                start: "left 85%",
                toggleActions: "play none none reverse"
              }
            });
          });
        }
      });

      return () => {
        tween.kill();
      };
    }); // End matchMedia
  }, { scope: sectionRef });

  return (
    <section className="education-section boxless-theme" ref={sectionRef}>
      
      <div className="hs-container" ref={containerRef}>
        <div className="hs-track" ref={trackRef}>
          
          {/* Panel 1: Intro */}
          <div className="hs-panel hs-intro-panel">
            <div className="hs-intro-content">
              <div className="hs-intro-text">
                <div className="section-header-top" style={{ marginBottom: '1rem', opacity: 0.5 }}>
                  <span className="section-header-label type-label">Introduction</span>
                </div>
                <h2 className="hs-intro-title type-title" style={{ marginBottom: '1.5rem' }}>
                  <SplitTextWrapper text="steven mulya tjendratama" />
                </h2>
                <p className="hs-intro-paragraph type-intro" style={{ maxWidth: '700px', opacity: 0.8 }}>
                  A full-stack engineer available for new opportunities, driven by a continuous desire to learn. I am currently exploring the deeper layers of the software ecosystem, including AI, CI/CD, and security, to build more robust and efficient digital solutions.
                </p>
                <div className="hs-scroll-indicator" style={{ marginTop: '3rem' }}>
                  <span>my academic projects</span>
                  <div className="hs-line"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Project Panels */}
          {MEDIA_ITEMS.map((item) => (
            <div className="hs-panel hs-project-panel" key={item.id}>
              
              <div className="hs-project-content">
                
                {/* Left Side: Seamless Image Gallery */}
                <div className="hs-image-side">
                  <BoxlessGallery item={item} />
                </div>

                {/* Right Side: Typography completely borderless */}
                <div className="hs-text-side">
                  <div className="hs-text-header">
                    <h2 className="hs-title type-heading-lg">{item.label}</h2>
                  </div>

                  <div className="hs-text-body">
                    {item.label === 'Certifications' ? (
                      <CertificateList item={item} />
                    ) : (
                      <p className="hs-paragraph" style={{ marginBottom: '1.5rem', marginTop: 0 }}>
                        {item.brief}
                      </p>
                    )}
                  </div>
                </div>

              </div>

            </div>
          ))}

          {/* Panel Last: Outro */}
          <div className="hs-panel hs-outro-panel">
            <div className="hs-outro-content">
              <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
                <Image src="/logo-binus.png" alt="Bina Nusantara" width={80} height={80} style={{ borderRadius: '16px', objectFit: 'contain', backgroundColor: 'white', padding: '12px' }} />
              </div>
              <div className="section-header-top" style={{ marginBottom: '1rem', opacity: 0.5 }}>
                <span className="section-header-label type-label">Graduated in 2025</span>
              </div>
              <h2 className="hs-intro-title type-title" style={{ marginBottom: '1.5rem' }}>
                <SplitTextWrapper text="Bachelor of Engineering" />
              </h2>
              <div className="section-header-top" style={{ opacity: 0.5, marginTop: '-0.5rem' }}>
                <span className="section-header-label type-label">Bina Nusantara University • Computer Engineering</span>
              </div>
              <div className="hs-outro-decorator"></div>
            </div>
          </div>

        </div>

        {/* Timeline Navigation */}
        <div className="hs-timeline-nav">
          <div className="hs-timeline-marker">✱</div>
          {Array.from({ length: totalPanels }).map((_, i) => {
            return (
              <React.Fragment key={i}>
                <div className="hs-timeline-item">
                  <div className={`hs-timeline-dot hs-dot-${i}`}></div>
                </div>
                {i < totalPanels - 1 && <div className="hs-timeline-line"></div>}
              </React.Fragment>
            );
          })}
        </div>

      </div>

    </section>
  );
}
