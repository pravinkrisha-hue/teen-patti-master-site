import React from "react";
import Link from "next/link";
import PlayingCard, { type Card } from "@/app/components/PlayingCard";
import { updatedMonth } from "./pageInfo";

const SLUG = "pure-sequence-rummy";

const faqs = [
  {
    q: "What is a pure sequence in rummy?",
    a: "A pure sequence is three or more consecutive cards of the same suit with no joker, such as 5♥ 6♥ 7♥ or 9♠ 10♠ J♠ Q♠. Every valid declaration in 13 card rummy needs at least one.",
  },
  {
    q: "Pure sequence kya hai?",
    a: "Pure sequence ek hi suit ke teen ya zyada lagatar cards hote hain, bina joker ke, jaise 5♥ 6♥ 7♥. Rummy mein declare karne ke liye kam se kam ek pure sequence zaroori hai.",
  },
  {
    q: "What is the difference between a pure and an impure sequence?",
    a: "Both are consecutive cards of the same suit. A pure sequence uses only natural cards, while an impure sequence uses a wild or printed joker in place of a missing card, such as 8♠ 9♠ joker J♠.",
  },
  {
    q: "Can a joker be part of a pure sequence?",
    a: "Yes, when the joker is used as its natural card. If the wild joker for the deal is the 5, then 4♥ 5♥ 6♥ is still a pure sequence because the 5♥ sits in its own place.",
  },
  {
    q: "What happens if I declare without a pure sequence?",
    a: "Declaring without a pure sequence is a wrong show, and it costs the full 80 points for that deal. Check that one of your sequences is pure before you declare.",
  },
];

const examples: { cards: Card[]; type: string; valid: boolean; why: string }[] = [
  { cards: [["5", "♥"], ["6", "♥"], ["7", "♥"]], type: "Pure sequence", valid: true, why: "Three in a row, same suit, no joker" },
  { cards: [["9", "♠"], ["10", "♠"], ["J", "♠"], ["Q", "♠"]], type: "Pure sequence", valid: true, why: "Four in a row, same suit, no joker" },
  { cards: [["Q", "♥"], ["K", "♥"], ["A", "♥"]], type: "Pure sequence (Ace high)", valid: true, why: "Ace can sit above the King" },
  { cards: [["8", "♠"], ["9", "♠"], ["", "J"], ["J", "♠"]], type: "Impure sequence", valid: true, why: "Joker stands in for the 10♠" },
  { cards: [["7", "♣"], ["7", "♦"], ["7", "♥"]], type: "Set", valid: true, why: "Same rank, different suits" },
  { cards: [["5", "♥"], ["6", "♠"], ["7", "♥"]], type: "Mixed suits", valid: false, why: "A sequence must be one suit" },
  { cards: [["K", "♦"], ["A", "♦"], ["2", "♦"]], type: "Wrap-around", valid: false, why: "A sequence cannot run K-A-2" },
  { cards: [["3", "♣"], ["4", "♣"], ["6", "♣"]], type: "Gap without joker", valid: false, why: "The 5♣ is missing and nothing fills it" },
];

const winningHand: { label: string; cards: Card[]; note: string }[] = [
  { label: "Pure sequence", cards: [["4", "♥"], ["5", "♥"], ["6", "♥"], ["7", "♥"]], note: "4 cards, no joker" },
  { label: "Impure sequence", cards: [["9", "♠"], ["", "J"], ["J", "♠"]], note: "3 cards, joker in place of 10♠" },
  { label: "Set", cards: [["8", "♣"], ["8", "♦"], ["8", "♠"]], note: "3 cards, three different suits" },
  { label: "Set", cards: [["Q", "♣"], ["Q", "♦"], ["Q", "♥"]], note: "3 cards, three different suits" },
];

const th = "p-3 text-left text-xs uppercase tracking-wider text-amber-300 font-semibold";

function CardRow({ cards, id }: { cards: Card[]; id: string }) {
  return (
    <span className="inline-flex gap-1.5">
      {cards.map(([rank, suit], i) => (
        <PlayingCard key={`${id}-${i}`} rank={rank} suit={suit} small />
      ))}
    </span>
  );
}

