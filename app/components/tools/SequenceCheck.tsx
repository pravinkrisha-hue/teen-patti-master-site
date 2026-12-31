"use client";

import { useMemo, useState } from "react";
import { DECK, RANKS, SUITS, scoreHand, type PlayCard, type Rank, type SuitSymbol } from "./teenPattiOdds";

const ORDER = ["A-K-Q", "A-3-2", "K-Q-J", "Q-J-10", "J-10-9", "10-9-8", "9-8-7", "8-7-6", "7-6-5", "6-5-4", "5-4-3", "4-3-2"];
const HI: Record<string, string> = { Trail: "ट्रेल", "Pure Sequence": "प्योर सीक्वेंस", Sequence: "सीक्वेंस", Colour: "कलर", Pair: "पेयर", "High Card": "हाई कार्ड" };
const TEXT = {
  en: {
    help: "Choose any three cards to see what hand they make and how strong it is.",
    rank: (i: number) => `Card ${i + 1} rank`, suit: (i: number) => `Card ${i + 1} suit`,
    same: "The same card is picked twice. Change one of them.",
    place: (n: number) => `Number ${n} of the 12 sequences.`,
    not: "Not a sequence.",
    beats: (p: string) => `It is stronger than ${p}% of all 22,100 possible hands.`,
  },
  hi: {
    help: "कोई भी तीन पत्ते चुनें और देखें कि कौन सा हाथ बनता है और वह कितना मज़बूत है।",
    rank: (i: number) => `पत्ता ${i + 1} का नंबर`, suit: (i: number) => `पत्ता ${i + 1} का suit`,
    same: "एक ही पत्ता दो बार चुना है। कोई एक बदलें।",
    place: (n: number) => `12 सीक्वेंस में नंबर ${n}।`,
    not: "यह सीक्वेंस नहीं है।",
    beats: (p: string) => `यह सभी 22,100 संभव हाथों में से ${p}% से बड़ा है।`,
  },
};

// "Is this a sequence?" checker for the sequence list guides. Uses the same scoring as the odds calculator.
export default function SequenceCheck({ lang = "en" }: { lang?: "en" | "hi" }) {
  const t = TEXT[lang];
  const [cards, setCards] = useState<PlayCard[]>([{ rank: "A", suit: "♠" }, { rank: "2", suit: "♥" }, { rank: "3", suit: "♦" }]);
  const set = (i: number, part: Partial<PlayCard>) => setCards(cards.map((c, j) => (j === i ? { ...c, ...part } : c)));
  const result = useMemo(() => {
    if (new Set(cards.map((c) => c.rank + c.suit)).size < 3) return null;
    const { score, name } = scoreHand(cards);
    let weaker = 0;
    for (let i = 0; i < 52; i++) for (let j = i + 1; j < 52; j++) for (let k = j + 1; k < 52; k++) if (scoreHand([DECK[i], DECK[j], DECK[k]]).score < score) weaker++;
    const key = [...cards].sort((a, b) => RANKS.indexOf(a.rank) - RANKS.indexOf(b.rank)).map((c) => c.rank).join("-");
    return { name, place: name.includes("Sequence") ? ORDER.indexOf(key) + 1 : 0, pct: ((weaker / 22100) * 100).toFixed(1) };
  }, [cards]);
  const box = "bg-slate-950 border border-slate-700 rounded-lg px-3 py-2.5 text-white text-base";
  return (
    <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4">
      <p className="text-sm">{t.help}</p>
      <div className="grid gap-3 sm:grid-cols-3">
        {cards.map((c, i) => (
          <div key={i} className="flex gap-2">
            <select aria-label={t.rank(i)} value={c.rank} onChange={(e) => set(i, { rank: e.target.value as Rank })} className={`${box} flex-1`}>
              {RANKS.map((r) => <option key={r}>{r}</option>)}
            </select>
            <select aria-label={t.suit(i)} value={c.suit} onChange={(e) => set(i, { suit: e.target.value as SuitSymbol })} className={box}>
              {SUITS.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
        ))}
      </div>
      <p role="status" className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4">
        {result ? (
          <>
            <strong className="text-amber-300 text-lg">{lang === "hi" ? `${HI[result.name]}।` : `${result.name}.`}</strong>{" "}
            {result.place ? t.place(result.place) : result.name === "Trail" ? "" : t.not} {t.beats(result.pct)}
          </>
        ) : t.same}
      </p>
    </div>
  );
}
