"use client";

import { useState } from "react";
import { RANKS, SUITS, scoreHand, type PlayCard } from "./teenPattiOdds";

const red = (s: string) => s === "♥" || s === "♦";
const key = (c: PlayCard) => c.rank + c.suit;
const SUIT_EN: Record<string, string> = { "♠": "spades", "♥": "hearts", "♦": "diamonds", "♣": "clubs" };
const SUIT_HI: Record<string, string> = { "♠": "हुकुम", "♥": "पान", "♦": "ईंट", "♣": "चिड़ी" };

const TEXT = {
  en: {
    help: "Choose a hand, then tap its three cards. Tap a card again to remove it.",
    hand: (i: number) => `Hand ${i + 1}`,
    card: (c: PlayCard) => `${c.rank} of ${SUIT_EN[c.suit]}`,
    empty: "Pick 3 cards",
    clear: "Clear both hands",
    pick: "Pick three cards for each hand to see the winner.",
    wins: (i: number) => `Hand ${i + 1} wins`,
    tie: "Equal hands",
    diff: (a: string, b: string) => `${a} beats ${b}.`,
    same: (a: string) => `Both hands are a ${a}. The higher cards decide it.`,
    tieNote: "Both hands have the same type and the same ranks. Suits do not rank, so use the rule your table agreed on.",
  },
  hi: {
    help: "पहले हाथ चुनें, फिर उसके तीन पत्ते चुनें। पत्ता हटाने के लिए उसे दोबारा दबाएँ।",
    hand: (i: number) => `हाथ ${i + 1}`,
    card: (c: PlayCard) => `${SUIT_HI[c.suit]} का ${c.rank}`,
    empty: "3 पत्ते चुनें",
    clear: "दोनों हाथ हटाएँ",
    pick: "विजेता देखने के लिए दोनों हाथों के तीन-तीन पत्ते चुनें।",
    wins: (i: number) => `हाथ ${i + 1} जीता`,
    tie: "दोनों हाथ बराबर",
    diff: (a: string, b: string) => `${a}, ${b} से बड़ा है।`,
    same: (a: string) => `दोनों हाथ ${a} हैं, इसलिए बड़े पत्तों से फैसला होता है।`,
    tieNote: "दोनों हाथों का प्रकार और पत्ते बराबर हैं। Suit की कोई rank नहीं होती, इसलिए अपनी table का तय नियम मानें।",
  },
};

// Pick two 3-card hands from one deck and see which one wins. Uses the same scoring as the odds calculator.
export default function HandCompare({ lang = "en" }: { lang?: "en" | "hi" }) {
  const t = TEXT[lang];
  const [active, setActive] = useState(0);
  const [hands, setHands] = useState<PlayCard[][]>([
    [{ rank: "K", suit: "♥" }, { rank: "9", suit: "♥" }, { rank: "4", suit: "♥" }],
    [{ rank: "6", suit: "♣" }, { rank: "5", suit: "♦" }, { rank: "4", suit: "♠" }],
  ]);

  const tap = (card: PlayCard) => {
    const owner = hands.findIndex((h) => h.some((c) => key(c) === key(card)));
    if (owner >= 0) {
      setHands(hands.map((h, i) => (i === owner ? h.filter((c) => key(c) !== key(card)) : h)));
      setActive(owner);
      return;
    }
    if (hands[active].length === 3) return;
    const next = hands.map((h, i) => (i === active ? [...h, card] : h));
    setHands(next);
    if (next[active].length === 3 && next[1 - active].length < 3) setActive(1 - active);
  };

  const ready = hands.every((h) => h.length === 3);
  const scores = ready ? hands.map(scoreHand) : null;
  const winner = !scores || scores[0].score === scores[1].score ? -1 : scores[0].score > scores[1].score ? 0 : 1;

  return (
    <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4 sm:p-6 space-y-5">
      <p className="text-sm text-slate-400">{t.help}</p>
      <div className="grid grid-cols-2 gap-3">
        {hands.map((h, i) => (
          <button
            key={i}
            type="button"
            aria-pressed={active === i}
            onClick={() => setActive(i)}
            className={`rounded-xl border p-3 text-left ${active === i ? "border-amber-400 bg-amber-500/10" : "border-slate-700 bg-slate-950/60"}`}
          >
            <span className={`block text-sm font-semibold ${i === 0 ? "text-amber-300" : "text-sky-300"}`}>{t.hand(i)}</span>
            <span className="block text-white font-bold">{h.length ? h.map(key).join(" ") : t.empty}</span>
          </button>
        ))}
      </div>

      <div className="space-y-3 sm:space-y-2">
        {SUITS.map((suit) => (
          <div key={suit} className="flex flex-wrap sm:flex-nowrap gap-1.5">
            {RANKS.map((rank) => {
              const card = { rank, suit };
              const owner = hands.findIndex((h) => h.some((c) => key(c) === key(card)));
              const look = owner === 0 ? "bg-amber-300 border-amber-500 ring-2 ring-amber-400" : owner === 1 ? "bg-sky-200 border-sky-500 ring-2 ring-sky-400" : "bg-white border-slate-300 hover:border-amber-400";
              return (
                <button
                  key={rank}
                  type="button"
                  aria-pressed={owner >= 0}
                  aria-label={owner >= 0 ? `${t.card(card)}, ${t.hand(owner)}` : t.card(card)}
                  data-card={key(card)}
                  onClick={() => tap(card)}
                  className={`w-9 h-12 sm:w-10 sm:h-14 rounded-md border text-xs sm:text-sm font-bold flex flex-col items-center justify-center leading-none ${look} ${red(suit) ? "text-red-600" : "text-slate-900"}`}
                >
                  <span>{rank}</span>
                  <span className="text-base">{suit}</span>
                </button>
              );
            })}
          </div>
        ))}
      </div>
      <button type="button" onClick={() => { setHands([[], []]); setActive(0); }} className="text-sm text-amber-400 underline">{t.clear}</button>

      <div aria-live="polite" data-result className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4">
        {scores ? (
          <>
            <p className="text-xl font-bold text-white">{winner < 0 ? t.tie : t.wins(winner)}</p>
            <p>
              {winner < 0 ? t.tieNote : scores[0].name === scores[1].name ? t.same(scores[0].name) : t.diff(scores[winner].name, scores[1 - winner].name)}
            </p>
          </>
        ) : (
          <p>{t.pick}</p>
        )}
      </div>
    </div>
  );
}
