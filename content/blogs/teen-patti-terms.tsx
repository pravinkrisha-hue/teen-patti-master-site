import React from "react";
import Link from "next/link";
import { updatedMonth } from "./pageInfo";

const SLUG = "teen-patti-terms";

const faqs = [
  {
    q: "What is a boot in Teen Patti?",
    a: "The boot is the fixed amount every player puts into the pot before the deal. The table's boot sets the stakes, and it also sets the table's pot limit.",
  },
  {
    q: "What is the difference between blind and seen in Teen Patti?",
    a: "Blind means you play without looking at your cards. Seen, also called chaal, means you have looked at your cards first. A seen bet costs at least twice the blind bet, so a blind bet costs half of a seen player's bet.",
  },
  {
    q: "What does pack mean in Teen Patti?",
    a: "Packing means folding. You leave the hand and give up the chips you have already put in.",
  },
  {
    q: "What is a side show in Teen Patti?",
    a: "A seen player can ask the seen player sitting just before them for a side show. If that player accepts, the two compare cards privately. The weaker hand folds and the stronger hand stays in. The other player may refuse the request.",
  },
  {
    q: "Which hand is the strongest in Teen Patti?",
    a: "A trail (three cards of the same rank) is the strongest. The order from highest to lowest is trail, pure sequence, sequence, colour, pair and high card.",
  },
];

const betting: [string, string][] = [
  ["Boot", "The fixed amount every player puts into the pot before the deal. The table's boot sets the stakes."],
  ["Blind", "Playing without looking at your cards. A blind bet costs half of a seen player's bet."],
  ["Seen / Chaal", "Playing after you have looked at your cards. A seen bet costs at least twice the blind bet."],
  ["Pack", "Folding. You leave the hand and give up the chips you have already put in."],
  ["Pot", "The shared chips in the middle of the table. The winning hand takes the pot."],
  ["Pot limit", "The maximum pot, set by the table's boot value. When bets reach it, betting stops, all remaining players show, and the strongest hand wins."],
  ["Show", "When only two players are left, one can ask for a show. Both reveal their cards and the stronger hand wins the pot."],
  ["Side show", "A private comparison between two seen players. If accepted, the weaker hand folds and the stronger hand stays in. The other player may refuse."],
];

const hands: [string, string, string][] = [
  ["1", "Trail (Trio, Set)", "Three cards of the same rank, such as three Aces."],
  ["2", "Pure sequence", "Three consecutive cards of the same suit, such as Q, K and A of clubs."],
  ["3", "Sequence", "Three consecutive cards in mixed suits."],
  ["4", "Colour", "Three cards of the same suit that are not in sequence."],
  ["5", "Pair", "Two cards of the same rank plus one other card."],
  ["6", "High card", "Three cards with no matching rank, suit or run. The highest single card stands out."],
];

const th = "p-3 text-left text-xs uppercase tracking-wider text-amber-300 font-semibold";

