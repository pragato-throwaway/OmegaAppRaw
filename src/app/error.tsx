"use client";

export default function ErrorPage({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="py-12">
      <h1 className="text-3xl font-bold tracking-tight text-red-400">
        Something went wrong
      </h1>
      <p className="mt-4 text-neutral-400">
        An unexpected error occurred. Please try again.
      </p>
      <button
        onClick={reset}
        className="mt-6 rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white hover:bg-blue-500 transition-colors"
      >
        Try again
      </button>
    </div>
  );
}
