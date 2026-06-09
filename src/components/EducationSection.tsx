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
    id: 1, 
    label: "IoT Weather Station & Companion App",
    timeline: "2024",
    problem: "The lack of highly localized, integrated weather monitoring systems that combine real-time sensor data with global news and forecasting in a single accessible platform.",
    skills: "Hardware Engineering (PCB Design, 3D CAD), Embedded Systems (ESP32, Sensor Integration), Mobile Development (Flutter), Backend & API (Firebase, REST API).",
    overview: "Developed an end-to-end IoT ecosystem. Engineered the physical hardware from scratch—including custom PCB and 3D-printed casing—and built a full-featured Flutter mobile app to visualize live local environmental metrics, fetch weather APIs for global searches, and aggregate weather news.",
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
    id: 3, 
    label: "Autonomous Mechanical Blinds",
    timeline: "2023",
    problem: "Over-reliance on complex, expensive microcontrollers and software for simple, routine household automation.",
    skills: "Pure Electronics, Electromechanical Logic, Circuit Design, Sensor Integration (LDR), Motor Control (DC Gear Motor, Limit Switches).",
    overview: "Designed a purely mechanical and electronic automation system without the use of an MCU (like ESP32 or Arduino). Built an autonomous circuit using light sensors and limit switches to intelligently drive a gear motor, automatically opening the blinds at dawn and closing them at dusk.",
    images: [
      { id: 'mt2', src: '/mechanical-trigger-1.jpg', label: "Component Detail", description: "Close-up of parts" },
      { id: 'mt1', src: '/mechanical-trigger.jpg', label: "Trigger Mechanism", description: "Main structure design" },
    ]
  },
  { 
    id: 4, 
    label: "Edge AI Videotron Defect Detector",
    timeline: "2024",
    problem: "The inefficient, manual, and visually straining process of inspecting large-scale LED videotrons for dead pixels or malfunctioning panels, which delays crucial maintenance.",
    skills: "Computer Vision, Edge Computing, Machine Learning Model Training (Roboflow), System Integration (NVIDIA Jetson Nano), Automated Alerting (Telegram API).",
    overview: "Deployed an automated edge AI inspection system. Trained an object detection model to identify dead LED panels using a standard webcam processed through a Jetson Nano. Integrated the detection pipeline with the Telegram API to immediately dispatch automated maintenance reports when defects are identified.",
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
    timeline: "Various",
    problem: "Validation of continuous learning and technical proficiency across multiple professional domains.",
    skills: "Cloud Architecture, Programming Languages, Web Development.",
    overview: "A curated collection of professional certifications and achievements validating my continuous learning and technical proficiency across multiple domains, including Cloud Architecture (AWS), programming languages (Python), and modern web development practices.",
    images: [
      { id: 'c1', src: '/certificate-internship.jpg', label: "Internship Certificate", description: "Internship Completion" },
      { id: 'c2', src: '/certificate-aws-fundamentals.jpg', label: "AWS Fundamentals", description: "Cloud Concepts & Foundations" },
      { id: 'c3', src: '/certificate-aws-beginner.jpg', label: "AWS Beginner", description: "Intro to AWS Services" },
      { id: 'c4', src: '/certificate-python.png', label: "Python Programming", description: "Mastering Python Basics" },
      { id: 'c5', src: '/certificate-intro-programming.png', label: "Intro to Programming", description: "Programming Foundations" },
      { id: 'c6', src: '/certificate-web-responsive-design.jpg', label: "Responsive Web Design", description: "Building Responsive Layouts" },
    ]
  }
];

