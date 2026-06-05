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

  return (
    <div className="boxless-gallery">
      <div className="boxless-main-img">
        <Image 
          src={item.images[activeThumb].src} 
          alt={item.images[activeThumb].label} 
          fill 
          style={{ objectFit: 'contain' }} 
        />
      </div>

      <div className="boxless-thumbs">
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

export default function EducationSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  // Number of panels = Intro + MEDIA_ITEMS.length + Outro
  const totalPanels = MEDIA_ITEMS.length + 2;

  useGSAP(() => {
    if (!containerRef.current || !trackRef.current) return;

    let mm = gsap.matchMedia();

    mm.add("(min-width: 992px)", () => {
      // We calculate how far the track needs to slide to the left.
      const getScrollAmount = () => {
        let trackWidth = trackRef.current ? trackRef.current.scrollWidth : 0;
        return -(trackWidth - window.innerWidth);
      };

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

        const elementsToAnimate = [];
        if (textSide) elementsToAnimate.push(textSide);
        if (imgSide) elementsToAnimate.push(imgSide);
        if (outroContent) elementsToAnimate.push(outroContent);

        if (elementsToAnimate.length > 0) {
          gsap.set(elementsToAnimate, { opacity: 0, y: 40, x: 0 });

          gsap.to(elementsToAnimate, {
            opacity: 1,
            y: 0,
            stagger: 0.05,
            ease: "none",
            scrollTrigger: {
              trigger: panel,
              containerAnimation: tween,
              start: "left 95%", 
              end: "left 15%",   
              scrub: true,
            }
          });
        }
      });
    });

    return () => mm.revert();
  }, { scope: sectionRef });

  return (
    <section className="education-section boxless-theme" ref={sectionRef}>
      
      <div className="hs-container" ref={containerRef}>
        <div className="hs-track" ref={trackRef}>
          
          {/* Panel 1: Intro */}
          <div className="hs-panel hs-intro-panel">
            <div className="hs-intro-content">
              <div className="hs-intro-text">
                <h2 className="hs-intro-title" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', marginBottom: '1.5rem', lineHeight: 1.2 }}>
                  Hi, I'm Steven Mulya Tjendratama.<br/>Welcome to my digital portfolio.
                </h2>
                <p className="hs-intro-paragraph" style={{ fontSize: '1.2rem', lineHeight: 1.8, maxWidth: '700px', opacity: 0.8 }}>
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
                    <span className="hs-year">{item.timeline}</span>
                    <h2 className="hs-title">{item.label}</h2>
                  </div>

                  <div className="hs-text-body">
                    <div className="hs-text-block">
                      <h4 className="hs-heading">Problem Solved</h4>
                      <p className="hs-paragraph">{item.problem}</p>
                    </div>

                    <div className="hs-text-block">
                      <h4 className="hs-heading">Skills & Tools</h4>
                      <p className="hs-paragraph hs-highlight">{item.skills}</p>
                    </div>

                    <div className="hs-text-block">
                      <h4 className="hs-heading">Overview</h4>
                      <p className="hs-paragraph">{item.overview}</p>
                    </div>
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
              <span className="hs-outro-year">Graduated in 2025</span>
              <h2 className="hs-outro-title">Bachelor of Engineering</h2>
              <h3 className="hs-outro-subtitle">Bina Nusantara University</h3>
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
