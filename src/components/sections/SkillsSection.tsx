"use client";

import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AnimatedText from '../ui/AnimatedText';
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
  
  useEffect(() => {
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

    // Animate tags
    gsap.fromTo('.skill-tag',
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.05,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.skills-lists',
          start: 'top 85%',
        }
      }
    );



  }, { scope: sectionRef });

  return (
    <section className="skills-section bg-black" ref={sectionRef} id="contact">
      <div className="container">
        
        <div className="skills-header">
          <span className="minimal-list-title skills-header-anim">Get In Touch</span>
          <h2 className="skills-headline" style={{ overflow: 'hidden' }}>
            <AnimatedText 
              text="I am always open to new opportunities, exciting projects, and great collaborations." 
              splitType="words" 
              colorfulAppearance={true} 
              duration={1} 
              stagger={0.03} 
              as="span"
            />
          </h2>
        </div>

        <div className="skills-grid">
          


          {/* Center: Detailed Breakdown & Contact Form */}
          <div className="skills-lists-col skills-lists" style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', justifyContent: 'center', margin: '0 auto', maxWidth: '800px', width: '100%' }}>
            
            {/* Chat Templates (Replaced Skill Tags) */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem', justifyContent: 'center' }}>
              {CHAT_TEMPLATES.map((tpl, idx) => (
                <button 
                  key={idx} 
                  onClick={() => setMessage(tpl.text)}
                  className="skill-tag" 
                  style={{ 
                  padding: '0.8rem 1.4rem', 
                  fontSize: '0.95rem',
                  fontFamily: 'var(--font-body)',
                  borderRadius: '100px', 
                  backgroundColor: 'rgba(255,255,255,0.05)', 
                  border: '1px solid rgba(255,255,255,0.1)', 
                  color: 'white',
                  backdropFilter: 'blur(10px)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.15)';
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.4)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
                >
                  {tpl.label}
                </button>
              ))}
            </div>

            {/* Quick Contact Form */}
            <div className="skill-tag" style={{ 
              backgroundColor: 'rgba(255,255,255,0.03)', 
              border: '1px solid rgba(255,255,255,0.1)', 
              padding: '1.5rem', 
              borderRadius: '16px',
              backdropFilter: 'blur(10px)',
              textAlign: 'center'
            }}>
              <h3 className="type-heading-sm" style={{ marginBottom: '1rem', color: 'white' }}>Let's work together.</h3>

              <textarea 
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your message here..."
                rows={4}
                style={{
                  width: '100%',
                  backgroundColor: 'rgba(0,0,0,0.4)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '12px',
                  padding: '1rem',
                  color: 'white',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.95rem',
                  resize: 'none',
                  outline: 'none',
                  marginBottom: '1rem',
                  transition: 'border-color 0.3s'
                }}
                onFocus={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.4)'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
              ></textarea>
              
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                <button 
                  onClick={() => {
                    if(!message.trim()) return alert('Please enter a message first!');
                    // Replace with actual WA number later
                    window.open(`https://wa.me/6287773298907?text=${encodeURIComponent(message)}`, '_blank');
                  }}
                  className="btn-elegant"
                  style={{ flex: '1 1 auto', padding: '0.8rem 1.5rem', borderRadius: '100px', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-heading)', fontSize: '0.9rem', fontWeight: 600, backgroundColor: 'white', color: 'black' }}
                >
                  Send via WA
                </button>
                <button 
                  onClick={() => {
                    if(!message.trim()) return alert('Please enter a message first!');
                    // Replace with actual Email later
                    window.open(`mailto:stevenmulya@gmail.com?subject=Inquiry from Portfolio&body=${encodeURIComponent(message)}`, '_blank');
                  }}
                  className="btn-elegant"
                  style={{ flex: '1 1 auto', padding: '0.8rem 1.5rem', borderRadius: '100px', border: '1px solid rgba(255,255,255,0.3)', cursor: 'pointer', fontFamily: 'var(--font-heading)', fontSize: '0.9rem', fontWeight: 600, backgroundColor: 'transparent', color: 'white' }}
                >
                  Send via Email
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