const BoxlessGallery = ({ item }: { item: any }) => {
  const [activeThumb, setActiveThumb] = useState(0);

  const handleNext = () => {
    setActiveThumb((prev) => (prev + 1) % item.images.length);
  };

  const handlePrev = () => {
    setActiveThumb((prev) => (prev - 1 + item.images.length) % item.images.length);
  };

  return (
    <div className="boxless-gallery">
      <div className="boxless-main-img" style={{ position: 'relative' }}>
        <Image 
          src={item.images[activeThumb].src} 
          alt={item.images[activeThumb].label} 
          fill 
          style={{ objectFit: 'contain' }} 
        />
        {item.images.length > 1 && (
          <div className="slideshow-controls mobile-only">
            <button onClick={handlePrev} className="slideshow-btn prev-btn">‹</button>
            <button onClick={handleNext} className="slideshow-btn next-btn">›</button>
            <div className="slideshow-dots">
              {item.images.map((_: any, idx: number) => (
                <span key={idx} className={`dot ${idx === activeThumb ? 'active' : ''}`} />
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="boxless-thumbs desktop-only">
        {item.images.map((img: any, idx: number) => (
          <div 
            key={img.id}
            className={`boxless-thumb-icon ${idx === activeThumb ? 'active' : ''}`}
            onClick={() => setActiveThumb(idx)}
            title={img.label}
          >
            <Image src={img.src} alt={img.label} fill style={{ objectFit: 'cover' }} />
          </div>
        ))}
      </div>
    </div>
  );
};

const ProjectAccordion = ({ item }: { item: any }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null); // Start closed on mobile to save space
  
  const blocks = [
    { title: "Problem Solved", content: item.problem },
    { title: "Skills & Tools", content: item.skills, isHighlight: true },
    { title: "Overview", content: item.overview }
  ];

  return (
    <div className="hs-accordion-wrapper">
      {blocks.map((block, i) => (
        <div key={i} className={`hs-accordion-item ${openIndex === i ? 'open' : ''}`}>
          <div 
            className="hs-accordion-header" 
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            style={{ cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: '0.5rem', marginBottom: '1rem' }}
          >
            <h4 className="hs-heading" style={{ margin: 0 }}>{block.title}</h4>
            <span className="hs-accordion-icon" style={{ transition: 'transform 0.3s ease', transform: openIndex === i ? 'rotate(90deg)' : 'rotate(0deg)' }}>
              {'>'}
            </span>
          </div>
          <div 
            className="hs-accordion-content" 
            style={{ 
              display: 'grid', 
              gridTemplateRows: openIndex === i ? '1fr' : '0fr', 
              transition: 'grid-template-rows 0.3s ease' 
            }}
          >
            <div style={{ overflow: 'hidden' }}>
              <p className={`hs-paragraph ${block.isHighlight ? 'hs-highlight' : ''}`} style={{ marginBottom: '1.5rem', marginTop: 0 }}>
                {block.content}
              </p>
            </div>
          </div>
        </div>
      ))}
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
          snap: {
            snapTo: 1 / (totalPanels - 1),
            duration: { min: 0.2, max: 0.5 }, // Snappy but smooth
            delay: 0.02, // Extremely sensitive, snaps almost immediately
            ease: "power2.out"
          },
          // Reduce the scroll duration to make the "height" per project feel smaller/faster
          end: () => `+=${trackRef.current ? trackRef.current.scrollWidth * 0.6 : 0}`,
          invalidateOnRefresh: true
        }
      });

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

          const colors = ['#2563eb', '#eab308', '#16a34a', '#dc2626'];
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
                  <SplitTextWrapper text="Hi, I'm Steven Mulya Tjendratama." /><br/>
                  <SplitTextWrapper text="Welcome to my digital portfolio." />
                </h2>
                <p className="hs-intro-paragraph type-intro" style={{ maxWidth: '700px', opacity: 0.8 }}>
                  A full-stack developer bridging robust software architecture with immersive digital experiences. Let's explore my journey, starting with my foundational projects.
                </p>
                <div className="hs-scroll-indicator" style={{ marginTop: '3rem' }}>
                  <span>Scroll to explore</span>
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
                    <span className="hs-year type-label" style={{ display: 'block', marginBottom: '0.5rem', opacity: 0.6 }}>{item.timeline}</span>
                    <h2 className="hs-title type-heading-lg">{item.label}</h2>
                  </div>

                  <div className="hs-text-body">
                    {item.label === 'Certifications' ? (
                      <CertificateList item={item} />
                    ) : (
                      <ProjectAccordion item={item} />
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

        {/* Timeline Navigation: o---o---o---o */}
        <div className="hs-timeline-nav">
          {Array.from({ length: totalPanels }).map((_, i) => (
            <React.Fragment key={i}>
              <div className={`hs-timeline-dot hs-dot-${i}`}></div>
              {i < totalPanels - 1 && <div className="hs-timeline-line"></div>}
            </React.Fragment>
          ))}
        </div>

      </div>

    </section>
  );
}
