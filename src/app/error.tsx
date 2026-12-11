"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="mx-auto max-w-sm space-y-3 px-4 py-16">
      <p>Failed to load data. Ensure the API server is running.</p>
      <button onClick={reset} className="btn">Try again</button>
    </div>
  );
}
