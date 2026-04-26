"use client";

import { ErrorState } from "@/components/ui/ErrorState";

export default function RootError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="shell py-10">
      <ErrorState
        title="Unexpected application error"
        message={error.message || "Something went wrong while rendering this page."}
        onRetry={reset}
      />
    </div>
  );
}
