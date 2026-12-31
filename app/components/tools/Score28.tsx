"use client";

import { useState } from "react";

const TEXT = {
  en: { bid: "The bid", won: "Points the bidding team won", made: "Bid made", missed: "Bid missed", line: (b: number, w: number, g: number) => `Bid ${b}, won ${w}: the bidding team scores ${g > 0 ? "+" : ""}${g} game ${Math.abs(g) === 1 ? "point" : "points"}.` },
  hi: { bid: "बोली", won: "बोली वाली टीम ने जीते points", made: "बोली पूरी", missed: "बोली चूकी", line: (b: number, w: number, g: number) => `बोली ${b}, जीते ${w}: बोली वाली टीम को ${g > 0 ? "+" : ""}${g} game point।` },
};

// Game points for one deal of 28: 14-19 is +1/-2, 20-24 is +2/-3, 25-28 is +3/-4.
export default function Score28({ lang = "en" }: { lang?: "en" | "hi" }) {
  const t = TEXT[lang];
  const [bid, setBid] = useState(16);
  const [won, setWon] = useState(18);
  const win = bid >= 25 ? 3 : bid >= 20 ? 2 : 1;
  const made = won >= bid;
  const box = "block w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2.5 text-white text-base";
  const options = (from: number) => Array.from({ length: 29 - from }, (_, i) => <option key={i}>{i + from}</option>);
  return (
    <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 text-sm">
        <label className="space-y-2"><span className="block font-semibold text-white">{t.bid}</span><select value={bid} onChange={(e) => setBid(Number(e.target.value))} className={box}>{options(14)}</select></label>
        <label className="space-y-2"><span className="block font-semibold text-white">{t.won}</span><select value={won} onChange={(e) => setWon(Number(e.target.value))} className={box}>{options(0)}</select></label>
      </div>
      <p role="status" className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4">
        <strong className="text-amber-300">{made ? t.made : t.missed}{lang === "hi" ? "।" : "."}</strong> {t.line(bid, won, made ? win : -(win + 1))}
      </p>
    </div>
  );
}
