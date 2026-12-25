"use client";

import { useState } from "react";
import PlayingCard from "@/app/components/PlayingCard";
import { DECK, HAND_NAMES, scoreHand, type PlayCard } from "./teenPattiOdds";

const TEXT = {
  en: {
    help: "Tap the hand you think wins. It is free practice with no chips and no sign-up.",
    hand: (i: number) => `Hand ${i + 1}`,
    right: "Correct!", wrong: "Not this time.",
    diff: (w: number, a: string, b: string) => `Hand ${w + 1} wins: ${a} beats ${b}.`,
    same: (w: number, a: string) => `Hand ${w + 1} wins: both are ${a}, and its cards are higher.`,
    next: "Next hands", score: (r: number, n: number, s: number) => `Score ${r} of ${n}. In a row: ${s}.`,
  },
  hi: {
    help: "जो हाथ जीतेगा, उसे चुनें। यह मुफ़्त practice है: न chips, न sign-up।",
    hand: (i: number) => `हाथ ${i + 1}`,
    right: "सही जवाब!", wrong: "इस बार नहीं।",
    diff: (w: number, a: string, b: string) => `हाथ ${w + 1} जीता: ${a}, ${b} से बड़ा है।`,
    same: (w: number, a: string) => `हाथ ${w + 1} जीता: दोनों ${a} हैं, पर इसके पत्ते बड़े हैं।`,
    next: "अगले हाथ", score: (r: number, n: number, s: number) => `Score: ${n} में से ${r}। लगातार सही: ${s}।`,
  },
};

const FIRST: PlayCard[][] = [
  [{ rank: "A", suit: "♠" }, { rank: "J", suit: "♠" }, { rank: "6", suit: "♠" }],
  [{ rank: "4", suit: "♦" }, { rank: "3", suit: "♣" }, { rank: "2", suit: "♥" }],
];

const draw = (from: PlayCard[]) => {
  const d = [...from];
  return [0, 1, 2].map(() => d.splice(Math.floor(Math.random() * d.length), 1)[0]);
};

// Deals two hands of chosen types, so rare hands come up often enough to practise. Never deals a tie.
function dealPair(): PlayCard[][] {
  const pick = (from: PlayCard[], type: string) => {
    for (let i = 0; i < 5000; i++) {
      const h = draw(from);
      if (scoreHand(h).name === type) return h;
    }
    return draw(from);
  };
  const type = () => HAND_NAMES[Math.floor(Math.random() * HAND_NAMES.length)];
  for (;;) {
    const first = type();
    const a = pick(DECK, first);
    const b = pick(DECK.filter((c) => !a.includes(c)), Math.random() < 0.35 ? first : type());
    if (scoreHand(a).score !== scoreHand(b).score) return [a, b];
  }
}

// "Which hand wins?" practice game for learning the Teen Patti ranking.
export default function HandPractice({ lang = "en" }: { lang?: "en" | "hi" }) {
  const t = TEXT[lang];
  const [hands, setHands] = useState(FIRST);
  const [choice, setChoice] = useState<number | null>(null);
  const [tally, setTally] = useState({ right: 0, asked: 0, streak: 0 });

  const s = hands.map(scoreHand);
  const winner = s[0].score > s[1].score ? 0 : 1;
  const answer = (i: number) => {
    if (choice !== null) return;
    const ok = i === winner;
    setChoice(i);
    setTally((p) => ({ right: p.right + (ok ? 1 : 0), asked: p.asked + 1, streak: ok ? p.streak + 1 : 0 }));
  };

  return (
    <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4 sm:p-6 space-y-5">
      <p className="text-sm text-slate-400">{t.help}</p>
      <div className="grid grid-cols-2 gap-3">
        {hands.map((h, i) => (
          <button
            key={i}
            type="button"
            data-hand={i}
            disabled={choice !== null}
            onClick={() => answer(i)}
            aria-label={`${t.hand(i)}: ${h.map((c) => c.rank + c.suit).join(" ")}`}
            className={`rounded-xl border p-3 space-y-3 text-left ${choice === null ? "border-slate-700 bg-slate-950/60 hover:border-amber-400" : i === winner ? "border-emerald-400 bg-emerald-500/10" : "border-slate-800 bg-slate-950/60"}`}
          >
            <span className="block text-sm font-semibold text-amber-300">{t.hand(i)}</span>
            <span className="flex flex-wrap gap-1.5">{h.map((c) => <PlayingCard key={c.rank + c.suit} rank={c.rank} suit={c.suit} small />)}</span>
          </button>
        ))}
      </div>
      <div aria-live="polite" data-practice className="space-y-3">
        {choice !== null && (
          <>
            <p className="font-bold text-white">{choice === winner ? t.right : t.wrong}</p>
            <p>{s[0].name === s[1].name ? t.same(winner, s[0].name) : t.diff(winner, s[winner].name, s[1 - winner].name)}</p>
            <button type="button" onClick={() => { setHands(dealPair()); setChoice(null); }} className="px-4 py-2 rounded-lg bg-amber-500 text-slate-950 font-bold hover:bg-amber-400">{t.next}</button>
          </>
        )}
        {tally.asked > 0 && <p className="text-sm text-slate-400">{t.score(tally.right, tally.asked, tally.streak)}</p>}
      </div>
    </div>
  );
}
