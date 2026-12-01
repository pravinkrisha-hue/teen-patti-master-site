"use client";

import { useMemo, useState } from "react";
import { DECK, RANKS, SUITS, handOdds, type HandName, type PlayCard } from "./teenPattiOdds";

const red = (s: string) => s === "♥" || s === "♦";
const key = (c: PlayCard) => c.rank + c.suit;
// One decimal place; shows "<0.1" / ">99.9" instead of rounding a non-zero share to 0.0 or a partial one to 100.0.
const pct = (n: number, d: number) => {
  if (!d || n === 0) return "0.0";
  if (n === d) return "100.0";
  const p = (n / d) * 100;
  if (p < 0.1) return "<0.1";
  if (p > 99.9) return ">99.9";
  return p.toFixed(1);
};
const num = (n: number) => n.toLocaleString("en-IN");

const SUIT_HI: Record<string, string> = { "♠": "हुकुम", "♥": "पान", "♦": "ईंट", "♣": "चिड़ी" };

const TEXT = {
  en: {
    help: (n: number) => `Tap three cards. Picking a fourth replaces the first one. (${n}/3 picked)`,
    card: (rank: string, suit: string) => `${rank} of ${suit}`,
    clear: "Clear cards",
    isA: "is a",
    hand: (h: HandName) => h,
    win: "wins vs 1 player",
    tie: "tie",
    lose: "loses vs 1 player",
    summary: (weaker: number, all: number, win: number, opp: number) =>
      `Beats ${num(weaker)} of all ${num(all)} possible hands (stronger than ${pct(weaker, all)}%). Against one opponent it wins ${num(win)} of the ${num(opp)} hands they could hold.`,
    more: (n: number) => `Pick ${n} more card${n === 1 ? "" : "s"} to see the odds.`,
  },
  hi: {
    help: (n: number) => `तीन पत्ते चुनें। चौथा पत्ता चुनने पर पहला पत्ता हट जाएगा। (${n}/3 चुने गए)`,
    card: (rank: string, suit: string) => `${SUIT_HI[suit] ?? suit} का ${rank}`,
    clear: "पत्ते हटाएँ",
    isA: "है",
    hand: (h: HandName) => h,
    win: "1 खिलाड़ी से जीत",
    tie: "बराबरी",
    lose: "1 खिलाड़ी से हार",
    summary: (weaker: number, all: number, win: number, opp: number) =>
      `सभी ${num(all)} संभावित हाथों में से ${num(weaker)} हाथों से बड़ा (${pct(weaker, all)}% से बेहतर)। एक खिलाड़ी के ${num(opp)} संभावित हाथों में से ${num(win)} से जीतता है।`,
    more: (n: number) => `odds देखने के लिए ${n} पत्ते और चुनें।`,
  },
};

// Pick any 3 cards; shows the hand name, the chance of beating one opponent and where the hand ranks among all 22,100.
export default function OddsCalculator({ lang = "en" }: { lang?: "en" | "hi" }) {
  const t = TEXT[lang];
  const [picked, setPicked] = useState<PlayCard[]>([
    { rank: "J", suit: "♥" },
    { rank: "J", suit: "♦" },
    { rank: "5", suit: "♠" },
  ]);

  const odds = useMemo(() => (picked.length === 3 ? handOdds(picked) : null), [picked]);

  // Functional update so quick successive taps always build on the latest selection.
  const toggle = (card: PlayCard) =>
    setPicked((prev) => {
      if (prev.some((p) => key(p) === key(card))) return prev.filter((p) => key(p) !== key(card));
      if (prev.length < 3) return [...prev, card];
      return [...prev.slice(1), card];
    });

  return (
    <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4 sm:p-6 space-y-6">
      <div className="space-y-2">
        <p className="text-sm text-slate-400">{t.help(picked.length)}</p>
        <div className="space-y-3 sm:space-y-2">
          {SUITS.map((suit) => (
            <div key={suit} className="flex flex-wrap sm:flex-nowrap gap-1.5">
              {RANKS.map((rank) => {
                const card = DECK.find((c) => c.rank === rank && c.suit === suit)!;
                const on = picked.some((p) => key(p) === key(card));
                return (
                  <button
                    key={rank + suit}
                    type="button"
                    aria-pressed={on}
                    aria-label={t.card(rank, suit)}
                    data-card={rank + suit}
                    onClick={() => toggle(card)}
                    className={`w-9 h-12 sm:w-10 sm:h-14 rounded-md border text-xs sm:text-sm font-bold flex flex-col items-center justify-center leading-none transition ${
                      on
                        ? "bg-amber-300 border-amber-500 ring-2 ring-amber-400 scale-105"
                        : "bg-white border-slate-300 hover:border-amber-400"
                    } ${red(suit) ? "text-red-600" : "text-slate-900"}`}
                  >
                    <span>{rank}</span>
                    <span className="text-base">{suit}</span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
        {picked.length > 0 && (
          <button type="button" onClick={() => setPicked([])} className="text-xs text-amber-400 underline">
            {t.clear}
          </button>
        )}
      </div>

      <div aria-live="polite" className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 sm:p-5">
        {odds ? (
          <div className="space-y-3">
            <p className="text-lg sm:text-xl font-bold text-white">
              {lang === "hi" ? (
                <>
                  {picked.map(key).join(" ")} एक <span className="text-amber-300">{t.hand(odds.name)}</span> {t.isA}
                </>
              ) : (
                <>
                  {picked.map(key).join(" ")} {t.isA} <span className="text-amber-300">{t.hand(odds.name)}</span>
                </>
              )}
            </p>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-slate-950/60 rounded-lg p-3">
                <p className="text-2xl font-black text-emerald-400 tabular-nums">{pct(odds.win, odds.opponentHands)}%</p>
                <p className="text-xs text-slate-400">{t.win}</p>
              </div>
              <div className="bg-slate-950/60 rounded-lg p-3">
                <p className="text-2xl font-black text-slate-200 tabular-nums">{pct(odds.tie, odds.opponentHands)}%</p>
                <p className="text-xs text-slate-400">{t.tie}</p>
              </div>
              <div className="bg-slate-950/60 rounded-lg p-3">
                <p className="text-2xl font-black text-rose-400 tabular-nums">{pct(odds.lose, odds.opponentHands)}%</p>
                <p className="text-xs text-slate-400">{t.lose}</p>
              </div>
            </div>
            <p className="text-sm text-slate-300">{t.summary(odds.weakerThan, odds.allHands, odds.win, odds.opponentHands)}</p>
          </div>
        ) : (
          <p className="text-slate-300">{t.more(3 - picked.length)}</p>
        )}
      </div>
    </div>
  );
}
