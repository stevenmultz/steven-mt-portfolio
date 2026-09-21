import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container flex flex-col items-center justify-center min-h-[100dvh] text-center relative z-20">
      <h1 className="text-hero leading-none tracking-widest font-heading mb-4 opacity-80" style={{ textShadow: '0 10px 30px rgba(247,245,240,0.1)' }}>404</h1>
      <h2 className="text-heading-4 uppercase tracking-[0.15em] mb-4">Page Not Found</h2>
      <p className="text-[var(--color-text-light)] mb-12 max-w-md mx-auto">The page you are looking for doesn&apos;t exist or has been moved.</p>
      <Link href="/" className="btn-link-hover text-body-main uppercase tracking-widest">
        Return Home
      </Link>
    </div>
  );
}
