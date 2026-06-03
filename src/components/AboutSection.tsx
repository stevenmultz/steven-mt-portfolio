"use client";

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './AboutSection.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const ROLES_DATA = [
  {
    id: 1,
    company: "Freelance",
    role: "Freelance Full-Stack Developer",
    duration: "1 Year",
    timeline: "2024 - Present",
    description: "Collaborated with creative agencies and diverse businesses to bring UI/UX designs to life. Demonstrated high technical adaptability by engineering bespoke web solutions tailored to client specifications across multiple ecosystems, including JavaScript, PHP, Shopify, and WordPress. Handled the entire project lifecycle independently, ensuring seamless execution from initial development to final deployment."
  },
  {
    id: 2,
    company: "NTT DATA",
    role: "Software Engineering Intern (Python)",
    duration: "6 Months",
    timeline: "2024",
    description: "Developed an automated Python solution to parse complex network device logs and generate streamlined PDF reports. This initiative optimized internal operations, turning a 3-day manual reporting task into an automated process completed in minutes"
  },
  {
    id: 3,
    company: "NTT DATA",
    role: "Network Engineer Intern",
    duration: "6 Months",
    timeline: "2023 - 2024",
    description: "Responsible for the staging, testing, and quality assurance of incoming and outgoing enterprise network devices, including servers, switches, and routers. Conducted on-site visits to client data centers for hardware deployment, system updates, and active troubleshooting"
  },
  {
    id: 4,
    company: "Panca Budi",
    role: "Backend Engineer (Java)",
    duration: "1 Year",
    timeline: "2022 - 2023",
    description: "Focused on the end-to-end development of robust backend systems. Responsibilities include building Java microservices, ensuring code reliability through rigorous unit testing, managing version control via Git, and streamlining deployments with CI/CD pipeline automation"
  }
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Section Header Entrance
    gsap.fromTo('.roles-header-anim', 
      { opacity: 0, y: 50 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 1.2, 
        stagger: 0.1, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // List Items Entrance
    gsap.fromTo('.role-item-anim',
      { opacity: 0, x: -30 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.roles-list',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, { scope: sectionRef });

  return (
    <section id="about" className="page-section bg-black roles-section" ref={sectionRef}>
      <div className="container roles-container">
        
        <div className="roles-header">
          <span className="minimal-list-title roles-header-anim">Roles & Expertise</span>
          <h2 className="roles-headline roles-header-anim">
            Professional <br /> <span className="text-highlight">Experience</span>
          </h2>
        </div>

        <div className="roles-list">
          {ROLES_DATA.map((item, index) => (
            <div key={item.id} className="role-list-item role-item-anim">
              <div className="role-item-content">
                <div className="role-item-header">
                  <div className="role-item-left">
                    <span className="role-index">0{index + 1}</span>
                    <h3 className="role-title">{item.role}</h3>
                  </div>
                  
                  <div className="role-item-right">
                    <span className="role-company">{item.company}</span>
                    <span className="role-timeline">{item.timeline} <span className="meta-divider">/</span> {item.duration}</span>
                  </div>
                </div>
                
                <div className="role-item-description">
                  <p>{item.description}</p>
                </div>
              </div>
              <div className="role-item-bg-hover"></div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
