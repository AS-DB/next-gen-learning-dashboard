export default function Loading() {
  return (
    <main className="min-h-screen bg-black p-6">
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="h-60 rounded-3xl bg-zinc-900 animate-pulse lg:col-span-2" />
        <div className="h-60 rounded-3xl bg-zinc-900 animate-pulse" />

        <div className="h-40 rounded-3xl bg-zinc-900 animate-pulse" />
        <div className="h-40 rounded-3xl bg-zinc-900 animate-pulse" />
        <div className="h-40 rounded-3xl bg-zinc-900 animate-pulse" />
      </div>
    </main>
  );
}