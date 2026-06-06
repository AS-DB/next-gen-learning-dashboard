export default function ActivityCard() {
  const cells = Array.from({ length: 42 });

  return (
    <article className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-purple-500/10" />

      <div className="relative z-10">
        <h2 className="mb-5 text-lg font-semibold">
          Learning Activity
        </h2>

        <div className="grid grid-cols-7 gap-2">
          {cells.map((_, index) => (
            <div
              key={index}
              className={`aspect-square rounded-md ${
                index % 3 === 0
                  ? "bg-blue-500/70"
                  : "bg-zinc-800"
              }`}
            />
          ))}
        </div>
      </div>
    </article>
  );
}