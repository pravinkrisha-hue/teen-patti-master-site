import React from "react";
import Link from "next/link";
import RummyCalculator from "@/app/components/tools/RummyCalculator";
import { updatedMonth } from "./pageInfo";

const SLUG = "rummy-points-calculation";

const faqs = [
  {
    q: "Is an Ace 5 or 15 points in rummy?",
    a: "In 13 card Indian rummy an ungrouped Ace is 10 points, the same as a King, Queen or Jack. Other rummy games use their own values, so check the rules of the game you are playing.",
  },
  {
    q: "How do Rummy 500 points work?",
    a: "Rummy 500 is a different game. You score the cards you lay down in sets and runs, subtract the cards left in your hand, and play until someone reaches 500. In Indian rummy you only count the cards left ungrouped, and a low score is better.",
  },
  {
    q: "How are rummy points calculated?",
    a: "After a deal ends, the winner scores 0. Every other player adds up the cards that are not in a valid sequence or set: A, K, Q and J are 10 each, cards 2 to 10 count their face value, and jokers count 0. The total for one deal is capped at 80.",
  },
  {
    q: "Do jokers count in rummy points?",
    a: "Jokers count 0 points, so a joker left in your hand adds nothing to your total. This covers the wild joker for the deal and any printed jokers.",
  },
  {
    q: "What is the maximum number of points in one rummy deal?",
    a: "The most a player can score in one deal is 80 points. If the ungrouped cards add up to more than 80, the score stops at 80. A wrong show also scores 80.",
  },
  {
    q: "How many points does a drop cost in rummy?",
    a: "A first drop, made before your first draw, costs 20 points. A middle drop, made after your first draw, costs 40 points. These amounts are fixed and do not depend on the cards in your hand.",
  },
  {
    q: "What happens to my points if I have no pure sequence?",
    a: "On most tables, if you have no valid pure sequence when the deal ends, all your cards count, still capped at 80. Check the table's rules screen to confirm how your table scores this.",
  },
];

const cardValues: [string, string][] = [
  ["Ace, King, Queen, Jack", "10 points each"],
  ["Number cards 2 to 10", "Face value"],
  ["Jokers (wild and printed)", "0 points"],
  ["Winner of the deal", "0 points"],
  ["Maximum for one deal", "80 points"],
];

const dropsAndShows: [string, string][] = [
  ["First drop (before your first draw)", "20 points"],
  ["Middle drop (after your first draw)", "40 points"],
  ["Wrong show (for example, declaring with no pure sequence)", "80 points"],
];

const example1: [string, string, string][] = [
  ["K♠", "10", "10"],
  ["2♦", "2", "12"],
  ["J♥", "10", "22"],
  ["Q♥", "10", "32"],
];

const example2: [string, string, string][] = [
  ["K♠", "10", "10"],
  ["Q♦", "10", "20"],
  ["J♣", "10", "30"],
  ["10♥", "10", "40"],
  ["A♦", "10", "50"],
  ["K♥", "10", "60"],
  ["Q♣", "10", "70"],
  ["J♦", "10", "80"],
  ["9♥", "9", "89"],
  ["6♠", "6", "95"],
  ["4♦", "4", "99"],
  ["3♥", "3", "102"],
  ["2♣", "2", "104"],
];

const example3: [string, string, string][] = [
  ["Printed joker", "0", "0"],
  ["K♦", "10", "10"],
  ["4♠", "4", "14"],
  ["8♣", "8", "22"],
  ["2♥", "2", "24"],
  ["A♠", "10", "34"],
  ["J♣", "10", "44"],
];

const th = "p-3 text-left text-xs uppercase tracking-wider text-amber-300 font-semibold";

