// Visual chart of the six Teen Patti hands, highest to lowest, drawn as playing cards in HTML/CSS
// (sharp at any size, no image file). Odds out of 22,100 possible 3-card hands, same as the probability guide.

import PlayingCard, { type Card } from "./PlayingCard";

const HANDS: { en: string; hi: string; cards: Card[]; ways: string; pct: string }[] = [
  { en: "Trail (Trio)", hi: "ट्रेल (Trail)", cards: [["A", "♠"], ["A", "♥"], ["A", "♦"]], ways: "52", pct: "0.24%" },
  { en: "Pure Sequence", hi: "प्योर सीक्वेंस", cards: [["A", "♠"], ["K", "♠"], ["Q", "♠"]], ways: "48", pct: "0.22%" },
  { en: "Sequence (Run)", hi: "सीक्वेंस", cards: [["10", "♦"], ["9", "♠"], ["8", "♥"]], ways: "720", pct: "3.26%" },
  { en: "Colour (Flush)", hi: "कलर", cards: [["K", "♣"], ["9", "♣"], ["3", "♣"]], ways: "1,096", pct: "4.96%" },
  { en: "Pair", hi: "पेयर", cards: [["J", "♥"], ["J", "♦"], ["5", "♠"]], ways: "3,744", pct: "16.94%" },
  { en: "High Card", hi: "हाई कार्ड", cards: [["A", "♦"], ["10", "♣"], ["4", "♥"]], ways: "16,440", pct: "74.39%" },
];

export default function HandRankingVisual({ lang = "en" }: { lang?: "en" | "hi" }) {
  const hi = lang === "hi";
  const caption = hi
    ? "Teen Patti के छह हाथ, सबसे बड़े से सबसे छोटे क्रम में। प्रतिशत 22,100 संभावित हाथों में से।"
    : "The six Teen Patti hands from highest to lowest, with how often each is dealt out of 22,100 possible hands.";
  return (
    <figure
      className="bg-gradient-to-b from-emerald-950/80 to-slate-950 border border-emerald-800/60 rounded-2xl p-4 sm:p-6 space-y-4"
      aria-label={hi ? "Teen Patti हाथों की रैंकिंग चार्ट" : "Teen Patti hand rankings chart"}
    >
      <ol className="grid gap-3 sm:grid-cols-2">
        {HANDS.map((h, i) => (
          <li key={h.en} className="flex items-center gap-3 bg-emerald-900/30 border border-emerald-800/50 rounded-xl p-3">
            <span className="flex-shrink-0 w-7 h-7 rounded-full bg-amber-400 text-slate-950 font-black text-sm flex items-center justify-center">
              {i + 1}
            </span>
            <span className="flex gap-1 flex-shrink-0" aria-label={h.cards.map(([r, s]) => r + s).join(" ")}>
              {h.cards.map(([r, s], j) => (
                <PlayingCard key={j} rank={r} suit={s} />
              ))}
            </span>
            <span className="min-w-0">
              <span className="block font-bold text-white text-sm sm:text-base">{hi ? h.hi : h.en}</span>
              <span className="block text-xs text-emerald-200/80">
                {h.pct} · {h.ways} {hi ? "हाथ" : "hands"}
              </span>
            </span>
          </li>
        ))}
      </ol>
      <figcaption className="text-xs text-slate-400 text-center">{caption}</figcaption>
    </figure>
  );
}
