"use client";


import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="grid min-h-svh items-center">
      <section className="p-8 sm:p-10">
        <span>Error</span>
        <h1 className="mt-5 text-4xl font-semibold sm:text-5xl">Something went wrong</h1>
        <p className="mt-4 max-w-2xl">
          Please try again.
        </p>
        <div className="mt-6">
          <button type="button" className="cursor-pointer underline" onClick={reset}>
            Retry
          </button>
        </div>
      </section>
    </div>
  );
}
