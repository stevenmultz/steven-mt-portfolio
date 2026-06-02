"use client";
import ArchiveList from './ArchiveList';
import AnimatedText from './AnimatedText';
import './ArchiveSection.css';

export default function ArchiveSection() {
  return (
    <section id="archive" className="page-section bg-red">
      <div className="archive-section container">
        <div className="fluid-header archive-header">
          <AnimatedText text="The Archive" as="h2" splitType="words" />
          <AnimatedText text="Recent Activities" as="span" splitType="words" className="archive-subtitle text-white-light" />
        </div>
        <div className="archive-wrapper">
          <ArchiveList />
        </div>
      </div>
    </section>
  );
}
