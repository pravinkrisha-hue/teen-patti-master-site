// Visual guide to 13-card rummy groups, drawn as playing cards in HTML/CSS: pure sequence, impure sequence,
// set, and a complete winning 13-card hand grouped the way it is declared. Used on the English and Hindi
// rummy rules guides.

import PlayingCard, { type Card } from "./PlayingCard";

type Group = { en: string; hi: string; enNote: string; hiNote: string; cards: Card[] };

const GROUPS: Group[] = [
  {
    en: "Pure sequence",
    hi: "प्योर सीक्वेंस",
    enNote: "3+ consecutive cards, same suit, no joker",
    hiNote: "एक ही सूट के 3+ लगातार पत्ते, बिना जोकर",
    cards: [["5", "♥"], ["6", "♥"], ["7", "♥"]],
  },
  {
    en: "Impure sequence",
    hi: "इम्प्योर सीक्वेंस",
    enNote: "a joker fills the gap",
    hiNote: "बीच की जगह जोकर भरता है",
    cards: [["8", "♠"], ["9", "♠"], ["", "J"], ["J", "♠"]],
  },
  {
    en: "Set",
    hi: "सेट",
    enNote: "3 or 4 cards, same rank, different suits",
    hiNote: "एक ही नंबर के 3 या 4 पत्ते, अलग-अलग सूट",
    cards: [["Q", "♣"], ["Q", "♦"], ["Q", "♥"]],
  },
];

// A valid 13-card declaration: 2 sequences (one pure) + the rest in sequences or sets.
const WINNING: { en: string; hi: string; cards: Card[] }[] = [
  { en: "Pure sequence", hi: "प्योर सीक्वेंस", cards: [["A", "♥"], ["2", "♥"], ["3", "♥"]] },
  { en: "Pure sequence", hi: "प्योर सीक्वेंस", cards: [["9", "♣"], ["10", "♣"], ["J", "♣"], ["Q", "♣"]] },
  { en: "Set", hi: "सेट", cards: [["7", "♦"], ["7", "♠"], ["7", "♥"]] },
  { en: "Set with joker", hi: "जोकर वाला सेट", cards: [["K", "♠"], ["K", "♦"], ["", "J"]] },
];

export default function RummyHandsVisual({ lang = "en" }: { lang?: "en" | "hi" }) {
  const hi = lang === "hi";
  return (
    <figure
      lang={hi ? "hi" : undefined}
      aria-label={hi ? "रमी के सीक्वेंस, सेट और जीतने वाला हाथ" : "Rummy sequences, sets and a winning hand"}
      className="bg-gradient-to-b from-emerald-950/80 to-slate-950 border border-emerald-800/60 rounded-2xl p-4 sm:p-6 space-y-5"
    >
      <ol className="grid gap-3 sm:grid-cols-3">
        {GROUPS.map((g) => (
          <li key={g.en} className="bg-emerald-900/30 border border-emerald-800/50 rounded-xl p-3 space-y-2">
            <span className="flex gap-1" aria-label={g.cards.map(([r, s]) => (s === "J" ? "Joker" : r + s)).join(" ")}>
              {g.cards.map(([r, s], j) => (
                <PlayingCard key={j} rank={r} suit={s} small />
              ))}
            </span>
            <span className="block font-bold text-white text-sm">{hi ? g.hi : g.en}</span>
            <span className="block text-xs text-emerald-200/80">{hi ? g.hiNote : g.enNote}</span>
          </li>
        ))}
      </ol>

      <div className="space-y-2">
        <p className="text-sm font-bold text-amber-300">{hi ? "जीतने वाला 13 पत्तों का हाथ" : "A winning 13-card hand"}</p>
        <div className="flex flex-wrap gap-3">
          {WINNING.map((w, i) => (
            <div key={i} className="bg-slate-900/70 border border-slate-700 rounded-xl p-2 space-y-1">
              <span className="flex gap-1" aria-label={w.cards.map(([r, s]) => (s === "J" ? "Joker" : r + s)).join(" ")}>
                {w.cards.map(([r, s], j) => (
                  <PlayingCard key={j} rank={r} suit={s} small />
                ))}
              </span>
              <span className="block text-[11px] text-slate-300 text-center">{hi ? w.hi : w.en}</span>
            </div>
          ))}
        </div>
      </div>

      <figcaption className="text-xs text-slate-400 text-center">
        {hi
          ? "डिक्लेयर करने के लिए कम से कम 2 सीक्वेंस चाहिए, जिनमें 1 प्योर हो; बाकी पत्ते सीक्वेंस या सेट में हों।"
          : "To declare you need at least 2 sequences, 1 of them pure, with every other card in sequences or sets."}
      </figcaption>
    </figure>
  );
}
