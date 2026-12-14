import React from "react";
import Link from "next/link";
import { updatedMonth } from "./pageInfo";

const SLUG = "rummy-terms";

const faqs = [
  {
    q: "Is a set the same as a sequence?",
    a: "No. A sequence is consecutive cards of one suit, such as 5♥ 6♥ 7♥. A set is cards of one rank in different suits, such as Q♣ Q♦ Q♥. Both are valid groups in 13 card rummy, and you need at least two sequences, one of them pure, to declare.",
  },
  {
    q: "Can a joker make a pure sequence?",
    a: "No. A joker can complete an impure sequence or a set, but it can never complete a pure sequence. Your pure sequence must be made from natural cards only.",
  },
  {
    q: "What is the difference between a first drop and a middle drop?",
    a: "The timing. A first drop happens before your first draw and costs 20 points. A middle drop happens after you have drawn and costs 40 points. In 201 pool the costs are 25 and 50 points.",
  },
  {
    q: "What is a wrong show?",
    a: "A declaration that does not meet the rules, such as declaring without a pure sequence. It counts as a full 80-point loss for that deal, so check every group before you declare.",
  },
  {
    q: "What is the difference between the closed deck and the open deck?",
    a: "The closed deck is the face-down stack of undealt cards. The open deck, also called the discard pile, is the face-up pile where discarded cards go. On your turn you can draw from either one.",
  },
];

const cardsAndGroups: [string, string][] = [
  ["Sequence", "Three or more consecutive cards of the same suit, such as 5♥ 6♥ 7♥. An Ace can be low (A-2-3) or high (Q-K-A), but a sequence cannot wrap around, so K-A-2 is not valid."],
  ["Pure sequence", "A sequence with no joker in it. A valid declaration needs at least one pure sequence."],
  ["Impure sequence", "A sequence where a joker stands in for a missing card, such as 8♠ 9♠ joker J♠."],
  ["Set", "Three or four cards of the same rank in different suits, such as Q♣ Q♦ Q♥. A joker can complete a set."],
  ["Meld", "Another word for a valid group in your hand, which is either a sequence or a set."],
  ["Wild joker", "One card chosen at random at the start of the deal and shown face up. Every card of that rank is wild for that deal."],
  ["Printed joker", "A joker card printed in the deck. It is wild, but it can never complete a pure sequence."],
];

const pilesAndTurns: [string, string][] = [
  ["Closed deck", "The face-down stack of cards that were not dealt. On your turn you can draw from it."],
  ["Open deck (discard pile)", "The face-up pile where discarded cards go. On your turn you can draw the top card from it."],
  ["Draw", "Taking one card on your turn, either from the closed deck or the top of the open deck."],
  ["Discard", "Placing one card face up on the open deck. After your discard you hold 13 cards again."],
];

const endingDeal: [string, string][] = [
  ["Deal", "One round of play, from dealing the cards to scoring the hand. Points rummy has one deal, while pool and deals rummy use several."],
  ["Declare", "Announcing that every card fits a valid group. The hand is checked and the deal is scored."],
  ["Wrong show", "A declaration that is not valid, such as declaring with no pure sequence. It scores the full 80 points."],
  ["Drop", "Leaving a deal before it ends and paying drop points instead of playing it out."],
  ["First drop", "Leaving before your first draw. It costs 20 points, or 25 in 201 pool."],
  ["Middle drop", "Leaving after your first draw. It costs 40 points, or 50 in 201 pool."],
  ["Points", "The value of cards not in a valid group, counted when someone declares. A, K, Q and J are 10 each, number cards are face value, and jokers are 0. The winner scores 0, and the most a player can score in one deal is 80."],
  ["Pool", "In pool rummy, the game runs over many deals and points add up. A player is out at 101 or 201 points, and the last player left wins the pool."],
];

const th = "p-3 text-left text-xs uppercase tracking-wider text-amber-300 font-semibold";

export default function RummyTerms() {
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
          Rummy Terms Glossary: Sequence, Set, Drop and Declare Explained
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          Rummy has its own vocabulary, and a few words decide how a deal is played and scored. This glossary gives one short,
          plain definition for each term you will hear at a 13 card rummy table, from sequence and set to drop and pool.
          New to the game? Start with the{" "}
          <Link href="/blog/how-to-play-rummy" className="text-amber-400 underline">13 card rummy rules guide</Link>, then come
          back here as a reference.
        </p>
        <p className="text-sm">
          Hindi में पढ़ें:{" "}
          <Link href="/blog/rummy-terms-hindi" hrefLang="hi-IN" className="text-amber-400 underline">
            Rummy के शब्द (हिंदी गाइड)
          </Link>
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">Short answer</h2>
        <p>
          Rummy terms describe three things: the <strong className="text-white">groups</strong> you build from your cards, the{" "}
          <strong className="text-white">piles</strong> you draw and discard from, and how a{" "}
          <strong className="text-white">deal</strong> ends and is scored. If you learn sequence, set, pure sequence and declare
          first, the rest of the vocabulary will follow.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Cards and groups</h2>
        <p>
          Every winning hand is made of sequences and sets, with jokers filling gaps where allowed. Learn these terms first.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[480px]">
            <thead className="bg-slate-900/80">
              <tr><th className={th}>Term</th><th className={th}>Meaning</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {cardsAndGroups.map(([t, d]) => (
                <tr key={t}><td className="p-3 font-semibold text-white">{t}</td><td className="p-3">{d}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          The pure sequence is the one term that every valid hand needs. For a full walk-through, read the{" "}
          <Link href="/blog/pure-sequence-rummy" className="text-amber-400 underline">pure sequence guide</Link>.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Piles and turns</h2>
        <p>
          On each turn you take one card and give one card back. These terms describe where those cards come from and go.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[480px]">
            <thead className="bg-slate-900/80">
              <tr><th className={th}>Term</th><th className={th}>Meaning</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {pilesAndTurns.map(([t, d]) => (
                <tr key={t}><td className="p-3 font-semibold text-white">{t}</td><td className="p-3">{d}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Ending a deal and scoring</h2>
        <p>
          These terms decide how a deal finishes, what a player scores, and when a player leaves the table. Jokers score 0
          points when they are counted, so the value of a hand depends on the cards that are left ungrouped.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[480px]">
            <thead className="bg-slate-900/80">
              <tr><th className={th}>Term</th><th className={th}>Meaning</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {endingDeal.map(([t, d]) => (
                <tr key={t}><td className="p-3 font-semibold text-white">{t}</td><td className="p-3">{d}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Points, drops and pools all come together in scoring. For a step-by-step example, see the{" "}
          <Link href="/blog/rummy-points-calculation" className="text-amber-400 underline">rummy points calculation guide</Link>,
          and for the pool format, the{" "}
          <Link href="/blog/pool-rummy" className="text-amber-400 underline">pool rummy rules</Link>. For the one-deal format, open the <Link href="/blog/points-rummy" className="text-amber-400 underline">points rummy guide</Link>.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Jokers in one place</h2>
        <p>
          Jokers are the most common source of confusion. A wild joker is chosen at the start of each deal, and printed jokers
          are always wild. Both can stand in for other cards in impure sequences and sets, but neither can complete a pure
          sequence. For the full list of cases, read the{" "}
          <Link href="/blog/rummy-joker-rules" className="text-amber-400 underline">rummy joker rules</Link>.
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
