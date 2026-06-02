"use client";
import Link from 'next/link';
import ProjectList from './ProjectList';
import AnimatedText from './AnimatedText';
import './WorksSection.css';

export default function WorksSection() {
  return (
    <section id="projects" className="page-section bg-green">
      <div className="container works-header-container">
        <div className="fluid-header works-header">
          <AnimatedText text="Selected Works" as="h2" splitType="words" />
          <Link href="/projects" className="view-all-link text-white">View all &rarr;</Link>
        </div>
      </div>
      <div className="container">
        <ProjectList />
      </div>
    </section>
  );
}
