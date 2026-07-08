const WORDS = ["SKINNY LOVE", "ТАНЦУЙ СВОБОДНО", "НОВАЯ КОЛЛЕКЦИЯ", "WILDBERRIES"];

export function Marquee() {
  const items = [...WORDS, ...WORDS];

  return (
    <div
      className="-my-3 overflow-hidden border-y border-white/10 bg-black py-4 md:-my-4 md:py-5"
      aria-hidden="true"
      style={{ transform: "rotate(-0.6deg)" }}
    >
      <div className="flex w-max animate-marquee">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {items.map((word, i) => (
              <span key={`${copy}-${i}`} className="flex items-center">
                <span
                  className={`whitespace-nowrap px-6 font-display text-lg font-bold uppercase tracking-tight md:text-2xl ${
                    i % 2 === 0 ? "text-accent-brand" : "text-white"
                  }`}
                >
                  {word}
                </span>
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-white/20" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
