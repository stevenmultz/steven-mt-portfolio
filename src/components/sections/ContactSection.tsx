"use client";

import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import './ContactSection.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}



export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [message, setMessage] = useState('');
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const contactImageRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;
  }, { scope: sectionRef });

  return (
    <section className="contact-section bg-black" ref={sectionRef} id="contact">
      <div className="container">
        
        {/* Center: Detailed Breakdown & Contact Form */}
        <div className="contact-lists flex flex-col justify-center mx-auto max-w-[1000px] w-full px-[var(--spacing-4)] gap-[var(--spacing-6)]">
          
          {/* Contact Header */}
          <div className="text-center w-full mb-[clamp(1.5rem,5vw,4rem)] flex flex-col items-center">
            <div className="mb-[clamp(0.5rem,2vw,1rem)]">
              <span className="type-label text-[var(--color-text-light)]">Contact</span>
            </div>
            <h2 className="type-title text-[var(--color-text)] mb-[var(--spacing-4)] m-0" style={{ textTransform: 'none' }}>Let&apos;s Walk the Next Mile Together</h2>
          </div>

          {/* Minimalist Contact Area (1 Column) */}
          <div className="contact-minimal-container">
            
            {/* Form */}
            <div className="flex flex-col gap-[var(--spacing-5)]">

              {/* Message Textarea */}
              <div className="relative">
                <textarea 
                  className="font-body"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hello Mulatama, let's talk about..."
                  rows={7}
                  style={{
                    width: '100%',
                    backgroundColor: 'var(--color-background-secondary)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-sm)',
                    padding: 'var(--spacing-4)',
                    color: 'var(--color-text)',
                    fontSize: 'var(--text-body-2)',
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
              <div className="flex gap-[var(--spacing-4)] flex-wrap">
                <button 
                  className="font-heading"
                  onClick={() => {
                    if(!message.trim()) return alert('Please enter a message first!');
                    window.open(`https://wa.me/6287773298907?text=${encodeURIComponent(message)}`, '_blank');
                  }}
                  style={{ 
                    flex: '1 1 auto',
                    padding: 'var(--spacing-3) var(--spacing-5)', 
                    borderRadius: 'var(--radius-sm)', 
                    cursor: 'pointer', 
                    fontSize: 'var(--text-body-2)', 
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
                  className="font-heading"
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
                    fontSize: 'var(--text-body-2)', 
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
    </section>
  );
}
