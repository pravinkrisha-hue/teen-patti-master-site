"use client";

import { useState } from "react";

const RANKS = ["A", "K", "Q", "J", "10", "9", "8", "7", "6", "5", "4", "3", "2", "Joker"];
const worth = (r: string) => (r === "Joker" ? 0 : ["A", "K", "Q", "J"].includes(r) ? 10 : Number(r));
const PLAYERS = 6;

const TEXT = {
  en: {
    countTitle: "Count one hand",
    countHelp: "Tap every card that is not in a valid sequence or set. No pure sequence? On most tables you add all your cards.",
    add: (r: string, n: number) => `Add ${r}, ${n} added`,
    joker: "Joker",
    sum: (cards: number, raw: number) => `${cards} cards, ${raw} points`,
    capped: "The cap for one deal is 80.",
    points: "points",
    undo: "Undo last card", clear: "Clear cards",
    fixed: "Fixed scores: first drop 20, middle drop 40 (25 and 50 in 201 pool), wrong show 80, deal winner 0.",
    sheetTitle: "Score sheet",
    sheetHelp: "Type each player's points after every deal. The lowest total leads. Keep this page open during the game, because scores are not saved.",
    players: "Players", limit: "Pool limit", none: "No limit",
    player: (i: number) => `Player ${i + 1}`, name: (i: number) => `Name of player ${i + 1}`,
    deal: "Deal", total: "Total", out: "Out", addDeal: "Add a deal", reset: "Clear scores",
    lead: (n: string) => `Lowest total: ${n}`,
  },
  hi: {
    countTitle: "एक हाथ के points गिनें",
    countHelp: "हर वह पत्ता चुनें जो किसी valid sequence या set में नहीं है। Pure sequence नहीं है तो ज़्यादातर tables पर सारे पत्ते जोड़ें।",
    add: (r: string, n: number) => `${r} जोड़ें, ${n} जुड़े`,
    joker: "Joker",
    sum: (cards: number, raw: number) => `${cards} पत्ते, ${raw} points`,
    capped: "एक deal में 80 से ज़्यादा नहीं गिने जाते।",
    points: "points",
    undo: "आखिरी पत्ता हटाएँ", clear: "सारे पत्ते हटाएँ",
    fixed: "तय score: first drop 20, middle drop 40 (201 pool में 25 और 50), गलत show 80, deal जीतने वाला 0।",
    sheetTitle: "Score sheet",
    sheetHelp: "हर deal के बाद सबके points भरें। सबसे कम total वाला आगे है। Score save नहीं होता, इसलिए game के दौरान यह page खुला रखें।",
    players: "खिलाड़ी", limit: "Pool limit", none: "कोई limit नहीं",
    player: (i: number) => `खिलाड़ी ${i + 1}`, name: (i: number) => `खिलाड़ी ${i + 1} का नाम`,
    deal: "Deal", total: "Total", out: "बाहर", addDeal: "एक deal जोड़ें", reset: "Score हटाएँ",
    lead: (n: string) => `सबसे कम total: ${n}`,
  },
};

const blank = () => Array.from({ length: 3 }, () => Array<string>(PLAYERS).fill(""));

