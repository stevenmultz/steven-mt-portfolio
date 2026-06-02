"use client";
import AnimatedText from './AnimatedText';
import './ContactSection.css';

export default function ContactSection() {
  return (
    <section id="contact" className="page-section contact-section">
      <div className="container contact-container">
        <AnimatedText text="Let's build something incredible." as="h2" splitType="words" className="contact-headline" />
        <p className="contact-sub">Have an idea or a project in mind? Let's collaborate and make it a reality.</p>
        <button className="btn-elegant contact-btn" onClick={() => import('@/lib/events').then(m => m.openContactModal())}>
          Start a Conversation
        </button>
      </div>
    </section>
  );
}
