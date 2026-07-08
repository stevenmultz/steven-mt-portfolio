import Link from 'next/link';
import Image from 'next/image';
import './ProjectCard.css';

interface ProjectCardProps {
  id: string;
  title: string;
  category: string;
  image?: string;
  url?: string;
}

export default function ProjectCard({ id, title, category, image, url }: ProjectCardProps) {
  return (
    <Link href={`/projects/${id}`} className="project-card">
      <div className="project-card-image">
        {image ? (
          <Image src={image} alt={title} fill sizes="(max-width: 768px) 100vw, 33vw" className="real-image" style={{ objectFit: 'cover' }} />
        ) : (
          <div className="image-placeholder"></div>
        )}
      </div>
      <div className="project-card-content">
        <h3>{title}</h3>
        <p className="category">{category}</p>
      </div>
    </Link>
  );
}