export default function PureSequenceRummy() {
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
          Pure Sequence in Rummy: Rules, Examples and Pure vs Impure
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          The pure sequence is the one group every 13 card rummy hand must have. This guide shows what counts as pure, how it
          differs from an impure sequence, how jokers and Aces work, and a full winning hand split into its groups, all with
          card pictures.
        </p>
        <p className="text-sm">Hindi में पढ़ें:{" "}<Link href="/blog/pure-sequence-rummy-hindi" hrefLang="hi-IN" className="text-amber-400 underline">Pure sequence क्या है (हिंदी गाइड)</Link></p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">Short answer</h2>
        <p>
          A <strong className="text-white">pure sequence is three or more consecutive cards of the same suit with no joker</strong>,
          such as 5♥ 6♥ 7♥. To declare in 13 card rummy you need at least two sequences, and at least one of them must be
          pure. The rest of your cards can be sequences or sets.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">What is a pure sequence?</h2>
        <p>
          A pure sequence is a run of cards in order, all from one suit, made only with natural cards. It needs at least three
          cards and can be longer. Both of these are pure:
        </p>
        <div className="flex flex-wrap gap-6">
          <CardRow id="pure-a" cards={[["5", "♥"], ["6", "♥"], ["7", "♥"]]} />
          <CardRow id="pure-b" cards={[["9", "♠"], ["10", "♠"], ["J", "♠"], ["Q", "♠"]]} />
        </div>
        <p>
          In Hindi, people often ask &quot;pure sequence kya hai?&quot; The answer is simple: ek hi suit ke lagatar cards, bina
          joker ke. For the complete game rules, see our{" "}
          <Link href="/blog/how-to-play-rummy" className="text-amber-400 underline">how to play rummy guide</Link>.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Pure vs impure sequence: valid and not valid groups</h2>
        <p>
          An <strong className="text-white">impure sequence</strong> is also consecutive cards of one suit, but a joker (the
          wild joker for the deal or a printed joker) fills in for a missing card. A <strong className="text-white">set</strong>{" "}
          is three or four cards of the same rank in different suits. Here is how common groups check out:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[620px]">
            <thead className="bg-slate-900/80">
              <tr><th className={th}>Cards</th><th className={th}>Group</th><th className={th}>Valid?</th><th className={th}>Why</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {examples.map((e, i) => (
                <tr key={`ex-${i}`}>
                  <td className="p-3"><CardRow id={`ex-${i}`} cards={e.cards} /></td>
                  <td className="p-3 text-white">{e.type}</td>
                  <td className={`p-3 font-bold ${e.valid ? "text-emerald-400" : "text-rose-400"}`}>{e.valid ? "Yes" : "No"}</td>
                  <td className="p-3">{e.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Why the pure sequence is compulsory</h2>
        <p>
          The rule for a valid declaration is fixed: <strong className="text-white">at least two sequences, at least one of
          them pure</strong>, with every other card in a sequence or a set. Two impure sequences plus sets are not enough,
          however neat the rest of the hand looks.
        </p>
        <p>
          Declaring without a pure sequence is a <strong className="text-white">wrong show</strong>, which costs the full 80
          points for that deal. The pure sequence also helps your score when someone else declares first: cards in valid
          groups are not counted, while loose cards add up (A, K, Q and J count 10 each, number cards count face value, and
          jokers count 0).
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Jokers and the pure sequence</h2>
        <p>
          A joker cannot replace a missing card in a pure sequence. Once a joker stands in for another card, the run becomes
          impure. There is one useful exception: a wild joker card <strong className="text-white">used as its natural
          card</strong> keeps the sequence pure.
        </p>
        <p>For example, if the wild joker for the deal is the 5, this run is still pure because the 5♥ sits in its own place:</p>
        <CardRow id="wild-natural" cards={[["4", "♥"], ["5", "♥"], ["6", "♥"]]} />
        <p>
          Any time a joker fills a gap instead, as in 8♠ 9♠ joker J♠, treat that group as your impure sequence and keep
          building a separate pure one.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Ace rules in a sequence</h2>
        <p>
          The Ace can be low or high. A-2-3 and Q-K-A of the same suit are both valid sequences, and both are pure when no
          joker is used. A sequence cannot wrap around, so K-A-2 is not a sequence.
        </p>
        <div className="flex flex-wrap gap-6">
          <CardRow id="ace-low" cards={[["A", "♣"], ["2", "♣"], ["3", "♣"]]} />
          <CardRow id="ace-high" cards={[["Q", "♦"], ["K", "♦"], ["A", "♦"]]} />
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Example: a full 13-card winning hand</h2>
        <p>
          This hand is ready to declare. It has two sequences (one pure, one impure) and two sets: 4 + 3 + 3 + 3 = 13 cards.
          The player discards the 14th card and declares.
        </p>
        <div className="space-y-3">
          {winningHand.map((g, i) => (
            <div key={`hand-${i}`} className="flex flex-wrap items-center gap-4 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
              <strong className="text-white w-36">{g.label}</strong>
              <CardRow id={`hand-${i}`} cards={g.cards} />
              <span className="text-sm text-slate-400">{g.note}</span>
            </div>
          ))}
        </div>
        <p>
          Take away the 4♥ to 7♥ run and the same hand cannot be declared, even with every other group in place. That is why
          the pure sequence comes first.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">How to build your pure sequence early</h2>
        <ol className="space-y-2 list-decimal pl-6">
          <li><strong className="text-white">Sort by suit as soon as cards are dealt.</strong> Look for two connected cards of one suit, such as 6♠ 7♠, or a one-gap pair such as 6♠ 8♠.</li>
          <li><strong className="text-white">Prefer open-ended pairs.</strong> 6♠ 7♠ can finish with a 5♠ or an 8♠, so it has two ways to complete.</li>
          <li><strong className="text-white">Keep middle cards.</strong> 5, 6 and 7 fit more runs than Aces and Kings.</li>
          <li><strong className="text-white">Save jokers for the impure sequence and sets.</strong> Build the pure run with natural cards.</li>
          <li><strong className="text-white">Watch the open pile.</strong> The card you need may already be on top.</li>
          <li><strong className="text-white">Check before you declare.</strong> Confirm one group is pure and every card is placed.</li>
        </ol>
        <p>
          More strategy is in our <Link href="/blog/how-to-win-rummy" className="text-amber-400 underline">how to win at rummy tips</Link>.
          The same sequence rule applies across formats, including{" "}
          <Link href="/blog/pool-rummy" className="text-amber-400 underline">Pool Rummy</Link>. Curious how rummy compares
          with 3-card games? Read <Link href="/blog/teen-patti-master-vs-rummy" className="text-amber-400 underline">Teen Patti vs Rummy</Link>.
          Apps can differ on small details, so check the table&apos;s rules screen, and practice on free tables first.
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

      <p className="text-sm text-slate-400 border-t border-slate-800 pt-6">
        <strong className="text-white">18+ only.</strong> Play responsibly: set a budget before you start and enjoy the game
        at your own pace.
      </p>
    </article>
  );
}
