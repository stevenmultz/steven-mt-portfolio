"use client"; // Error boundaries must be Client Components

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="container section" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center' }}>
      <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Something went wrong!</h2>
      <p style={{ color: 'var(--color-text-light)', marginBottom: '2rem' }}>We encountered an unexpected error while rendering this page.</p>
      <div style={{ display: 'flex', gap: '1rem' }}>
        <button
          className="btn-primary"
          onClick={() => reset()}
        >
          Try again
        </button>
        <Link href="/" className="btn-primary" style={{ backgroundColor: 'transparent', color: 'var(--color-text)', border: '1px solid var(--color-border)' }}>
          Return Home
        </Link>
      </div>
    </div>
  );
}
