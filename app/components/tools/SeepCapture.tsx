"use client";

import { useState } from "react";
import { bestCapture } from "./seepMath";

const NAMES = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
const name = (v: number) => NAMES[v - 1];
const TEXT = {
  en: {
    floor: "Loose cards on the floor (tap to add, up to 8)", play: "The card you play", clear: "Clear the floor", empty: "No cards on the floor yet.", remove: (c: string) => `Remove ${c}`, add: (c: string) => `Add ${c}`,
    none: (c: string) => `Your ${c} takes nothing. It stays on the floor, unless you use it in a house.`,
    take: (c: string, g: string) => `Your ${c} takes ${g}.`, sweep: "The floor is empty: that is a sweep!", left: (c: string) => `Left on the floor: ${c}.`,
    note: "Shows the biggest capture from loose cards. If two groups share a card, you choose which group to take.",
  },
  hi: {
    floor: "मेज़ के खुले पत्ते (जोड़ने के लिए दबाएँ, ज़्यादा से ज़्यादा 8)", play: "आप कौन सा पत्ता चल रहे हैं", clear: "मेज़ खाली करें", empty: "मेज़ पर अभी कोई पत्ता नहीं है।", remove: (c: string) => `${c} हटाएँ`, add: (c: string) => `${c} जोड़ें`,
    none: (c: string) => `आपका ${c} कुछ नहीं उठाता। वह मेज़ पर रहेगा, जब तक आप उसे घर में न लगाएँ।`,
    take: (c: string, g: string) => `आपका ${c} उठाता है: ${g}।`, sweep: "मेज़ साफ: यह सीप है!", left: (c: string) => `मेज़ पर बचे: ${c}।`,
    note: "यहाँ खुले पत्तों से सबसे बड़ी उठान दिखती है। दो जोड़ में एक ही पत्ता आ रहा हो तो आप चुनते हैं कि कौन सा जोड़ उठाना है।",
  },
};

export default function SeepCapture({ lang = "en" }: { lang?: "en" | "hi" }) {
  const t = TEXT[lang];
  const [floor, setFloor] = useState([1, 3, 5, 7, 8]);
  const [play, setPlay] = useState(12);
  const groups = bestCapture(floor, play);
  const left = [...floor];
  groups.flat().forEach((v) => left.splice(left.indexOf(v), 1));
  const btn = "min-w-10 h-11 px-2 rounded-lg border font-bold";
  return (
    <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-5">
      <div className="space-y-2">
        <p className="text-sm font-semibold text-white">{t.floor}</p>
        <div className="flex flex-wrap gap-2">
          {NAMES.map((n, i) => <button key={n} type="button" aria-label={t.add(n)} disabled={floor.length >= 8} onClick={() => setFloor([...floor, i + 1])} className={`${btn} border-slate-700 bg-slate-950 text-white disabled:opacity-40`}>{n}</button>)}
        </div>
        <div className="flex flex-wrap items-center gap-2 min-h-11">
          {floor.map((v, i) => <button key={i} type="button" aria-label={t.remove(name(v))} onClick={() => setFloor(floor.filter((_, j) => j !== i))} className={`${btn} border-slate-300 bg-white text-slate-900`}>{name(v)} ×</button>)}
          {floor.length ? <button type="button" onClick={() => setFloor([])} className="h-11 px-2 text-sm text-amber-400 underline">{t.clear}</button> : <span className="text-sm text-slate-400">{t.empty}</span>}
        </div>
      </div>
      <div className="space-y-2">
        <p className="text-sm font-semibold text-white">{t.play}</p>
        <div className="flex flex-wrap gap-2">
          {NAMES.map((n, i) => <button key={n} type="button" aria-pressed={play === i + 1} onClick={() => setPlay(i + 1)} className={`${btn} ${play === i + 1 ? "border-amber-400 bg-amber-500 text-slate-950" : "border-slate-700 bg-slate-950 text-white"}`}>{n}</button>)}
        </div>
      </div>
      <p role="status" className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4">
        {groups.length ? <><strong className="text-amber-300">{t.take(name(play), groups.map((g) => g.map(name).join(" + ")).join(", "))}</strong> {left.length ? t.left(left.map(name).join(", ")) : t.sweep}</> : t.none(name(play))}
      </p>
      <p className="text-xs text-slate-400">{t.note}</p>
    </div>
  );
}
