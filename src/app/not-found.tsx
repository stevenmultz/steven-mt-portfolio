import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container section flex flex-col items-center justify-center min-h-[60dvh] text-center">
      <div className="flex items-center justify-center gap-4 mb-8">
        <div className="logo-box logo-blue w-10 h-10 flex items-center justify-center" style={{ fontSize: 'var(--text-heading-3)' }}>4</div>
        <div className="logo-box logo-red w-10 h-10 flex items-center justify-center" style={{ fontSize: 'var(--text-heading-3)' }}>0</div>
        <div className="logo-box logo-yellow w-10 h-10 flex items-center justify-center" style={{ fontSize: 'var(--text-heading-3)' }}>4</div>
      </div>
      <h2 className="type-title mb-4">Page Not Found</h2>
      <p className="text-[var(--color-text-light)] mb-8">The page you are looking for doesn&apos;t exist or has been moved.</p>
      <Link href="/" className="btn-primary">
        Return Home
      </Link>
    </div>
  );
}
