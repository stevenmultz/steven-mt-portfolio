"use client";

import { useState } from 'react';
import './ArchiveList.css';

const archiveData = [
  { id: '1', date: 'Oct 2023', title: 'Speaker at Spatial Web Conference', color: 'var(--color-blue)', details: 'Presented a keynote on blending rigorous engineering with immersive 3D aesthetics using WebGL and GSAP for modern web experiences.' },
  { id: '2', date: 'Sep 2023', title: 'Launched Enterprise Framework v2.0', color: 'var(--color-yellow)', details: 'Released the second iteration of our internal Next.js enterprise framework, reducing build times by 40% and improving core web vitals across all client projects.' },
  { id: '3', date: 'Aug 2023', title: 'Awwwards Honorable Mention for Studio Redesign', color: 'var(--color-green)', details: 'Received an honorable mention from Awwwards for the previous iteration of the Mulatama Studio portfolio, praised for its technical execution and micro-interactions.' },
  { id: '4', date: 'Jul 2023', title: 'Featured in Web Design Weekly', color: 'var(--color-red)', details: 'Our case study on scalable e-commerce architectures was featured in the top 10 articles of the month.' }
];

export default function ArchiveList() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="archive-list-interactive">
      {archiveData.map((item) => (
        <div 
          key={item.id} 
          className={`archive-item-interactive ${expandedId === item.id ? 'expanded' : ''}`}
          onClick={() => toggleExpand(item.id)}
          style={{ '--hover-bg': item.color } as React.CSSProperties}
        >
          <div className="archive-header">
            <span className="archive-date-col">{item.date}</span>
            <span className="archive-title-col">{item.title}</span>
            <span className="archive-icon-col">{expandedId === item.id ? '-' : '+'}</span>
          </div>
          
          <div className="archive-details">
            <div className="archive-details-content">
              <p>{item.details}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
