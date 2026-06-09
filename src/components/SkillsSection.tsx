"use client";

import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import AnimatedText from './AnimatedText';
import './SkillsSection.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const SKILL_DATA = [
  { subject: 'Frontend', A: 95, fullMark: 100 },
  { subject: 'Backend', A: 85, fullMark: 100 },
  { subject: 'UI/UX Design', A: 80, fullMark: 100 },
  { subject: 'Embedded', A: 85, fullMark: 100 },
  { subject: 'Database', A: 85, fullMark: 100 },
  { subject: 'DevOps', A: 75, fullMark: 100 },
];

const SKILL_CATEGORIES = [
  "Frontend Development",
  "Backend Development",
  "UI/UX Design",
  "CMS & E-Commerce",
  "Embedded Systems & IoT",
  "Artificial Intelligence",
  "Network & Cyber Security",
  "Database Architecture",
  "DevOps & CI/CD",
];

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
  
  // Keep the data in state so we can animate it
  const [skillData, setSkillData] = useState([
    { subject: 'Frontend', A: 80, fullMark: 100 },
    { subject: 'Backend', A: 80, fullMark: 100 },
    { subject: 'UI/UX', A: 80, fullMark: 100 },
    { subject: 'CMS', A: 80, fullMark: 100 },
    { subject: 'IoT', A: 80, fullMark: 100 },
    { subject: 'AI', A: 80, fullMark: 100 },
    { subject: 'Security', A: 80, fullMark: 100 },
    { subject: 'Database', A: 80, fullMark: 100 },
    { subject: 'DevOps', A: 80, fullMark: 100 },
  ]);

  useEffect(() => {
    setIsMounted(true);
    
    // Smooth, organic sine wave animation
    let t = 0;
    const interval = setInterval(() => {
      t += 0.5;
      setSkillData(prev => prev.map((item, i) => ({
        ...item,
        // Fluid organic movement using sine/cosine waves
        A: 65 + Math.sin(t + i) * 20 + Math.cos(t * 0.7 + i) * 15
      })));
    }, 1500);
    
    return () => clearInterval(interval);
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

    // Breathing effect for the chart
    gsap.to('.chart-wrapper', {
      scale: 1.03,
      duration: 3,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut'
    });

    // 3D Parallax Hover Effect
    const wrapper = sectionRef.current.querySelector('.skills-chart-col') as HTMLElement;
    const chart = sectionRef.current.querySelector('.chart-wrapper') as HTMLElement;
    
    if (wrapper && chart) {
      wrapper.addEventListener('mousemove', (e) => {
        const rect = wrapper.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(chart, {
          rotationY: x * 0.1,
          rotationX: -y * 0.1,
          x: x * 0.1,
          y: y * 0.1,
          ease: 'power2.out',
          duration: 0.5
        });
      });

      wrapper.addEventListener('mouseleave', () => {
        gsap.to(chart, {
          rotationY: 0,
          rotationX: 0,
          x: 0,
          y: 0,
          ease: 'power3.out',
          duration: 1
        });
      });
    }

  }, { scope: sectionRef });

  return (
    <section className="skills-section bg-black" ref={sectionRef}>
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
          
          {/* Left: Radar Chart */}
          <div className="skills-chart-col">
            <div className="chart-wrapper">
              {isMounted && (
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="70%" data={skillData}>
                    <PolarGrid stroke="rgba(255,255,255,0.1)" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12, fontFamily: 'Inter, sans-serif' }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                    <Radar 
                      name="Proficiency" 
                      dataKey="A" 
                      stroke="#ffffff" 
                      strokeWidth={2}
                      fill="#ffffff" 
                      fillOpacity={0.2} 
                      activeDot={false}
                      animationDuration={1500}
                      animationEasing="linear"
                    />
                  </RadarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          {/* Right: Detailed Breakdown & Contact Form */}
          <div className="skills-lists-col skills-lists" style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', justifyContent: 'center' }}>
            
            {/* Chat Templates (Replaced Skill Tags) */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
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
              backdropFilter: 'blur(10px)'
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
              
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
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
