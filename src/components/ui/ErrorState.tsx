"use client";

import { Button } from "./Button";

export function ErrorState({ reset }: { reset: () => void }) {
  return (
    <div className="mx-auto max-w-sm space-y-3 py-16 text-center">
      <p>Failed to load data. Please make sure the API server is running.</p>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
