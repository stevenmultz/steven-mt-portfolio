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
    <div className="container flex flex-col items-center justify-center min-h-[100dvh] text-center relative z-20">
      <h1 className="text-heading-2 uppercase tracking-[0.1em] mb-4">Something went wrong!</h1>
      <p className="text-[var(--color-text-light)] mb-12 max-w-md mx-auto">We encountered an unexpected error while rendering this page.</p>
      <div className="flex flex-col sm:flex-row gap-8 items-center justify-center">
        <button
          className="btn-link-hover text-body-main uppercase tracking-widest"
          onClick={reset}
        >
          Try again
        </button>
        <span className="text-[var(--color-text-light)] opacity-30 italic hidden sm:block">or</span>
        <Link href="/" className="btn-link-hover text-body-main uppercase tracking-widest">
          Return Home
        </Link>
      </div>
    </div>
  );
}
