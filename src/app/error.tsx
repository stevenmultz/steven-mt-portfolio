"use client"; // Error boundaries must be Client Components

import { useEffect } from "react";
import BracketButton from "@/components/ui/BracketButton";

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
        <BracketButton label="Try again" onClick={reset} />
        <span className="text-[var(--color-text-light)] opacity-30 italic hidden sm:block">or</span>
        <BracketButton label="Return Home" href="/" />
      </div>
    </div>
  );
}
