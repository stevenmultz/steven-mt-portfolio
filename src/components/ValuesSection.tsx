"use client";
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import AnimatedText from './AnimatedText';
import './ValuesSection.css';

const valuesData = [
  {
    color: 'blue',
    symbol: '[]',
    title: 'Organize',
    description: 'Planning & System Architecture. Arrays and blocks represent a highly organized approach to structuring systems from the ground up.'
  },
  {
    color: 'yellow',
    symbol: '&',
    title: 'Creative',
    description: 'Fun, Design, UI/UX & Visuals. Blending logic with creativity to craft engaging and visually stunning digital experiences.'
  },
  {
    color: 'green',
    symbol: '+',
    title: 'Supporting',
    description: 'Automation testing & initiative. Building adjustable foundations designed to securely support and sustain future growth.'
  },
  {
    color: 'red',
    symbol: '>',
    title: 'Command',
    description: 'System execution. Issuing commands that are straight, to the point, and precisely on target to achieve the exact desired outcome.'
  }
];

export default function ValuesSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo('.value-card',
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power2.out',
        scrollTrigger: {
          trigger: '.values-grid',
          start: 'top 85%',
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section id="values" className="page-section" ref={containerRef}>
      <div className="container">
        <div className="philosophy-editorial">
          <AnimatedText 
            text="The Code Behind\nThe Colors" 
            splitType="lines"
            as="h2"
          />
          <AnimatedText 
            text="The four signature colors and their corresponding code symbols represent my core personality and engineering philosophy. They define how I approach every system."
            splitType="lines"
            as="p"
          />
        </div>
        
        <div className="values-grid">
          {valuesData.map((val, idx) => (
            <div className={`value-card card-${val.color}`} key={idx}>
              <div className="value-symbol-wrapper">
                <span className="value-symbol">{val.symbol}</span>
              </div>
              <h3 className="value-title">{val.title}</h3>
              <p className="value-description">{val.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
