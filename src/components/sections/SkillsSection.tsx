"use client";

import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import './SkillsSection.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}



const CHAT_TEMPLATES = [
  { label: 'Job Interview', text: 'Hi Steven, I am interested in your profile and would like to invite you for an interview.' },
  { label: 'Website Project', text: 'Hi Steven, I need help creating a website for my business/project.' },
  { label: 'Request Feature', text: 'Hi Steven, I have an idea for a free feature: [Describe your feature here]. Would love to see you build it!' },
  { label: 'Collaboration', text: 'Hello Steven, I have an idea and would love to collaborate with you.' },
  { label: 'Give Feedback', text: 'Hi Steven, I saw your work and wanted to give you some feedback.' },
];

export default function SkillsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [message, setMessage] = useState('');
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const contactImageRef = useRef<HTMLDivElement>(null);
  const ghost1Ref = useRef<HTMLDivElement>(null);
  const ghost2Ref = useRef<HTMLDivElement>(null);
  const ghost3Ref = useRef<HTMLDivElement>(null);
  
  useGSAP(() => {
    setIsMounted(true);
  }, []);

  useGSAP(() => {
    if (!sectionRef.current) return;

    // Animate header
    gsap.fromTo('.skills-header-anim',
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        }
      }
    );

    // Contact Image Ghost Echo Animation
    if (imageContainerRef.current && contactImageRef.current && ghost1Ref.current && ghost2Ref.current && ghost3Ref.current) {
      const ghostTl = gsap.timeline({
        scrollTrigger: {
          trigger: imageContainerRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        }
      });

      // Ghosts start earlier so they are larger than the main image as it grows
      ghostTl.fromTo(ghost3Ref.current, { scale: 0, opacity: 0.3 }, { scale: 1, opacity: 0, duration: 1.2, ease: 'power3.out' }, 0);
      ghostTl.fromTo(ghost2Ref.current, { scale: 0, opacity: 0.6 }, { scale: 1, opacity: 0, duration: 1.2, ease: 'power3.out' }, 0.1);
      ghostTl.fromTo(ghost1Ref.current, { scale: 0, opacity: 1.0 }, { scale: 1, opacity: 0, duration: 1.2, ease: 'power3.out' }, 0.2);
      
      // Main image starts last
      ghostTl.fromTo(contactImageRef.current, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.2, ease: 'power3.out' }, 0.3);
    }
  }, { scope: sectionRef });

  return (
    <section className="skills-section bg-black" ref={sectionRef} id="contact">
      <div className="container">
        
        <div className="skills-grid">
          


          {/* Center: Detailed Breakdown & Contact Form */}
          <div className="skills-lists-col skills-lists" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)', justifyContent: 'center', margin: '0 auto', maxWidth: '1000px', width: '100%', padding: '0 var(--spacing-4)' }}>
            
            {/* Reverse Marquee */}
            <div className="skills-marquee-container">
              <div className="skills-marquee-content">
                <span className="skills-marquee-text">Open to full-time, contract, or freelance work — remote or onsite abroad with visa sponsorship.</span>
                <span className="skills-marquee-text" style={{ opacity: 0.5 }}>•</span>
                <span className="skills-marquee-text">Open to full-time, contract, or freelance work — remote or onsite abroad with visa sponsorship.</span>
                <span className="skills-marquee-text" style={{ opacity: 0.5 }}>•</span>
                <span className="skills-marquee-text">Open to full-time, contract, or freelance work — remote or onsite abroad with visa sponsorship.</span>
                <span className="skills-marquee-text" style={{ opacity: 0.5 }}>•</span>
                <span className="skills-marquee-text">Open to full-time, contract, or freelance work — remote or onsite abroad with visa sponsorship.</span>
                <span className="skills-marquee-text" style={{ opacity: 0.5 }}>•</span>
              </div>
            </div>

            {/* Minimalist Contact Area (2 Columns) */}
            <div className="contact-minimal-container">
              
              {/* Left Column: Full Height Image with Ghost Echo */}
              <div ref={imageContainerRef} style={{ 
                position: 'relative', 
                width: '100%', 
                height: '100%',
                minHeight: '400px', // Ensures it doesn't collapse on small screens before wrapping
                borderRadius: 'var(--radius-sm)',
              }}>
                
                {/* Ghost 3 */}
                <div ref={ghost3Ref} style={{
                  position: 'absolute',
                  inset: 0,
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-sm)',
                  overflow: 'hidden',
                  zIndex: 0,
                  opacity: 0
                }}>
                  <Image src="/profile-me.jpg" alt="" fill style={{ objectFit: 'cover', filter: 'grayscale(100%) contrast(1.1) blur(9px)' }} sizes="(max-width: 768px) 100vw, 33vw" />
                </div>

                {/* Ghost 2 */}
                <div ref={ghost2Ref} style={{
                  position: 'absolute',
                  inset: 0,
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-sm)',
                  overflow: 'hidden',
                  zIndex: 1,
                  opacity: 0
                }}>
                  <Image src="/profile-me.jpg" alt="" fill style={{ objectFit: 'cover', filter: 'grayscale(100%) contrast(1.1) blur(6px)' }} sizes="(max-width: 768px) 100vw, 33vw" />
                </div>

                {/* Ghost 1 */}
                <div ref={ghost1Ref} style={{
                  position: 'absolute',
                  inset: 0,
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-sm)',
                  overflow: 'hidden',
                  zIndex: 2,
                  opacity: 0
                }}>
                  <Image src="/profile-me.jpg" alt="" fill style={{ objectFit: 'cover', filter: 'grayscale(100%) contrast(1.1) blur(3px)' }} sizes="(max-width: 768px) 100vw, 33vw" />
                </div>

                {/* Main Image */}
                <div ref={contactImageRef} style={{
                  position: 'absolute',
                  inset: 0,
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-sm)',
                  overflow: 'hidden',
                  zIndex: 3,
                  opacity: 0,
                  willChange: 'transform, opacity'
                }}>
                  <Image 
                    src="/profile-me.jpg" 
                    alt="Steven Mulya" 
                    fill 
                    style={{ objectFit: 'cover', filter: 'grayscale(100%) contrast(1.1)' }} 
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
              </div>

              {/* Right Column: Form */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--spacing-5)'
              }}>
                
                <div style={{ textAlign: 'left' }}>
                  <h3 className="type-heading-sm" style={{ color: 'var(--color-text)', marginBottom: 'var(--spacing-2)', fontSize: 'var(--font-size-h3-desktop)', fontWeight: 400, letterSpacing: '0.02em', fontFamily: 'var(--font-heading)', margin: 0 }}>Let's Connect</h3>
                  <p style={{ color: 'var(--color-text-light)', fontFamily: 'var(--font-body)', fontSize: 'var(--font-size-body-desktop)', marginTop: 'var(--spacing-2)' }}>Choose a topic below, or write your own message to start the conversation.</p>
                </div>

                {/* Chat Templates (Minimal Tags) */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-2)' }}>
                  {CHAT_TEMPLATES.map((tpl, idx) => {
                    const isActive = message === tpl.text;
                    return (
                      <button 
                        key={idx} 
                        onClick={() => setMessage(tpl.text)}
                        style={{ 
                          padding: 'var(--spacing-2) var(--spacing-4)', 
                          fontSize: 'var(--font-size-small-desktop)',
                          fontFamily: 'var(--font-body)',
                          borderRadius: 'var(--radius-sm)', 
                          backgroundColor: 'transparent',
                          border: `1px solid ${isActive ? 'var(--color-text)' : 'var(--color-border)'}`, 
                          color: isActive ? 'var(--color-text)' : 'var(--color-text-light)',
                          transition: 'all 0.2s ease',
                          cursor: 'pointer'
                        }}
                        onMouseOver={(e) => {
                          if (!isActive) {
                            e.currentTarget.style.borderColor = 'var(--color-text)';
                            e.currentTarget.style.color = 'var(--color-text)';
                          }
                        }}
                        onMouseOut={(e) => {
                          if (!isActive) {
                            e.currentTarget.style.borderColor = 'var(--color-border)';
                            e.currentTarget.style.color = 'var(--color-text-light)';
                          }
                        }}
                      >
                        {tpl.label}
                      </button>
                    );
                  })}
                </div>

                {/* Message Textarea */}
                <div style={{ position: 'relative' }}>
                  <textarea 
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Hello Steven, let's talk about..."
                    rows={7}
                    style={{
                      width: '100%',
                      backgroundColor: 'var(--color-background-secondary)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 'var(--radius-sm)',
                      padding: 'var(--spacing-4)',
                      color: 'var(--color-text)',
                      fontFamily: 'var(--font-body)',
                      fontSize: 'var(--font-size-body-desktop)',
                      resize: 'none',
                      outline: 'none',
                      transition: 'border-color 0.2s ease',
                      lineHeight: '1.6'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = 'var(--color-text)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'var(--color-border)';
                    }}
                  ></textarea>
                </div>
                
                {/* Send Actions (Minimalist) */}
                <div style={{ 
                  display: 'flex',
                  gap: 'var(--spacing-4)',
                  flexWrap: 'wrap'
                }}>
                  <button 
                    onClick={() => {
                      if(!message.trim()) return alert('Please enter a message first!');
                      window.open(`https://wa.me/6287773298907?text=${encodeURIComponent(message)}`, '_blank');
                    }}
                    style={{ 
                      flex: '1 1 auto',
                      padding: 'var(--spacing-3) var(--spacing-5)', 
                      borderRadius: 'var(--radius-sm)', 
                      cursor: 'pointer', 
                      fontFamily: 'var(--font-heading)', 
                      fontSize: 'var(--font-size-body-desktop)', 
                      fontWeight: 500, 
                      backgroundColor: 'var(--color-text)', 
                      color: 'var(--color-bg)',
                      border: '1px solid var(--color-text)',
                      transition: 'all 0.2s ease',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 'var(--spacing-2)'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.color = 'var(--color-text)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--color-text)';
                      e.currentTarget.style.color = 'var(--color-bg)';
                    }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.82 9.82 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.81 11.81 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.88 11.88 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 0 0-3.48-8.413Z"/>
                    </svg>
                    WhatsApp
                  </button>

                  <button 
                    onClick={() => {
                      if(!message.trim()) return alert('Please enter a message first!');
                      window.open(`mailto:stevenmulya@gmail.com?subject=Inquiry from Portfolio&body=${encodeURIComponent(message)}`, '_blank');
                    }}
                    style={{ 
                      flex: '1 1 auto',
                      padding: 'var(--spacing-3) var(--spacing-5)', 
                      borderRadius: 'var(--radius-sm)', 
                      border: '1px solid var(--color-border)', 
                      cursor: 'pointer', 
                      fontFamily: 'var(--font-heading)', 
                      fontSize: 'var(--font-size-body-desktop)', 
                      fontWeight: 500, 
                      backgroundColor: 'transparent', 
                      color: 'var(--color-text)',
                      transition: 'all 0.2s ease',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 'var(--spacing-2)'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.borderColor = 'var(--color-text)';
                      e.currentTarget.style.backgroundColor = 'var(--color-background-secondary)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.borderColor = 'var(--color-border)';
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="4" width="20" height="16" rx="2" ry="2"></rect>
                      <path d="M2 4l10 9 10-9"></path>
                    </svg>
                    Email
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