export default function TeenPattiTerms() {
  return (
    <article className="max-w-4xl mx-auto py-6 text-slate-300 font-sans leading-relaxed space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }),
        }}
      />

      <header className="space-y-5 border-b border-slate-800 pb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
          Glossary • Updated {updatedMonth(SLUG)}
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          Teen Patti Terms Explained: Boot, Blind, Chaal, Pack, Show and Hand Rankings
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          Every Teen Patti table uses the same short list of words. This glossary explains each one in plain language,
          from boot and blind to side show and pot limit, and then lists the hand rankings from trail to high card. New to
          the game? Start with the{" "}
          <Link href="/blog/teen-patti-master-game" className="text-amber-400 underline">Teen Patti Master guide</Link>.
        </p>
        <p className="text-sm">
          Hindi में पढ़ें:{" "}
          <Link href="/blog/teen-patti-terms-hindi" hrefLang="hi-IN" className="text-amber-400 underline">Teen Patti के शब्द (हिंदी गाइड)</Link>
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">Short answer</h2>
        <p>
          Teen Patti terms cover three things: how chips go into the pot (<strong className="text-white">boot, blind, seen</strong>),
          how a player leaves or compares hands (<strong className="text-white">pack, show, side show</strong>), and how hands
          rank, from <strong className="text-white">trail</strong> at the top to <strong className="text-white">high card</strong> at
          the bottom. If your app&apos;s rules screen words something differently, follow the table you are playing at.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Betting and table terms</h2>
        <p>
          These words describe how chips enter the pot and how a player leaves the hand.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[520px]">
            <thead className="bg-slate-900/80">
              <tr><th className={th}>Term</th><th className={th}>Meaning</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {betting.map(([t, d]) => (
                <tr key={t}><td className="p-3 font-semibold text-white whitespace-nowrap">{t}</td><td className="p-3">{d}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Blind and seen are the terms that shape most early decisions. You can read more about the trade-off in our{" "}
          <Link href="/blog/teen-patti-blind-vs-seen" className="text-amber-400 underline">blind vs seen guide</Link>, and
          the side show rules in{" "}
          <Link href="/blog/teen-patti-side-show" className="text-amber-400 underline">the side show explainer</Link>.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Hand ranking terms, from highest to lowest</h2>
        <p>
          A stronger hand always beats a weaker one. The order is trail, pure sequence, sequence, colour, pair and high card. See them as cards on the <Link href="/tools/hand-rankings-chart" className="text-amber-400 underline">hand rankings chart</Link>.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[520px]">
            <thead className="bg-slate-900/80">
              <tr><th className={th}>Rank</th><th className={th}>Term</th><th className={th}>What it means</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {hands.map(([r, t, d]) => (
                <tr key={t}>
                  <td className="p-3 font-semibold text-amber-300">{r}</td>
                  <td className="p-3 font-semibold text-white whitespace-nowrap">{t}</td>
                  <td className="p-3">{d}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h3 className="text-xl font-semibold text-white">How sequences are ranked</h3>
        <p>
          The top sequence is A, K, Q. Next comes A, 2, 3, then K, Q, J, and so on down to 4, 3, 2. K, A, 2 is not a
          sequence. A pure sequence follows the same run order, and the only difference is that all three cards share a suit.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">The terms in the order you will hear them</h2>
        <p>
          A typical hand uses the words in roughly this order:
        </p>
        <ol className="space-y-2 list-decimal pl-6">
          <li><strong className="text-white">Boot:</strong> every player puts the boot into the pot before the deal.</li>
          <li><strong className="text-white">Blind or seen:</strong> each player decides whether to bet without looking at the cards or after looking.</li>
          <li><strong className="text-white">Chaal:</strong> a seen player places a seen bet.</li>
          <li><strong className="text-white">Side show or pack:</strong> a seen player can ask for a side show, or fold by packing.</li>
          <li><strong className="text-white">Show:</strong> when two players remain, a show decides the pot.</li>
          <li><strong className="text-white">Pot limit:</strong> when bets reach the limit, all remaining players show and the strongest hand wins.</li>
        </ol>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Tips for learning the terms</h2>
        <ul className="space-y-2 list-disc pl-6">
          <li><strong className="text-white">Learn blind and seen first.</strong> The difference affects every early decision.</li>
          <li><strong className="text-white">Watch the hand rankings.</strong> Knowing that a pure sequence beats a sequence makes a show easier to follow.</li>
          <li><strong className="text-white">Read the variation rules.</strong> Muflis and AK47 change which hands win, so check the{" "}
            <Link href="/blog/teen-patti-variations" className="text-amber-400 underline">Teen Patti variations guide</Link>{" "}
            before you sit down.
          </li>
        </ul>
        <p>
          Once the words feel familiar, try the{" "}
          <Link href="/tools/teen-patti-calculator" className="text-amber-400 underline">Teen Patti calculator</Link>{" "}
          to check hand values for yourself.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Frequently asked questions</h2>
        <div className="space-y-3">
          {faqs.map((f) => (
            <div key={f.q} className="bg-slate-900/60 p-5 rounded-xl border border-slate-800">
              <h3 className="font-semibold text-white mb-1">{f.q}</h3>
              <p className="text-sm text-slate-400">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <p className="text-xs text-slate-400">
        For players 18+ only. Set a budget before you play and take breaks. Read our{" "}
        <Link href="/responsible-gaming" className="text-amber-400 underline">Responsible Gaming</Link> page.
      </p>
    </article>
  );
}
