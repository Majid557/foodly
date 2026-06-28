const tickerWords = ["FRESH", "FAST", "FIRE-COOKED", "NO SHORTCUTS", "EVERY DAY"];

export default function Footer() {
  return (
    <footer className="border-t-2 border-paper/10 bg-bg-raised">
      <div className="hazard-rule" />
      <div className="overflow-hidden py-4">
        <div className="marquee-track">
          {[...tickerWords, ...tickerWords].map((word, i) => (
            <span key={i} className="font-display mx-6 shrink-0 text-2xl text-paper/15">
              {word} ✦
            </span>
          ))}
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-6 py-10 text-sm text-paper/60">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <p className="font-display text-xl">
            FOOD<span className="text-chili">LY</span>
          </p>
          <p>Built as a learning project — every page doubles as a Next.js lesson.</p>
          <p className="eyebrow text-paper/30">© {new Date().getFullYear()} FOODLY TUTORIAL</p>
        </div>
      </div>
    </footer>
  );
}
