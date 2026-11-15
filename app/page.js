export default function Home() {
  const swatches = ["bg-bordeaux", "bg-champagne", "bg-white", "bg-ink"];

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-8 px-6 text-center">
      <p className="text-xs tracking-[0.4em] uppercase text-bordeaux">
        The key of luxury concierge
      </p>
      <h1 className="font-display text-5xl md:text-7xl">
        BE <span className="text-bordeaux">HERITAGE</span>
      </h1>
      <div className="flex gap-3">
        {swatches.map((c) => (
          <span key={c} className={`${c} h-12 w-12 rounded-full border border-ink/20`} />
        ))}
      </div>
    </main>
  );
}
