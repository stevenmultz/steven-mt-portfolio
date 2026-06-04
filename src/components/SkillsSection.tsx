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

const LANGUAGES = [
  "TypeScript / JS", "Python", "Java", "PHP", "C / C++", "SQL"
];

const TECHNOLOGIES = [
  "Next.js / React", "Laravel", "Node.js", "Supabase", "WordPress", "Git & CI/CD"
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
                      contentStyle={{ backgroundColor: '#111', borderColor: 'rgba(255,255,255,0.1)', color: '#fff', borderRadius: '8px' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Radar 
                      name="Proficiency" 
                      dataKey="A" 
                      stroke="#ffffff" 
                      strokeWidth={2}
                      fill="#ffffff" 
                      fillOpacity={0.15} 
                    />
                  </RadarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          {/* Right: Languages & Technologies */}
          <div className="skills-lists-col skills-lists">
            
            <div className="skill-group">
              <h3 className="skill-group-title">Languages</h3>
              <div className="skill-tags">
                {LANGUAGES.map((lang, idx) => (
                  <span key={idx} className="skill-tag">{lang}</span>
                ))}
              </div>
            </div>

            <div className="skill-group">
              <h3 className="skill-group-title">Frameworks & Tools</h3>
              <div className="skill-tags">
                {TECHNOLOGIES.map((tech, idx) => (
                  <span key={idx} className="skill-tag">{tech}</span>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
