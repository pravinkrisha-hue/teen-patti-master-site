import React from "react";
import Link from "next/link";
import PlayingCard, { type Card } from "@/app/components/PlayingCard";
import { updatedMonth } from "./pageInfo";

const SLUG = "rummy-joker-rules";

const faqs = [
  {
    q: "What are the joker rules in rummy?",
    a: "The main joker rules in rummy: the wild joker rank is picked at the start of each deal, every card of that rank and every printed joker can replace a missing card in an impure sequence or a set, no joker can complete a pure sequence, and every joker counts 0 points.",
  },
  {
    q: "What is a wild joker in rummy?",
    a: "The wild joker is a rank chosen at random at the start of each deal. One card is drawn and placed face up, and every card of that rank becomes wild for that deal, in all four suits.",
  },
  {
    q: "What is the difference between a wild joker and a printed joker?",
    a: "A wild joker is a rank that becomes wild for the deal. A printed joker is a joker card printed in the deck. Both can stand in for a missing card in an impure sequence or a set, and neither can complete a pure sequence.",
  },
  {
    q: "Can a joker complete a pure sequence?",
    a: "No. A joker can make an impure sequence or a set, but it cannot complete a pure sequence. A wild card can sit inside a pure sequence only when it is used as its own natural card, such as 5♥ in 4♥ 5♥ 6♥ when 5 is the wild rank.",
  },
  {
    q: "How many points does a joker count?",
    a: "Jokers count 0 points, whether they are wild jokers or printed jokers. Other ungrouped cards still count, and the winner of the deal scores 0.",
  },
  {
    q: "Can I use a joker in a set?",
    a: "Yes. Q♣ Q♦ and a joker can form a set, with the joker standing in for the missing Queen of a third suit. Check the table's rules screen for any extra limits on your table.",
  },
];

const jokerTypes: [string, string, string][] = [
  ["Wild joker", "A rank chosen at the start of the deal. Every card of that rank is wild.", "Impure sequences and sets. Never to complete a pure sequence."],
  ["Printed joker", "A joker card printed in the deck.", "Impure sequences and sets. Never to complete a pure sequence."],
];

const groups: { cards: Card[]; group: string; valid: boolean; why: string }[] = [
  { cards: [["8", "♠"], ["9", "♠"], ["", "J"], ["J", "♠"]], group: "Impure sequence", valid: true, why: "The joker stands in for the 10♠" },
  { cards: [["Q", "♣"], ["Q", "♦"], ["", "J"]], group: "Set", valid: true, why: "The joker stands in for the missing third suit of Queen" },
  { cards: [["4", "♥"], ["5", "♥"], ["6", "♥"]], group: "Pure sequence (wild rank is 5)", valid: true, why: "The wild 5♥ is used as its own natural card, so the run stays pure" },
  { cards: [["5", "♥"], ["6", "♥"], ["", "J"]], group: "Pure sequence", valid: false, why: "The joker fills the 4♥ or 7♥ gap, so the run is impure, not pure" },
  { cards: [["5", "♥"], ["6", "♠"], ["", "J"]], group: "Mixed suits", valid: false, why: "The two natural cards are different suits, so no sequence forms" },
];

const tips = [
  "Build the pure sequence with natural cards first. A joker cannot complete it.",
  "Save jokers for impure sequences and sets, such as 8♠ 9♠ joker J♠.",
  "Look for wild-rank cards that fit in their own place. A 5♥ in a 4♥ 5♥ 6♥ run keeps the run pure and saves a joker.",
  "Check how many printed jokers the table uses on its rules screen, because apps can differ.",
  "Before you declare, confirm you have one pure sequence and that every card sits in a valid group.",
];

const th = "p-3 text-left text-xs uppercase tracking-wider text-amber-300 font-semibold";

const CardRow = ({ cards, id }: { cards: Card[]; id: string }) => (
  <span className="inline-flex flex-wrap gap-1.5">
    {cards.map(([rank, suit], i) => (
      <PlayingCard key={`${id}-${i}`} rank={rank} suit={suit} small />
    ))}
  </span>
);

