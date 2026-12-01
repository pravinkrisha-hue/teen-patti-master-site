import React from "react";
import Link from "next/link";
import { updatedMonth } from "./pageInfo";

const SLUG = "teen-patti-faceoff-potluck-revolving-joker";

const faqs = [
  {
    q: "Are Faceoff, Potluck and Revolving Joker the classic Teen Patti rules?",
    a: "No. The classic game uses a 52-card deck with no jokers, and each player gets 3 cards. These three Octro variations change how the cards or the wild cards work, so they play differently from the classic game.",
  },
  {
    q: "Which cards are used in Faceoff?",
    a: "Faceoff uses only the 10, J, Q, K and A cards. Each player gets cards from this group, and the best 3-card hand wins.",
  },
  {
    q: "What does pack mean in Potluck?",
    a: "Packing means folding. You leave the hand. In Potluck you can pack, play blind or play seen, and only one bet value is collected, depending on whether you are blind or seen.",
  },
  {
    q: "Do the joker cards stay the same in Revolving Joker?",
    a: "No. The dealer opens joker cards at the start, for example A, 2 and 9, and can pull out new jokers during the game, for example 3, 7 and J. The wild cards change as the game goes on.",
  },
  {
    q: "Do these variations work the same in every app?",
    a: "Not necessarily. Rules differ by app, and this guide uses Octro's official rules page as its source. Open the table's rules screen before you play to confirm what that table uses.",
  },
];

const comparison: [string, string, string, string][] = [
  [
    "Faceoff",
    "Only the 10, J, Q, K and A cards are used",
    "Check the table's rules screen",
    "Best 3-card hand",
  ],
  [
    "Potluck",
    "One bet value is collected, based on blind or seen status",
    "Pack, play blind or play seen",
    "Best hand",
  ],
  [
    "Revolving Joker",
    "The dealer opens joker cards and pulls out new ones during the game",
    "Check the table's rules screen",
    "Check the table's rules screen",
  ],
];

const th = "p-3 text-left text-xs uppercase tracking-wider text-amber-300 font-semibold";

export default function TeenPattiFaceoffPotluckRevolvingJoker() {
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
          Variations • Updated {updatedMonth(SLUG)}
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          Teen Patti Faceoff, Potluck and Revolving Joker: Octro Variations Explained
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          Faceoff, Potluck and Revolving Joker are three variations of Teen Patti found in Octro&apos;s app. Each one
          changes a single part of the classic three-card game. This guide explains what Octro&apos;s official rules page
          says about each variation, with a comparison table at the end. For the full game overview, start with our{" "}
          <Link href="/blog/teen-patti-master-game" className="text-amber-400 underline">Teen Patti master game guide</Link>.
        </p>
        <p className="text-sm">
          हिंदी में पढ़ें:{" "}
          <Link href="/blog/teen-patti-faceoff-potluck-revolving-joker-hindi" hrefLang="hi-IN" className="text-amber-400 underline">
            Faceoff, Potluck और Revolving Joker (हिंदी गाइड)
          </Link>
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">Short answer</h2>
        <p>
          <strong className="text-white">Faceoff</strong> uses only the 10, J, Q, K and A cards, and the best 3-card hand
          wins. <strong className="text-white">Potluck</strong> lets you pack, play blind or play seen, and collects one
          bet value based on your status. <strong className="text-white">Revolving Joker</strong> changes the wild cards
          during the game, because the dealer pulls out new jokers as play goes on.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Faceoff: a game with five ranks</h2>
        <p>
          Faceoff limits the cards in play to five ranks: 10, J, Q, K and A. Every player gets cards from this group, and
          the best three-card hand wins. Because the ranks are limited, it helps to know which cards are in play before
          you look at your own hand.
        </p>
        <p>
          If you are new to the classic hand order and the words used at the table, read our{" "}
          <Link href="/blog/teen-patti-terms" className="text-amber-400 underline">Teen Patti terms guide</Link> first.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Potluck: pack, blind or seen</h2>
        <p>
          Potluck gives each player three choices: pack, play blind or play seen. Packing means folding, so you leave the
          hand. Playing blind means you bet without looking at your cards. Playing seen means you look first and then bet.
        </p>
        <p>
          The rule that sets Potluck apart is the bet. Only one bet value is collected, and which value applies depends on
          whether you are blind or seen. The best hand wins. To learn more about these two positions, see our{" "}
          <Link href="/blog/teen-patti-blind-vs-seen" className="text-amber-400 underline">blind vs seen guide</Link>.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Revolving Joker: wild cards that change</h2>
        <p>
          Revolving Joker uses joker cards, but the set of jokers is not fixed. The dealer opens joker cards at the start.
          In Octro&apos;s example, A, 2 and 9 become jokers. During the game, the dealer can pull out new jokers, such as 3,
          7 and J, so the wild cards change as play goes on.
        </p>
        <p>
          Because of this, the jokers you noticed at the start may not be the same later in the hand. Check the joker cards
          on the table each time before you decide what to play.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">How the three variations compare</h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[560px]">
            <thead className="bg-slate-900/80">
              <tr>
                <th className={th}>Variation</th>
                <th className={th}>What changes</th>
                <th className={th}>Player options</th>
                <th className={th}>Winner</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {comparison.map(([name, change, options, winner]) => (
                <tr key={name}>
                  <td className="p-3 font-semibold text-white">{name}</td>
                  <td className="p-3">{change}</td>
                  <td className="p-3">{options}</td>
                  <td className="p-3">{winner}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-white">Check the rules in your app</h2>
        <p>
          Rules differ by app. The details above come from Octro&apos;s official rules page, and other apps may set these
          variations differently. Before you sit at a table, open its rules screen and check the cards in play, the bet
          rules, the joker cards and how the winner is decided.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Where to go next</h2>
        <p>
          If you want to compare these with the other Teen Patti guides, our{" "}
          <Link href="/blog/teen-patti-variations" className="text-amber-400 underline">Teen Patti variations overview</Link>{" "}
          covers the wider set. For a quick look at hand values while you practise, the{" "}
          <Link href="/tools/teen-patti-calculator" className="text-amber-400 underline">Teen Patti calculator</Link> can help.
          Read the rules screen before your first hand, and play for fun.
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
        For players 18+ only. Set a budget and play for fun. Read our{" "}
        <Link href="/responsible-gaming" className="text-amber-400 underline">Responsible Gaming</Link> page.
      </p>
    </article>
  );
}
