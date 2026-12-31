"use client";

import { useState } from "react";

const TEXT = {
  en: { label: "Current stake (chips)", head: ["Your move", "If you are blind", "If you are seen"], bet: "Bet to stay in", show: "Show, when two players are left", to: "to", seenShow: (n: number) => `${n}, if the other player is seen`, note: "Classic limits. App tables can set their own, so check the rules screen." },
  hi: { label: "मौजूदा stake (chips)", head: ["आपकी चाल", "आप blind हैं", "आप seen हैं"], bet: "बने रहने की bet", show: "Show, जब दो खिलाड़ी बचें", to: "से", seenShow: (n: number) => `${n}, अगर सामने वाला भी seen हो`, note: "ये classic नियम की सीमाएँ हैं। App की table अपनी सीमा रख सकती है, इसलिए rules screen देखें।" },
};

// Smallest and largest blind and seen bets for any current stake (Pagat's classic limits).
export default function BlindSeenCalculator({ lang = "en" }: { lang?: "en" | "hi" }) {
  const t = TEXT[lang];
  const [raw, setRaw] = useState("10");
  const s = Math.min(1000000, Math.max(1, Math.floor(Number(raw)) || 1));
  return (
    <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4">
      <label className="block space-y-2 text-sm">
        <span className="font-semibold text-white">{t.label}</span>
        <input type="number" inputMode="numeric" min={1} max={1000000} value={raw} onChange={(e) => setRaw(e.target.value)} className="block w-40 bg-slate-950 border border-slate-700 rounded-lg px-3 py-2.5 text-white text-base" />
      </label>
      <div className="overflow-x-auto" role="status">
        <table className="w-full text-sm">
          <thead><tr>{t.head.map((h) => <th key={h} className="p-2 text-left text-amber-300 font-semibold">{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-slate-800">
            <tr><td className="p-2">{t.bet}</td><td className="p-2 font-bold text-white">{s} {t.to} {s * 2}</td><td className="p-2 font-bold text-white">{s * 2} {t.to} {s * 4}</td></tr>
            <tr><td className="p-2">{t.show}</td><td className="p-2 font-bold text-white">{s}</td><td className="p-2 font-bold text-white">{t.seenShow(s * 2)}</td></tr>
          </tbody>
        </table>
      </div>
      <p className="text-xs text-slate-400">{t.note}</p>
    </div>
  );
}
