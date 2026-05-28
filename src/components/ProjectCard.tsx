import Link from 'next/link';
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
          <img src={image} alt={title} className="real-image" />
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
