import React from "react";
import Link from "next/link";
import { updatedMonth } from "./pageInfo";

const SLUG = "points-rummy";

const faqs = [
  {
    q: "How are points counted in rummy?",
    a: "Points in rummy are counted on the cards left outside valid sequences and sets. Ace, King, Queen and Jack count 10 points each, number cards 2 to 10 count their face value, and jokers count 0. The winner scores 0, and no player's score for one deal goes above 80 points.",
  },
  {
    q: "What is points rummy?",
    a: "Points rummy is 13 card rummy played as one deal. The winner scores 0 and collects from the other players the points they hold, multiplied by the rupee value per point that the table sets.",
  },
  {
    q: "How does the winner collect in points rummy?",
    a: "The winner adds up the other players' points for that deal and multiplies the total by the point value. For example, if the losers have 30 and 25 points at ₹2 per point, the winner collects 55 × ₹2 = ₹110.",
  },
  {
    q: "Is there a limit on points in one deal?",
    a: "Yes. No player's score for a deal goes above 80 points, and a wrong show also scores 80. So the most one player can pay in a single deal is 80 multiplied by the point value.",
  },
  {
    q: "What is the difference between a first drop and a middle drop?",
    a: "A first drop means leaving before your first draw and costs 20 points. A middle drop means leaving after your first draw and costs 40 points. Both are fixed costs for that deal.",
  },
  {
    q: "What happens in points rummy if I have no pure sequence?",
    a: "On most tables all 13 cards count if you have no valid pure sequence when another player declares, and the score is still capped at 80 points.",
  },
  {
    q: "How many players can play points rummy?",
    a: "2 to 6 players, the same as other 13 card rummy formats. Online tables usually use two decks with printed jokers.",
  },
  {
    q: "Is points rummy the same as pool rummy?",
    a: "No. Points rummy is settled after one deal. Pool rummy runs many deals, keeps a running total for each player, and the last player under the limit (usually 101 or 201 points) wins the pool.",
  },
  {
    q: "Is an Ace 5, 10 or 15 points in rummy?",
    a: "In 13 card Indian rummy, including points rummy, an Ace left outside a group counts 10 points, the same as a King, Queen or Jack. The 5 and 15 point Ace values belong to other card games, such as Rummy 500, that use different scoring.",
  },
];

const scoring: [string, string][] = [
  ["Ace, King, Queen, Jack (ungrouped)", "10 points each"],
  ["Number cards 2 to 10 (ungrouped)", "Face value"],
  ["Jokers (wild and printed)", "0 points"],
  ["Winner of the deal", "0 points"],
  ["First drop (before your first draw)", "20 points"],
  ["Middle drop (after your first draw)", "40 points"],
  ["Wrong show", "80 points"],
  ["Maximum for any one deal", "80 points"],
];

const example: [string, string, string, string][] = [
  ["A", "Declares a valid hand", "0", "Collects from B and C"],
  ["B", "Plays on, cards left over", "18", "Pays ₹18"],
  ["C", "Plays on, cards left over", "92, capped at 80", "Pays ₹80"],
];

const formats: [string, string, string][] = [
  ["Points Rummy", "One deal", "The winner collects the other players' points x point value"],
  ["Pool Rummy", "Many deals until players reach a limit (often 101 or 201)", "The last player under the limit wins the pool"],
  ["Deals Rummy", "A fixed number of deals, often 2 or 3", "The player with the most chips after the last deal wins"],
];

const th = "p-3 text-left text-xs uppercase tracking-wider text-amber-300 font-semibold";