export default function RummyJokerRules() {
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
          Rummy rules • Updated {updatedMonth(SLUG)}
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          Rummy Joker Rules: Wild vs Printed Joker Explained
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          Jokers are the most flexible cards in 13 card rummy, but they follow clear limits. This guide explains the two kinds
          of joker, how the wild joker is chosen, where a joker can and cannot be placed, and how jokers are scored. Each
          table uses card pictures, so you can check a group at a glance.
        </p>
        <p className="text-sm">Hindi में पढ़ें:{" "}<Link href="/blog/rummy-joker-rules-hindi" hrefLang="hi-IN" className="text-amber-400 underline">Rummy joker के नियम (हिंदी गाइड)</Link></p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">Joker rules in rummy: short answer</h2>
        <p>
          In 13 card rummy, the <strong className="text-white">wild joker</strong> is a rank chosen at the start of each
          deal, and every card of that rank becomes wild. A <strong className="text-white">printed joker</strong> is a joker
          card in the deck. Both can stand in for a missing card in an impure sequence or a set, but{" "}
          <strong className="text-white">neither can complete a pure sequence</strong>. Every joker counts 0 points.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Wild joker vs printed joker</h2>
        <p>
          Rummy uses two kinds of joker, and both act as wild cards. The difference is where they come from. If you are new to
          the rest of the game, the{" "}
          <Link href="/blog/how-to-play-rummy" className="text-amber-400 underline">13 card rummy rules guide</Link> covers
          the basics first.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[560px]">
            <thead className="bg-slate-900/80">
              <tr><th className={th}>Type</th><th className={th}>What it is</th><th className={th}>Where it can be used</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {jokerTypes.map(([t, w, u]) => (
                <tr key={t}>
                  <td className="p-3 font-semibold text-white">{t}</td>
                  <td className="p-3">{w}</td>
                  <td className="p-3">{u}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Because both work the same way in your groups, you can treat them alike when you build a hand. How many printed
          jokers a deck includes can differ between apps, so check the table&apos;s rules screen.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">How the wild joker is chosen</h2>
        <p>
          At the start of each deal, one card is drawn at random and placed face up. Its rank becomes the wild joker for that
          deal. The suit does not matter, so every card of that rank, in all four suits, is wild.
        </p>
        <p>
          Suppose the card turned up is 9♣. Then every 9 in the deck, including 9♠, 9♥, 9♦ and 9♣, is wild for this deal.
          A new deal starts with a new draw.
        </p>
        <CardRow id="wild-draw" cards={[["9", "♣"]]} />
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Where jokers can and cannot be used</h2>
        <p>
          A joker can take the place of any card in an impure sequence or a set. It can never complete a pure sequence. The
          table below checks common groups the way a declaration would:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[680px]">
            <thead className="bg-slate-900/80">
              <tr><th className={th}>Cards</th><th className={th}>Group</th><th className={th}>Valid?</th><th className={th}>Why</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {groups.map((g, i) => (
                <tr key={`g-${i}`}>
                  <td className="p-3"><CardRow id={`g-${i}`} cards={g.cards} /></td>
                  <td className="p-3 text-white">{g.group}</td>
                  <td className={`p-3 font-bold ${g.valid ? "text-emerald-400" : "text-rose-400"}`}>{g.valid ? "Yes" : "No"}</td>
                  <td className="p-3">{g.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          The rule to remember: a joker is allowed wherever a gap needs filling, except a pure sequence. If the natural cards
          already form a pure sequence, you do not need a joker there at all.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">The wild joker as its own natural card in a run</h2>
        <p>
          The wild joker can also appear as a natural card inside a sequence. If the wild rank is 5, then 4♥ 5♥ 6♥ is still a
          pure sequence, because the 5♥ sits in its own place in the run. It is not standing in for a missing card, so the run
          stays pure.
        </p>
        <CardRow id="natural-wild" cards={[["4", "♥"], ["5", "♥"], ["6", "♥"]]} />
        <p>
          The opposite case is an impure run. If a joker is placed in the 7♥ spot after 4♥ 5♥ 6♥, the joker is filling a gap,
          so the sequence becomes impure. The difference is whether the wild card is in its own place or filling someone else&apos;s.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Jokers count 0 points</h2>
        <p>
          Jokers count 0 points, whether they are wild jokers or printed jokers. Other cards that are left ungrouped at the end
          of a deal still count: A, K, Q and J are 10 points each, and number cards count their face value. The winner of the
          deal scores 0.
        </p>
        <p>
          A joker left in your hand adds nothing to your score, but it still needs a place in a group. A valid declaration
          arranges all 13 cards into sequences and sets. For the full scoring table, read our{" "}
          <Link href="/blog/rummy-points-calculation" className="text-amber-400 underline">rummy points calculation guide</Link>.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Tips for using jokers</h2>
        <ol className="space-y-2 list-decimal pl-6">
          {tips.map((t, i) => (
            <li key={`tip-${i}`}>{t}</li>
          ))}
        </ol>
        <p>
          For the full sequence rules, read our{" "}
          <Link href="/blog/pure-sequence-rummy" className="text-amber-400 underline">pure sequence guide</Link>, and for more
          strategy, see{" "}
          <Link href="/blog/how-to-win-rummy" className="text-amber-400 underline">how to win at rummy</Link>.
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
