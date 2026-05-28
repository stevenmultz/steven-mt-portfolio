import Link from 'next/link';
import './Logo.css';

export default function Logo() {
  return (
    <Link href="/" className="logo-container" aria-label="Mulatama Studio">
      <div className="logo-box logo-blue">[]</div>
      <div className="logo-box logo-yellow">&amp;</div>
      <div className="logo-box logo-green">+</div>
      <div className="logo-box logo-red">&gt;</div>
      <span className="logo-text">Mulatama Studio</span>
    </Link>
  );
}