export default function PointsRummy() {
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
          Points Rummy Rules: One Deal, Point Value and How the Winner Collects
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          Points rummy is the quickest way to play 13 card rummy. There is one deal, the table sets a rupee value for each
          point, and the winner collects from the other players. This guide covers how the deal is played, how points,
          drops and a wrong show work, and how the payout is calculated, with a full example for 3 players at ₹1 per point.
        </p>
        <p className="text-sm">
          Hindi में पढ़ें:{" "}
          <Link href="/blog/points-rummy-hindi" hrefLang="hi-IN" className="text-amber-400 underline">
            Points rummy के नियम (हिंदी गाइड)
          </Link>
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">Short answer</h2>
        <p>
          In points rummy you play one deal. The winner scores 0 and{" "}
          <strong className="text-white">collects the other players&apos; points multiplied by the table&apos;s point value</strong>.
          At ₹1 per point, if the losers hold 98 points in total, the winner collects ₹98. No player&apos;s score for a
          deal goes above 80 points.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">What is points rummy?</h2>
        <p>
          Points rummy uses the same 13 card rules as the other Indian rummy formats. You draw and discard to build
          sequences and sets, you need at least two sequences with one of them pure, and jokers work the same way. The
          difference is the ending. Points rummy is one deal, so the result of that deal settles the points and the money.
          If the basics are new, start with our{" "}
          <Link href="/blog/how-to-play-rummy" className="text-amber-400 underline">13 card rummy rules guide</Link>.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">How a points rummy deal is played</h2>
        <ol className="space-y-2 list-decimal pl-6">
          <li><strong className="text-white">Everyone gets 13 cards</strong> and the deal begins.</li>
          <li><strong className="text-white">Players draw and discard</strong> until one player declares a valid hand.</li>
          <li><strong className="text-white">The other players count</strong> the cards that are not in valid groups.</li>
          <li><strong className="text-white">The table&apos;s point value</strong> turns those points into rupees.</li>
          <li><strong className="text-white">The winner collects</strong> from every player who lost points in that deal.</li>
        </ol>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">How the winner collects</h2>
        <p>
          The winner collects the losers&apos; points multiplied by the point value. Written as a formula:
        </p>
        <p className="font-semibold text-white">
          Winner collects = (sum of the other players&apos; points) x point value
        </p>
        <p>
          Each loser pays their own points multiplied by the same point value. The winner scores 0, so the winner&apos;s own
          hand adds nothing to the total. The point value is set by the table, so check the table&apos;s rules screen before
          you join to see the rupee value per point.
        </p>
        <p>
          No player can score more than 80 points in one deal. At ₹1 per point, the most any single player can pay for a
          deal is ₹80.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Points in rummy: card values, drops and wrong shows</h2>
        <p>When a player declares, the rest of the table scores like this:</p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[420px]">
            <thead className="bg-slate-900/80">
              <tr><th className={th}>Card or situation</th><th className={th}>Points</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {scoring.map(([k, v]) => (
                <tr key={k}><td className="p-3 text-white">{k}</td><td className="p-3">{v}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          A <strong className="text-white">first drop</strong> is leaving the deal before your first draw. A{" "}
          <strong className="text-white">middle drop</strong> is leaving after your first draw. In both cases you pay the
          fixed drop cost for that deal instead of your hand total. A <strong className="text-white">wrong show</strong>,
          where a declaration does not meet the rules, scores 80 points.
        </p>
        <h3 className="text-xl font-semibold text-white">When a drop can help</h3>
        <p>
          A weak opening hand with few connected cards can grow into a costly deal. A first drop costs 20 points and a middle
          drop costs 40 points, compared with up to 80 points for a full hand. Drop early if your cards are not coming
          together, and play on if you can see a clear route to a valid declaration.
        </p>
        <p>
          Keeping score at home? Print our free{" "}
          <a href="/print/rummy-score-sheet.html" className="text-amber-400 underline">rummy score sheet</a>: 6 players, 15 deals
          and a totals row, with card values, drop points and the 80-point cap printed on the page.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Which cards count against you</h2>
        <p>How many of your cards are counted depends on the sequences you hold when another player declares:</p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-sm min-w-[420px]">
            <thead className="bg-slate-900 text-amber-300">
              <tr><th className="p-3">Your hand at the end of the deal</th><th className="p-3">Cards that count</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              <tr><td className="p-3 text-white font-semibold">No pure sequence</td><td className="p-3">All 13 cards, up to 80 points</td></tr>
              <tr><td className="p-3 text-white font-semibold">A pure sequence, but no second sequence</td><td className="p-3">Every card outside the pure sequence</td></tr>
              <tr><td className="p-3 text-white font-semibold">A pure sequence and a second sequence</td><td className="p-3">Only the cards left outside valid sequences and sets</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          For example, you hold a pure sequence and a second sequence, and your only ungrouped cards are K♠, 9♦ and 4♣. Your
          score is 10 + 9 + 4 = <strong className="text-white">23 points</strong>. Tables can differ, so check the rules screen.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Worked example: 3 players at ₹1 per point</h2>
        <p>
          Players A, B and C sit at a table where each point is worth ₹1. A declares a valid hand, so the deal ends.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[520px]">
            <thead className="bg-slate-900/80">
              <tr>
                <th className={th}>Player</th>
                <th className={th}>Result of the deal</th>
                <th className={th}>Points scored</th>
                <th className={th}>Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {example.map(([p, r, pts, amt]) => (
                <tr key={p}>
                  <td className="p-3 font-semibold text-white">{p}</td>
                  <td className="p-3">{r}</td>
                  <td className="p-3">{pts}</td>
                  <td className="p-3">{amt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="space-y-2 list-disc pl-6">
          <li>
            <strong className="text-white">B:</strong> B&apos;s leftover cards add up to 18 points, for example a King (10)
            and an 8 (8). At ₹1 per point, B pays ₹18.
          </li>
          <li>
            <strong className="text-white">C:</strong> C&apos;s leftover cards add up to 92 points, but no player&apos;s score
            for a deal goes above 80. C&apos;s points count as 80, so C pays ₹80.
          </li>
          <li>
            <strong className="text-white">A:</strong> A collects the sum of the other players&apos; points, 18 + 80 = 98
            points, multiplied by ₹1. A receives ₹98.
          </li>
        </ul>
        <p>
          What if C had made a middle drop instead? C would pay the 40 point drop cost, not the hand total. A would then
          collect 18 + 40 = 58 points, which is ₹58 at ₹1 per point. The example uses the rules above, so check the
          table&apos;s rules screen if your app handles a drop or a wrong show differently.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">How points rummy differs from pool and deals rummy</h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[520px]">
            <thead className="bg-slate-900/80">
              <tr><th className={th}>Format</th><th className={th}>Length</th><th className={th}>How you win</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {formats.map(([f, l, w]) => (
                <tr key={f}><td className="p-3 font-semibold text-white">{f}</td><td className="p-3">{l}</td><td className="p-3">{w}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Points rummy ends after one deal, so there is no running total to track. Pool rummy keeps points from deal to deal,
          and a player is out at 101 or 201. Deals rummy gives every player the same starting chips and pays losers&apos;
          points to the deal winner after each deal. For the long format, read our{" "}
          <Link href="/blog/pool-rummy" className="text-amber-400 underline">pool rummy rules</Link>. For the chip-based
          format, read our{" "}
          <Link href="/blog/deals-rummy" className="text-amber-400 underline">deals rummy guide</Link>.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Tips for points rummy</h2>
        <ol className="space-y-2 list-decimal pl-6">
          <li><strong className="text-white">Check the point value first.</strong> The same hand pays very different amounts at ₹1 and ₹5 per point.</li>
          <li><strong className="text-white">Build the pure sequence first.</strong> Without it, you cannot make a valid declaration.</li>
          <li><strong className="text-white">Discard unused high cards early.</strong> Each A, K, Q or J left in your hand is worth 10 points if someone else declares.</li>
          <li><strong className="text-white">Check every group before you declare.</strong> A wrong show scores 80 points.</li>
          <li><strong className="text-white">Learn the card values.</strong> Our <Link href="/blog/rummy-points-calculation" className="text-amber-400 underline">rummy points calculation guide</Link> shows how each card is counted.</li>
        </ol>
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
