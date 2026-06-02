"use client";
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import AnimatedText from './AnimatedText';
import './FeaturesSection.css';

const freeFeatures = [
  {
    title: 'Split Bill Calculator',
    description: 'A lightning-fast web app to split restaurant bills, tax, and tips seamlessly among friends.',
    status: 'Available',
    link: '#'
  },
  {
    title: 'CSS Shadow Generator',
    description: 'A visual tool to generate and export complex layered CSS box-shadows for modern UI design.',
    status: 'Available',
    link: '#'
  },
  {
    title: 'API Mock Server',
    description: 'Quickly spin up a mock JSON endpoint for rapid frontend prototyping without backend dependencies.',
    status: 'In Progress',
    link: '#'
  }
];

export default function FeaturesSection() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo('.feature-card',
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power2.out',
        scrollTrigger: {
          trigger: '.features-grid',
          start: 'top 85%'
        }
      }
    );
  }, { scope: container });

  return (
    <section id="features" className="page-section" ref={container}>
      <div className="container">
        <div className="features-header">
          <AnimatedText text="Community Features" as="h2" splitType="words" className="features-title" />
          <div className="features-editorial">
            <p><strong>Projects vs. Features:</strong> While my <em>Projects</em> are built for paying clients under strict deadlines, these <em>Features</em> are small, 100% free tools I build during my free time for the community.</p>
            <p>You can request a feature anytime. I don't promise deadlines here—I build them simply when I want to, and when inspiration strikes.</p>
            <a href="#contact" className="request-feature-btn">Request a Free Feature &rarr;</a>
          </div>
        </div>
        
        <div className="features-grid">
          {freeFeatures.map((feature, index) => (
            <div className="feature-card" key={index}>
              <div className="feature-card-top">
                <span className={`feature-status ${feature.status === 'Available' ? 'status-green' : 'status-yellow'}`}>
                  {feature.status}
                </span>
                <h3 className="feature-name">{feature.title}</h3>
                <p className="feature-desc">{feature.description}</p>
              </div>
              <div className="feature-card-bottom">
                <a href={feature.link} className="feature-link">Open Feature ↗</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