// Counts the loose cards of one 13 card rummy hand (cap 80) and keeps a deal-by-deal score sheet.
export default function RummyCalculator({ lang = "en" }: { lang?: "en" | "hi" }) {
  const t = TEXT[lang];
  const [cards, setCards] = useState<string[]>(["K", "2", "J", "Q"]);
  const [count, setCount] = useState(4);
  const [limit, setLimit] = useState(0);
  const [names, setNames] = useState<string[]>(Array(PLAYERS).fill(""));
  const [deals, setDeals] = useState<string[][]>(blank);

  const raw = cards.reduce((s, r) => s + worth(r), 0);
  const seats = Array.from({ length: count }, (_, i) => i);
  const label = (p: number) => names[p].trim() || t.player(p);
  const totals = seats.map((p) => deals.reduce((s, d) => s + Number(d[p] || 0), 0));
  const played = deals.some((d) => seats.some((p) => d[p] !== ""));
  const low = Math.min(...totals);
  const box = "h-10 rounded-md bg-slate-950 border border-slate-700 text-white text-base px-2";
  const link = "text-sm text-amber-400 underline disabled:text-slate-500 disabled:no-underline";

  const setScore = (d: number, p: number, v: string) => {
    const n = v.replace(/\D/g, "").slice(0, 2);
    const ok = n === "" ? "" : String(Math.min(80, Number(n)));
    setDeals((prev) => prev.map((row, i) => (i === d ? row.map((c, j) => (j === p ? ok : c)) : row)));
  };

  return (
    <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4 sm:p-6 space-y-8">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white">{t.countTitle}</h3>
        <p className="text-sm text-slate-400">{t.countHelp}</p>
        <div className="flex flex-wrap gap-2">
          {RANKS.map((r) => {
            const n = cards.filter((c) => c === r).length;
            return (
              <button
                key={r}
                type="button"
                data-rank={r}
                aria-label={t.add(r, n)}
                disabled={cards.length >= 13}
                onClick={() => setCards((prev) => (prev.length < 13 ? [...prev, r] : prev))}
                className={`h-14 rounded-md border font-bold flex flex-col items-center justify-center leading-tight ${r === "Joker" ? "px-3" : "w-11"} ${n ? "bg-amber-300 border-amber-500 text-slate-900" : "bg-white border-slate-300 text-slate-900"} disabled:opacity-60`}
              >
                <span>{r}</span>
                <span className="text-xs font-semibold">{n ? `× ${n}` : worth(r)}</span>
              </button>
            );
          })}
        </div>
        <div className="flex flex-wrap gap-4">
          <button type="button" className={link} disabled={!cards.length} onClick={() => setCards((p) => p.slice(0, -1))}>{t.undo}</button>
          <button type="button" className={link} disabled={!cards.length} onClick={() => setCards([])}>{t.clear}</button>
        </div>
        <div aria-live="polite" data-count className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4">
          <p className="text-2xl font-bold text-white">{Math.min(80, raw)} {t.points}</p>
          <p className="text-sm">{t.sum(cards.length, raw)}. {raw > 80 && t.capped}</p>
        </div>
        <p className="text-sm text-slate-400">{t.fixed}</p>
      </div>

      <div className="space-y-4 border-t border-slate-800 pt-6">
        <h3 className="text-lg font-semibold text-white">{t.sheetTitle}</h3>
        <p className="text-sm text-slate-400">{t.sheetHelp}</p>
        <div className="flex flex-wrap gap-4 text-sm">
          <label className="flex items-center gap-2">{t.players}
            <select data-players value={count} onChange={(e) => setCount(Number(e.target.value))} className={box}>{[2, 3, 4, 5, 6].map((n) => <option key={n}>{n}</option>)}</select>
          </label>
          <label className="flex items-center gap-2">{t.limit}
            <select data-limit value={limit} onChange={(e) => setLimit(Number(e.target.value))} className={box}><option value={0}>{t.none}</option><option value={101}>101</option><option value={201}>201</option></select>
          </label>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm" style={{ minWidth: count * 108 + 56 }}>
            <thead>
              <tr>
                <th scope="col" className="p-1 text-left text-amber-300">{t.deal}</th>
                {seats.map((p) => (
                  <th key={p} scope="col" className="p-1"><input value={names[p]} maxLength={12} placeholder={t.player(p)} aria-label={t.name(p)} onChange={(e) => setNames(names.map((n, i) => (i === p ? e.target.value : n)))} className={`${box} w-full font-normal`} /></th>
                ))}
              </tr>
            </thead>
            <tbody>
              {deals.map((d, i) => (
                <tr key={i}>
                  <th scope="row" className="p-1 text-left text-white">{i + 1}</th>
                  {seats.map((p) => (
                    <td key={p} className="p-1"><input inputMode="numeric" value={d[p]} data-score={`${i}-${p}`} aria-label={`${t.deal} ${i + 1}, ${label(p)}`} onChange={(e) => setScore(i, p, e.target.value)} className={`${box} w-full tabular-nums`} /></td>
                  ))}
                </tr>
              ))}
            </tbody>
            <tfoot data-totals>
              <tr>
                <th scope="row" className="p-1 text-left text-amber-300">{t.total}</th>
                {totals.map((n, p) => (
                  <td key={p} className="p-1 px-3 text-lg font-bold text-white tabular-nums">{n}{limit > 0 && n >= limit && <span className="ml-1 text-xs text-rose-400">{t.out}</span>}</td>
                ))}
              </tr>
            </tfoot>
          </table>
        </div>
        {played && <p aria-live="polite" data-lead className="text-sm">{t.lead(seats.filter((p) => totals[p] === low).map(label).join(", "))}</p>}
        <div className="flex flex-wrap gap-4">
          <button type="button" className={link} disabled={deals.length >= 15} onClick={() => setDeals((p) => [...p, Array<string>(PLAYERS).fill("")])}>{t.addDeal}</button>
          <button type="button" className={link} disabled={!played} onClick={() => setDeals(blank())}>{t.reset}</button>
        </div>
      </div>
    </div>
  );
}
