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
    <div className="container section flex flex-col items-center justify-center min-h-[60dvh] text-center">
      <h2 className="text-heading-1 font-semibold uppercase mb-4">Something went wrong!</h2>
      <p className="text-[var(--color-text-light)] mb-8">We encountered an unexpected error while rendering this page.</p>
      <div className="flex gap-4">
        <button
          className="btn-primary"
          onClick={() => reset()}
        >
          Try again
        </button>
        <Link href="/" className="btn-primary bg-transparent text-[var(--color-text)] border border-[var(--color-border)]">
          Return Home
        </Link>
      </div>
    </div>
  );
}
