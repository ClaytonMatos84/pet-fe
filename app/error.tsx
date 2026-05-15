"use client";

import ErrorMessage from "@/components/ErrorMessage";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <ErrorMessage message={error.message} onRetry={reset} />
    </div>
  );
}
