"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-black text-white">
      <h1 className="text-2xl font-bold">
        Something went wrong
      </h1>

      <button
        onClick={reset}
        className="rounded-xl bg-blue-600 px-4 py-2"
      >
        Try Again
      </button>
    </main>
  );
}