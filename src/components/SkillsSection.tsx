"use client";

import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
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

const SKILL_DETAILS = [
  { category: 'Frontend', items: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'GSAP'] },
  { category: 'Backend', items: ['Node.js', 'Laravel', 'PHP', 'REST APIs'] },
  { category: 'UI/UX Design', items: ['Figma', 'Wireframing', 'Prototyping'] },
  { category: 'Embedded', items: ['C / C++', 'Microcontrollers', 'IoT'] },
  { category: 'Database', items: ['PostgreSQL', 'MySQL', 'Supabase'] },
  { category: 'DevOps', items: ['Git', 'CI/CD', 'Vercel', 'Linux'] },
];

export default function SkillsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isMounted, setIsMounted] = useState(false);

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
          rotationY: x * 0.05,
          rotationX: -y * 0.05,
          x: x * 0.05,
          y: y * 0.05,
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
          <span className="minimal-list-title skills-header-anim">Technical Expertise</span>
          <h2 className="skills-headline skills-header-anim">Comprehensive skill set spanning modern web stacks and embedded systems.</h2>
        </div>

        <div className="skills-grid">
          
          {/* Left: Radar Chart */}
          <div className="skills-chart-col">
            <div className="chart-wrapper">
              {isMounted && (
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="70%" data={SKILL_DATA}>
                    <PolarGrid stroke="rgba(255,255,255,0.1)" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12, fontFamily: 'Inter, sans-serif' }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                    <Tooltip 
                      cursor={false}
                      contentStyle={{ 
                        backgroundColor: 'rgba(10, 10, 10, 0.8)', 
                        backdropFilter: 'blur(10px)',
                        borderColor: 'rgba(255,255,255,0.1)', 
                        color: '#fff', 
                        borderRadius: '12px',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                        padding: '12px 20px'
                      }}
                      itemStyle={{ color: '#fff', fontWeight: 600 }}
                      labelStyle={{ color: 'rgba(255,255,255,0.5)', marginBottom: '4px' }}
                    />
                    <Radar 
                      name="Proficiency" 
                      dataKey="A" 
                      stroke="#ffffff" 
                      strokeWidth={2}
                      fill="#ffffff" 
                      fillOpacity={0.2} 
                      activeDot={{ r: 6, fill: '#fff', stroke: '#000', strokeWidth: 2 }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          {/* Right: Detailed Breakdown */}
          <div className="skills-lists-col skills-lists">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '2.5rem' }}>
              {SKILL_DETAILS.map((group, idx) => (
                <div key={idx} className="skill-group">
                  <h3 className="skill-group-title" style={{ color: 'white', fontWeight: 500, fontSize: '0.85rem', marginBottom: '0.8rem', letterSpacing: '0.05em' }}>
                    {group.category}
                  </h3>
                  <div className="skill-tags" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {group.items.map((item, itemIdx) => (
                      <span key={itemIdx} className="skill-tag" style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem', borderRadius: '6px' }}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
