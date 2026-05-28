"use client";

import { useState, useEffect } from 'react';
import ProjectCard from './ProjectCard';
import './Slideshow.css';

const slides = [
  { id: 'andrew-gohte', title: 'Andrew Gohte', category: 'Personal Portfolio / Web Design', image: '/project1.jpg' },
  { id: 'hutama-maju-sukses', title: 'Hutama Maju Sukses', category: 'Corporate Website', image: '/project2.jpg' },
  { id: 'daune-my', title: 'Daune.my', category: 'E-commerce Experience', image: '/project3.jpg' }
];

export default function Slideshow() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 6000); // 6 seconds per slide
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  return (
    <div className="slideshow-root">
      <div className="slideshow-track" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
        {slides.map((slide) => (
          <div key={slide.id} className="slide-item">
            <div className="slide-content-wrapper">
              <ProjectCard id={slide.id} title={slide.title} category={slide.category} image={slide.image} />
            </div>
          </div>
        ))}
      </div>
      
      <div className="slideshow-controls">
        <button className="slide-arrow prev" onClick={prevSlide}>&larr;</button>
        <div className="slideshow-dots">
          {slides.map((_, i) => (
            <button 
              key={i} 
              className={`dot ${i === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
        <button className="slide-arrow next" onClick={nextSlide}>&rarr;</button>
      </div>
    </div>
  );
}
