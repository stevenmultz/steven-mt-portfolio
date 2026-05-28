"use client";

import Link from 'next/link';
import ProjectList from '@/components/ProjectList';
import ArchiveList from '@/components/ArchiveList';
import HeroWebGLBackground from '@/components/HeroWebGLBackground';
import AnimatedText from '@/components/AnimatedText';
import './home.css';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // 1. Hero Entrance Animations
    gsap.fromTo('.hero-bg-text', 
      { opacity: 0, scale: 0.8 },
      { opacity: 0.2, scale: 1, duration: 1.5, ease: 'power3.out' }
    );
    
    // Parallax background text on scroll
    gsap.to('.hero-bg-text', {
      yPercent: 30,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero-fluid',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });

    // Curtain open effect for hero text on scroll
    gsap.to('.hero-text-left', {
      xPercent: -150,
      opacity: 0,
      ease: 'power2.inOut',
      scrollTrigger: {
        trigger: '.hero-fluid',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });

    gsap.to('.hero-text-right', {
      xPercent: 150,
      opacity: 0,
      ease: 'power2.inOut',
      scrollTrigger: {
        trigger: '.hero-fluid',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });

    // Mobile text reveal down on scroll
    gsap.to('.mobile-hero-text', {
      yPercent: 150,
      opacity: 0,
      ease: 'power2.inOut',
      scrollTrigger: {
        trigger: '.hero-fluid',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });

  }, { scope: container });

  return (
    <div className="home-fluid-body" ref={container}>
      
      {/* Editorial Personal Portfolio Hero Section */}
      <div className="hero-fluid" style={{ position: 'relative' }}>
        <HeroWebGLBackground />
        
        {/* Floating immersive text in hero */}
        <div className="hero-floating-text hero-text-left desktop-hero-text">
          <AnimatedText 
            text="A PORTFOLIO BY" 
            splitType="chars"
            as="div"
            delay={3.5}
            duration={1.5}
            stagger={0.05}
          />
        </div>
        <div className="hero-floating-text hero-text-right desktop-hero-text">
          <AnimatedText 
            text="STEVEN MULYA"
            splitType="chars"
            as="div"
            delay={3.6}
            duration={1.2}
            stagger={0.03}
          />
        </div>
        
        {/* Mobile Specific Hero Text */}
        <div className="hero-floating-text mobile-hero-text">
          <div className="mobile-hero-subtitle">
            <AnimatedText 
              text="A PORTFOLIO BY" 
              splitType="chars"
              as="div"
              delay={3.5}
              duration={1.5}
              stagger={0.05}
            />
          </div>
          <div className="mobile-hero-title">
            <AnimatedText 
              text="STEVEN MULYA" 
              splitType="chars"
              as="div"
              delay={3.6}
              duration={1.2}
              stagger={0.03}
            />
          </div>
        </div>
      </div>

      {/* Intro Section - Redesigned to Huge Typography */}
      <section className="page-section">
        <div className="container intro-huge-layout">
          <AnimatedText 
            text="Computer Engineering Graduate 2025" 
            className="portfolio-label" 
            splitType="words"
            as="div"
            delay={0.1}
          />
          <h1 className="huge-name intro-curtain-text" style={{ marginTop: '2rem' }}>
            <AnimatedText 
              text="A PORTFOLIO BY" 
              className="curtain-line" 
              splitType="lines"
              as="div"
              delay={0.2}
            />
            <AnimatedText 
              text="STEVEN MULYA" 
              className="curtain-line" 
              splitType="lines"
              as="div"
              delay={0.3}
              style={{ color: 'var(--color-text-light)' }}
            />
          </h1>
          <div className="intro-description-wrapper">
            <div className="intro-description" style={{ maxWidth: '650px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2.5rem' }}>
                <AnimatedText 
                  text="Presently // Full-Time Java Backend Developer & Freelance Full-Stack Developer."
                  className="hero-punchy-copy"
                  splitType="lines"
                  delay={0.4}
                  style={{ fontWeight: 600, fontSize: '1.25rem' }}
                />
                <AnimatedText 
                  text="Open to new horizons. Whether it's a full-time position or a freelance project, I'm actively seeking opportunities as a Software Engineer, Full-Stack Developer, or AI Engineer. I bridge the gap between rigorous backend architecture and flawlessly designed interfaces."
                  className="hero-punchy-copy"
                  splitType="lines"
                  delay={0.5}
                  style={{ color: 'var(--color-text-light)', fontSize: '1.125rem', lineHeight: 1.6 }}
                />
              </div>
              <div style={{ overflow: 'hidden' }}>
                <div className="animate-item" style={{ display: 'inline-block' }}>
                  <Link href="/projects" className="btn-primary btn-elegant" style={{ display: 'inline-block' }}>Explore My Work</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="page-section" style={{ backgroundColor: 'var(--color-yellow)', color: 'black' }}>
        <div className="container">
          <div className="fluid-header" style={{ borderBottom: '1px solid rgba(0,0,0,0.1)', paddingBottom: '2rem', marginBottom: '4rem' }}>
            <AnimatedText text="Services & Capabilities" as="h2" splitType="words" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', margin: 0 }} />
          </div>
          
          <div className="services-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>
            <div>
              <AnimatedText text="01 //" as="div" style={{ color: 'var(--color-blue)', fontFamily: 'monospace', fontSize: '1.25rem', marginBottom: '1rem', fontWeight: 'bold' }} />
              <AnimatedText text="Frontend Engineering" as="h3" splitType="words" style={{ fontSize: '2rem', marginBottom: '1.5rem' }} />
              <AnimatedText text="Building blazing fast, robust, and flawlessly animated user interfaces using Next.js, React, and GSAP. Bringing designs to life with pixel-perfect precision." splitType="lines" as="p" style={{ color: 'rgba(0,0,0,0.7)', lineHeight: 1.6, fontSize: '1.125rem' }} />
            </div>
            <div>
              <AnimatedText text="02 //" as="div" style={{ color: 'var(--color-red)', fontFamily: 'monospace', fontSize: '1.25rem', marginBottom: '1rem', fontWeight: 'bold' }} />
              <AnimatedText text="Creative Development" as="h3" splitType="words" style={{ fontSize: '2rem', marginBottom: '1.5rem' }} />
              <AnimatedText text="Creating immersive WebGL experiences and custom interactive shaders using Three.js and React Three Fiber to push the boundaries of the modern web." splitType="lines" as="p" style={{ color: 'rgba(0,0,0,0.7)', lineHeight: 1.6, fontSize: '1.125rem' }} />
            </div>
            <div>
              <AnimatedText text="03 //" as="div" style={{ color: 'var(--color-green)', fontFamily: 'monospace', fontSize: '1.25rem', marginBottom: '1rem', fontWeight: 'bold' }} />
              <AnimatedText text="System Architecture" as="h3" splitType="words" style={{ fontSize: '2rem', marginBottom: '1.5rem' }} />
              <AnimatedText text="Designing scalable full-stack architectures that can handle massive traffic spikes seamlessly, ensuring your digital presence is unbreakable." splitType="lines" as="p" style={{ color: 'rgba(0,0,0,0.7)', lineHeight: 1.6, fontSize: '1.125rem' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section (Interactive List) */}
      <section className="page-section" style={{ backgroundColor: 'var(--color-green)', color: 'white' }}>
        <div className="projects-fluid-flow" style={{ position: 'relative' }}>
          <div className="container fluid-header" style={{ position: 'relative', zIndex: 2, borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: '1rem' }}>
            <AnimatedText text="Selected Works" as="h2" splitType="words" />
            <Link href="/projects" className="view-all-link" style={{ color: 'white' }}>View all &rarr;</Link>
          </div>
          
          <div className="container" style={{ '--color-border': 'rgba(255,255,255,0.2)' } as React.CSSProperties}>
            <ProjectList />
          </div>
        </div>
      </section>

      {/* Partners Marquee Section */}
      <section className="page-section">
        <div className="partners-section container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="marquee-container">
            <div className="marquee-track">
              {[1, 2].map((track) => (
                <div key={track} className="marquee-inner">
                  <div className="partner-box bg-blue"><img src="/logo1.png" alt="Client Logo 1" /></div>
                  <div className="partner-box bg-yellow"><img src="/logo2.png" alt="Client Logo 2" /></div>
                  <div className="partner-box bg-green"><img src="/logo3.png" alt="Client Logo 3" /></div>
                  <div className="partner-box bg-red"><img src="/logo4.png" alt="Client Logo 4" /></div>
                  <div className="partner-box bg-blue"><img src="/logo5.png" alt="Client Logo 5" /></div>
                  <div className="partner-box bg-yellow"><img src="/logo6.png" alt="Client Logo 6" /></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features (Philosophy & Values Bento Grid Section) */}
      <section id="features" className="page-section" style={{ backgroundColor: 'var(--color-red)', color: 'white' }}>
        <div className="container">
          
          {/* Editorial Philosophy Intro */}
          <div className="philosophy-editorial" style={{ borderTop: '1px solid rgba(255,255,255,0.2)' }}>
            <AnimatedText 
              text="The Values I\nBuild Upon" 
              splitType="lines"
              as="h2"
            />
            <AnimatedText 
              text="In every project I undertake, I strive to apply four core principles that bridge rigorous, highly-scalable engineering with flawlessly immersive aesthetics."
              splitType="lines"
              as="p"
              style={{ color: 'rgba(255,255,255,0.8)' }}
            />
          </div>

          {/* Bento Grid */}
          <div className="bento-grid">
            <div className="bento-card" style={{ color: 'black' }}>
              <div className="bento-icon bg-blue">[]</div>
              <div>
                <AnimatedText text="The System" splitType="words" as="h3" />
                <AnimatedText text="We build the invisible, unbreakable backend code that makes everything run flawlessly at any scale." splitType="lines" as="p" />
              </div>
            </div>

            <div className="bento-card" style={{ color: 'black' }}>
              <div className="bento-icon bg-yellow">&amp;</div>
              <div>
                <AnimatedText text="The Visuals" splitType="words" as="h3" />
                <AnimatedText text="We craft stunning, human-centered interfaces and interactions that look and feel absolutely incredible." splitType="lines" as="p" />
              </div>
            </div>

            <div className="bento-card" style={{ color: 'black' }}>
              <div className="bento-icon bg-green">+</div>
              <div>
                <AnimatedText text="The Growth" splitType="words" as="h3" />
                <AnimatedText text="We test rigorously to ensure your platform never breaks and scales effortlessly as your user base explodes." splitType="lines" as="p" />
              </div>
            </div>

            <div className="bento-card" style={{ color: 'black' }}>
              <div className="bento-icon bg-red">&gt;</div>
              <div>
                <AnimatedText text="The Launch" splitType="words" as="h3" />
                <AnimatedText text="We deploy your project to the world with blazing fast speed, optimizing performance and global security." splitType="lines" as="p" />
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* The Archive Section */}
      <section className="page-section">
        <div className="archive-section container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="fluid-header">
            <AnimatedText text="The Archive" as="h2" splitType="words" />
            <AnimatedText text="Recent Activities" as="span" splitType="words" className="archive-subtitle" />
          </div>
          <ArchiveList />
        </div>
      </section>

    </div>
  );
}