function CardTable({ rows, total, totalLabel }: { rows: [string, string, string][]; total: string; totalLabel: string }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-800">
      <table className="w-full text-sm min-w-[420px]">
        <thead className="bg-slate-900/80">
          <tr>
            <th className={th}>Ungrouped card</th>
            <th className={th}>Points</th>
            <th className={th}>Running total</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800">
          {rows.map(([c, p, r]) => (
            <tr key={c}>
              <td className="p-3 text-white">{c}</td>
              <td className="p-3">{p}</td>
              <td className="p-3">{r}</td>
            </tr>
          ))}
          <tr className="bg-slate-900/60">
            <td className="p-3 font-semibold text-white">{totalLabel}</td>
            <td className="p-3 font-semibold text-white" colSpan={2}>{total}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default function RummyPointsCalculation() {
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
          Rummy Points Calculation: Card Values, the 80 Cap and Worked Examples
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          When a rummy deal ends, the other players add up the cards they could not place in a valid group. Those totals
          decide who stays ahead in points rummy and pool rummy. This guide covers the card value table, the 80 point cap,
          drop costs and the wrong show penalty, then works through three examples with every card and its total. New to
          the game? Start with the{" "}
          <Link href="/blog/how-to-play-rummy" className="text-amber-400 underline">13 card rummy rules</Link>.
        </p>
        <p className="text-sm">
          हिंदी में पढ़ें:{" "}
          <Link href="/blog/rummy-points-calculation-hindi" hrefLang="hi-IN" className="text-amber-400 underline">
            Rummy points की गिनती (हिंदी गाइड)
          </Link>
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">Short answer</h2>
        <p>
          Ungrouped cards count <strong className="text-white">10 for A, K, Q and J</strong>, face value for 2 to 10, and{" "}
          <strong className="text-white">0 for jokers</strong>. The deal winner scores 0. One deal can cost at most{" "}
          <strong className="text-white">80 points</strong>. A first drop costs 20, a middle drop costs 40, and a wrong show
          costs 80.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Rummy points calculator and score sheet</h2>
        <p>Count the loose cards in one hand, then keep the running total for 2 to 6 players. It uses the 13 card rummy values from this guide.</p>
        <RummyCalculator />
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Card values for rummy points</h2>
        <p>
          Points are only counted for cards you did not place in a valid sequence or set. A card inside a valid group scores
          nothing, whatever its rank. A leftover Ace counts 10, the same as a leftover King.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[420px]">
            <thead className="bg-slate-900/80">
              <tr><th className={th}>Card or situation</th><th className={th}>Points</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {cardValues.map(([k, v]) => (
                <tr key={k}><td className="p-3 text-white">{k}</td><td className="p-3">{v}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">How the total for a deal is worked out</h2>
        <ol className="space-y-2 list-decimal pl-6">
          <li><strong className="text-white">The winner declares a valid hand</strong> and scores 0.</li>
          <li><strong className="text-white">Each other player lists their ungrouped cards.</strong> Grouped cards are left out.</li>
          <li><strong className="text-white">Add up the card values.</strong> Jokers add 0, and the other cards add the values in the table above.</li>
          <li><strong className="text-white">Apply the cap.</strong> If the total is more than 80, the score is 80.</li>
          <li><strong className="text-white">Use fixed amounts for drops and wrong shows.</strong> These do not depend on the cards in hand.</li>
        </ol>
        <p>
          Keep a running total for each player while you count. Writing down each card as you add it makes a mistake easy to
          spot before the points are added to the pool or the chip count.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Does a pure sequence change the count?</h2>
        <p>
          Yes. Your pure sequence decides which cards are counted. If you hold a valid pure sequence, only the ungrouped
          cards count, and the cards in your sequences and sets score nothing. On most tables, if you have no valid pure
          sequence, all your cards count, still capped at 80. The{" "}
          <Link href="/blog/pure-sequence-rummy" className="text-amber-400 underline">pure sequence guide</Link> explains what
          makes a sequence pure.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">The 80 point cap</h2>
        <p>
          The most any player can lose in one deal is 80 points. A hand of high cards can add up to more than 80, but the
          score stops at 80. The cap matters most for players who hold many 10 point cards at the end of a deal. Example 2
          below shows a hand that goes past 80.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Drops and wrong show</h2>
        <p>
          A drop lets you leave a deal early. Its cost is fixed, so a middle drop costs 40 points even if your ungrouped
          cards would add up to fewer. If your ungrouped cards would total more than 40, a middle drop costs less than
          playing them out.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[420px]">
            <thead className="bg-slate-900/80">
              <tr><th className={th}>Situation</th><th className={th}>Points</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {dropsAndShows.map(([k, v]) => (
                <tr key={k}><td className="p-3 text-white">{k}</td><td className="p-3">{v}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          A wrong show is a declaration that does not meet the rules, and it scores the full 80 points whatever cards you
          hold. Check every group before you declare.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Worked example 1: two pure sequences, 32 points</h2>
        <p>
          Player B declares a valid hand, so B scores 0. Player C has these 13 cards: 5♥ 6♥ 7♥ (pure sequence), 9♠ 9♦ 9♣
          (set) and 4♣ 5♣ 6♣ (pure sequence). The other four cards are ungrouped: K♠, 2♦, J♥ and Q♥. Because C holds a
          valid pure sequence, only those four cards count.
        </p>
        <CardTable rows={example1} total="32 points" totalLabel="Total for Player C" />
        <p>
          Check the sum: 10 + 2 + 10 + 10 = 32. C scores 32 for this deal, well under the 80 cap.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Worked example 2: no pure sequence, capped at 80</h2>
        <p>
          Player B declares again. Player D has no valid pure sequence and no valid group at all, so all 13 cards count on a
          table that follows the rule above. D&apos;s cards are K♠, Q♦, J♣, 10♥, A♦, K♥, Q♣, J♦, 9♥, 6♠, 4♦, 3♥ and 2♣. The
          running total shows each step.
        </p>
        <CardTable rows={example2} total="104 before the cap, so 80 points" totalLabel="Total for Player D" />
        <p>
          Check the sum: eight cards at 10 make 80, then 9 + 6 + 4 + 3 + 2 = 24, so 80 + 24 = 104. The total is more than
          80, so D scores 80, the cap for one deal.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Worked example 3: a joker and a set, 44 points</h2>
        <p>
          Player B declares again. Player E holds a pure sequence, 7♦ 8♦ 9♦, and a set, 5♠ 5♥ 5♣. The other seven cards
          are ungrouped: a printed joker, K♦, 4♠, 8♣, 2♥, A♠ and J♣. Because E holds a valid pure sequence, only these
          seven cards count.
        </p>
        <CardTable rows={example3} total="44 points" totalLabel="Total for Player E" />
        <p>
          Check the sum: 0 + 10 + 4 + 8 + 2 + 10 + 10 = 44. The joker adds nothing. If E had made a middle drop instead, the
          score would be 40 points, because a drop costs a fixed amount.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">How points rummy and pool rummy use these totals</h2>
        <p>
          In <Link href="/blog/points-rummy" className="text-amber-400 underline">points rummy</Link>, the deal winner collects
          points from the other players, and each point has a rupee value set by the table. In{" "}
          <Link href="/blog/pool-rummy" className="text-amber-400 underline">pool rummy</Link>, the same totals are added deal
          after deal until a player reaches the pool limit. In both, the scoring above is the same.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Next steps</h2>
        <p>
          Practice counting on a free table after each deal. Compare your count with the table&apos;s score screen until your
          totals match. For strategy on when to drop and when to play on, read{" "}
          <Link href="/blog/how-to-win-rummy" className="text-amber-400 underline">how to win at rummy</Link>.
        </p>
        <p>
          Keeping score at home? Print our free{" "}
          <a href="/print/rummy-score-sheet.html" className="text-amber-400 underline">rummy score sheet</a>: 6 players, 15 deals
          and a totals row, with card values, drop points and the 80-point cap printed on the page.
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
