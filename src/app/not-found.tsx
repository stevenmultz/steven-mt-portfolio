import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container section" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '2rem' }}>
        <div className="logo-box logo-blue" style={{ width: '40px', height: '40px', fontSize: '20px' }}>4</div>
        <div className="logo-box logo-red" style={{ width: '40px', height: '40px', fontSize: '20px' }}>0</div>
        <div className="logo-box logo-yellow" style={{ width: '40px', height: '40px', fontSize: '20px' }}>4</div>
      </div>
      <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Page Not Found</h2>
      <p style={{ color: 'var(--color-text-light)', marginBottom: '2rem' }}>The page you are looking for doesn't exist or has been moved.</p>
      <Link href="/" className="btn-primary">
        Return Home
      </Link>
    </div>
  );
}
