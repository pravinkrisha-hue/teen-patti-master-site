"use client";

import { useState } from "react";

const ROUNDS = [0, 1, 2, 3, 4];
const PLAYERS = [0, 1, 2, 3];
type Cell = { call: string; won: string };

const TEXT = {
  en: {
    help: "Enter each player's call and the tricks they won. The totals update as you type.",
    player: (i: number) => `Player ${i + 1}`, name: (i: number) => `Name of player ${i + 1}`,
    round: (i: number) => `Round ${i + 1}`, call: "Call", won: "Won", score: "Score", total: "Total",
    check: (n: number) => `Tricks add up to ${n}. They should add up to 13.`, clear: "Start a new game",
    lead: (n: string) => `Highest total: ${n}`,
  },
  hi: {
    help: "हर खिलाड़ी की call और जीते हुए हाथ भरें। Total अपने आप बनता है।",
    player: (i: number) => `खिलाड़ी ${i + 1}`, name: (i: number) => `खिलाड़ी ${i + 1} का नाम`,
    round: (i: number) => `Round ${i + 1}`, call: "Call", won: "जीते", score: "Score", total: "Total",
    check: (n: number) => `हाथों का जोड़ ${n} है। यह 13 होना चाहिए।`, clear: "नया game शुरू करें",
    lead: (n: string) => `सबसे ज़्यादा total: ${n}`,
  },
};

// Scores are kept in tenths so 0.1 steps add up exactly.
const tenths = (c: Cell) => {
  if (!c.call || !c.won) return null;
  const call = Number(c.call), won = Number(c.won);
  return won >= call ? call * 10 + (won - call) : -call * 10;
};
const show = (n: number) => (n / 10).toFixed(1);
const empty = (): Cell[][] => ROUNDS.map(() => PLAYERS.map(() => ({ call: "", won: "" })));

// Five-round Call Break score sheet. Nothing is saved or sent anywhere.
export default function CallBreakScore({ lang = "en" }: { lang?: "en" | "hi" }) {
  const t = TEXT[lang];
  const [names, setNames] = useState(["", "", "", ""]);
  const [cells, setCells] = useState<Cell[][]>(() => {
    const c = empty();
    c[0] = [["3", "4"], ["4", "3"], ["2", "2"], ["3", "4"]].map(([call, won]) => ({ call, won }));
    return c;
  });
  const label = (p: number) => names[p].trim() || t.player(p);
  const set = (r: number, p: number, k: keyof Cell, v: string) =>
    setCells((prev) => prev.map((row, i) => (i === r ? row.map((c, j) => (j === p ? { ...c, [k]: v } : c)) : row)));
  const totals = PLAYERS.map((p) => cells.reduce((sum, row) => sum + (tenths(row[p]) ?? 0), 0));
  const played = cells.some((row) => row.some((c) => tenths(c) !== null));
  const best = Math.max(...totals);
  const box = "w-full min-w-0 h-10 rounded-md bg-slate-950 border border-slate-700 text-white text-base px-1";

  return (
    <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4 sm:p-6 space-y-5">
      <p className="text-sm text-slate-400">{t.help}</p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {PLAYERS.map((p) => (
          <input key={p} value={names[p]} maxLength={14} placeholder={t.player(p)} aria-label={t.name(p)} onChange={(e) => setNames(names.map((n, i) => (i === p ? e.target.value : n)))} className={`${box} px-3`} />
        ))}
      </div>
      {ROUNDS.map((r) => {
        const row = cells[r];
        const sum = row.reduce((s, c) => s + Number(c.won || 0), 0);
        return (
          <fieldset key={r} className="border-t border-slate-800 pt-3">
            <legend className="font-semibold text-amber-300 pr-3">{t.round(r)}</legend>
            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
              {[0, 1].map((c) => (
                <div key={`h${c}`} aria-hidden="true" className={`${c ? "hidden sm:grid" : "grid"} grid-cols-[minmax(0,1fr)_4.25rem_4.25rem_3rem] gap-2 text-xs text-slate-400`}>
                  <span /><span className="px-1">{t.call}</span><span className="px-1">{t.won}</span><span className="text-right">{t.score}</span>
                </div>
              ))}
              {PLAYERS.map((p) => {
                const s = tenths(row[p]);
                return (
                  <div key={p} className="grid grid-cols-[minmax(0,1fr)_4.25rem_4.25rem_3rem] items-center gap-2 text-sm">
                    <span className="truncate text-white">{label(p)}</span>
                    {(["call", "won"] as const).map((k) => (
                      <select key={k} value={row[p][k]} data-cell={`${r}-${p}-${k}`} aria-label={`${t.round(r)}, ${label(p)}, ${t[k]}`} onChange={(e) => set(r, p, k, e.target.value)} className={box}>
                        <option value="">{t[k]}</option>
                        {Array.from({ length: k === "call" ? 13 : 14 }, (_, i) => String(k === "call" ? i + 1 : i)).map((n) => <option key={n} value={n}>{n}</option>)}
                      </select>
                    ))}
                    <span className="text-right font-semibold tabular-nums text-white" aria-label={t.score}>{s === null ? "–" : show(s)}</span>
                  </div>
                );
              })}
            </div>
            {row.every((c) => c.won) && sum !== 13 && <p role="status" className="text-sm text-amber-300 mt-2">{t.check(sum)}</p>}
          </fieldset>
        );
      })}
      <div aria-live="polite" data-totals className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 space-y-2">
        <p className="font-semibold text-amber-300">{t.total}</p>
        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {PLAYERS.map((p) => (
            <div key={p}><dt className="text-sm truncate">{label(p)}</dt><dd className="text-xl font-bold text-white tabular-nums">{show(totals[p])}</dd></div>
          ))}
        </dl>
        {played && <p className="text-sm">{t.lead(PLAYERS.filter((p) => totals[p] === best).map(label).join(", "))}</p>}
      </div>
      <button type="button" onClick={() => setCells(empty())} className="text-sm text-amber-400 underline">{t.clear}</button>
    </div>
  );
}
