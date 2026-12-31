import { BLOG_DATES } from "@/content/pageDates";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import HandRankingVisual from "@/app/components/HandRankingVisual";
import HandPractice from "@/app/components/tools/HandPractice";
import SequenceCheck from "@/app/components/tools/SequenceCheck";
import Sources from "@/content/Sources";

const PAGE_URL = "https://www.techtonis.com/blog/teen-patti-sequence-list-english";

// 3 cards from a 52-card deck = 22,100 possible hands (same figures as the probability guide)
const hands = [
  { rank: 1, name: "Trail (Trio / Set)", what: "Three cards of the same rank", example: "A♠ A♥ A♦", ways: "52", pct: "0.24%" },
  { rank: 2, name: "Pure Sequence", what: "Three cards in order, all the same suit", example: "Q♥ K♥ A♥", ways: "48", pct: "0.22%" },
  { rank: 3, name: "Sequence (Run)", what: "Three cards in order, mixed suits", example: "4♣ 5♦ 6♠", ways: "720", pct: "3.26%" },
  { rank: 4, name: "Colour (Flush)", what: "Three cards of the same suit, not in order", example: "2♦ 7♦ J♦", ways: "1,096", pct: "4.96%" },
  { rank: 5, name: "Pair", what: "Two cards of the same rank", example: "8♠ 8♣ K♥", ways: "3,744", pct: "16.94%" },
  { rank: 6, name: "High Card", what: "None of the above", example: "A♦ 9♣ 4♠", ways: "16,440", pct: "74.39%" },
];

const sequences = ["A-K-Q", "A-2-3", "K-Q-J", "Q-J-10", "J-10-9", "10-9-8", "9-8-7", "8-7-6", "7-6-5", "6-5-4", "5-4-3", "4-3-2"];

const isIt: [string, string, string][] = [
  ["Q-K-A", "Yes", "The Ace is high. This is the biggest sequence"],
  ["A-2-3", "Yes", "The Ace is low. Second biggest on most tables"],
  ["10-J-Q", "Yes", "Three ranks in a row"],
  ["K-A-2", "No", "A sequence cannot go round the Ace"],
  ["J-Q-A", "No", "The King is missing"],
  ["2-3-5", "No", "The 4 is missing"],
  ["5-6-6", "No", "This is a pair of 6s"],
];

const houseRules: [string, string][] = [
  ["Most apps and tables, and this page", "A-K-Q, then A-2-3, then K-Q-J"],
  ["A-2-3 on top", "A-2-3, then A-K-Q, then K-Q-J"],
  ["A-2-3 at the bottom", "A-K-Q, then K-Q-J, and A-2-3 last, below 4-3-2"],
];

// Hands that beat each sequence, out of 22,100: 52 Trails, 48 pure sequences, then 60 mixed sequences for each higher place.
const beatenBy = (place: number, pure: boolean) => {
  const n = pure ? 52 + 4 * place : 100 + 60 * place;
  return `${n} (${((n / 22100) * 100).toFixed(2)}%)`;
};

const matchups: [string, string, string][] = [
  ["A♠ K♦ Q♣", "A♥ 2♣ 3♦", "Hand 1: A-K-Q is the biggest sequence"],
  ["A♥ 2♣ 3♦", "K♠ Q♦ J♥", "Hand 1: A-2-3 ranks second on most tables"],
  ["4♥ 3♥ 2♥", "A♠ K♦ Q♣", "Hand 1: any pure sequence beats any normal one"],
  ["6♣ 5♦ 4♠", "A♦ K♦ 9♦", "Hand 1: a sequence beats a colour"],
  ["2♠ 2♥ 2♦", "A♠ K♠ Q♠", "Hand 1: any Trail beats a pure sequence"],
  ["9♣ 8♦ 7♠", "9♥ 8♠ 7♦", "Equal: suits do not rank on most tables"],
];

const faqs = [
  {
    q: "What is a sequence in Teen Patti?",
    a: "Three cards in a row that are not all the same suit, such as 7-8-9. It ranks third: below a Trail and a pure sequence, and above a colour.",
  },
  {
    q: "What is the highest sequence in Teen Patti?",
    a: "A-K-Q is the highest sequence. On most tables A-2-3 is the second highest, followed by K-Q-J and so on down to 4-3-2, the lowest.",
  },
  {
    q: "How is colour ranking decided in Teen Patti?",
    a: "Compare the highest card first, then the second, then the third. The best colour is A-K-J of one suit and the lowest is 5-3-2 of one suit.",
  },
  {
    q: "Which is bigger in Teen Patti, a sequence or a colour?",
    a: "A sequence beats a colour. There are 720 possible sequences but 1,096 colours, and the rarer hand ranks higher.",
  },
  {
    q: "Does a Trail beat a pure sequence?",
    a: "Yes. A Trail (three of a kind) is the strongest hand in Teen Patti, and a pure sequence comes second.",
  },
  {
    q: "What happens if two players have the same hand type?",
    a: "Compare the highest card first, then the next card, then the last. For pairs, the higher pair wins, and if the pairs match, the higher third card wins.",
  },
  {
    q: "Is A-2-3 a high or low sequence in Teen Patti?",
    a: "On most tables, including Teen Patti Master, A-2-3 is the second highest sequence, just below A-K-Q. Some tables rank it above A-K-Q, and a few play it as the lowest, so agree on the rule before a family game.",
  },
  {
    q: "What is the order of cards in a Teen Patti sequence?",
    a: "The cards run A, K, Q, J, 10, 9, 8, 7, 6, 5, 4, 3, 2. A sequence is any three next to each other in that list, plus A-2-3. The order you hold them in does not matter.",
  },
  {
    q: "Is K-A-2 a sequence?",
    a: "No. A sequence cannot wrap around the Ace, so K-A-2 is just a high card hand with an Ace.",
  },
  {
    q: "Is 2-3-5 a sequence in Teen Patti?",
    a: "No. 2, 3 and 5 are not three cards in a row, so 2-3-5 is a high card hand. In mixed suits it is the lowest hand in normal Teen Patti, and the best hand in Muflis, where the lowest hand wins.",
  },
  {
    q: "Is there a 3 Patti sequence list PDF to print?",
    a: "Yes. Our free 3 Patti sequence list PDF shows all six hands and all 12 sequences in order on one A4 page. Download it from this page and print it.",
  },
  {
    q: "Which is the lowest hand in Teen Patti?",
    a: "The lowest possible hand is 5-3-2 of mixed suits: a high card hand with no pair, sequence or colour. The lowest sequence is 4-3-2.",
  },
  {
    q: "What is the best Trail in Teen Patti?",
    a: "Three Aces (A-A-A) is the best Trail and the strongest hand in the game, followed by K-K-K, Q-Q-Q and so on down to 2-2-2.",
  },
  {
    q: "What is the winning sequence in 3 Patti?",
    a: "From strongest to weakest: Trail, Pure Sequence, Sequence, Colour, Pair and High Card. The best single hand is A-A-A, and the biggest sequence is A-K-Q.",
  },
  {
    q: "Is colour higher than pair in Teen Patti?",
    a: "Yes. A colour (three cards of one suit) beats any pair. There are 1,096 possible colours and 3,744 pairs, so a colour is the rarer hand.",
  },
  {
    q: "Which suit is highest in Teen Patti?",
    a: "In standard Teen Patti, suits have no rank. A heart colour and a spade colour with the same cards are equal, so you compare card values instead. If two hands are exactly equal, tables differ, so agree on the rule before you start.",
  },
];

export default function TeenPattiSequenceListEnglish() {
  return (
    <article className="max-w-4xl mx-auto py-6 text-slate-300 font-sans leading-relaxed space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Article",
              headline: "Teen Patti Sequence List: All Hands Ranked from Highest to Lowest",
              url: PAGE_URL,
              inLanguage: "en-IN",
              datePublished: "2026-11-16",
              dateModified: BLOG_DATES["teen-patti-sequence-list-english"],
              image: ["https://www.techtonis.com/teen-patti-sequence-list-chart.webp", "https://www.techtonis.com/teen-patti-master-2027.webp"],
              author: { "@type": "Person", "@id": "https://www.techtonis.com/authors/rohan-mehta#person", name: "Rohan Mehta", url: "https://www.techtonis.com/authors/rohan-mehta" },
              publisher: { "@type": "Organization", "@id": "https://www.techtonis.com/#organization", name: "Techtonis", logo: { "@type": "ImageObject", url: "https://www.techtonis.com/icon.png" } },
            },
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            },
          ]),
        }}
      />

      <header className="space-y-5 border-b border-slate-800 pb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
          Teen Patti rules
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          Teen Patti Sequence List: All Hands Ranked from Highest to Lowest
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          Knowing which hand beats which is the first thing every Teen Patti player learns. Here is the full ranking of all six
          hands, the complete list of sequences in order, and the simple rules for breaking a tie.
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">3 Patti winning sequence: the short answer</h2>
        <p>
          From highest to lowest: <strong className="text-white">Trail → Pure Sequence → Sequence → Colour → Pair → High Card</strong>.
          The highest sequence is <strong className="text-white">A-K-Q</strong>, the second is <strong className="text-white">A-2-3</strong>{" "}
          on most tables, and the lowest is <strong className="text-white">4-3-2</strong>.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">What is the biggest sequence in 3 Patti?</h2>
        <p>
          The biggest sequence is <strong className="text-white">A-K-Q</strong>. In one suit, for example A♠ K♠ Q♠, it is the
          biggest pure sequence and only a Trail beats it. In mixed suits it is the biggest normal sequence.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Teen Patti hand rankings</h2>
        <HandRankingVisual />
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900 text-amber-300">
              <tr>
                <th className="p-3">#</th>
                <th className="p-3">Hand</th>
                <th className="p-3">What it is</th>
                <th className="p-3">Example</th>
                <th className="p-3">How often</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {hands.map((h) => (
                <tr key={h.rank}>
                  <td className="p-3 text-amber-400 font-bold">{h.rank}</td>
                  <td className="p-3 font-semibold text-white">{h.name}</td>
                  <td className="p-3">{h.what}</td>
                  <td className="p-3 whitespace-nowrap">{h.example}</td>
                  <td className="p-3 whitespace-nowrap">{h.pct}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-slate-400">
          Percentages are out of the 22,100 possible three-card hands. The full working is in our{" "}
          <Link href="/blog/teen-patti-probability" className="text-amber-400 underline">Teen Patti probability guide</Link>.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Complete Teen Patti sequence list (highest to lowest)</h2>
        <p>
          A sequence is three cards in a row. The Ace can sit at the top (A-K-Q) or the bottom (A-2-3), but a sequence cannot
          wrap around, so K-A-2 is not a sequence. These 12 sequences rank the same way whether they are pure (one suit) or
          mixed:
        </p>
        <ol className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {sequences.map((s, i) => (
            <li key={s} className="bg-slate-900/70 border border-slate-800 rounded-xl px-4 py-2">
              <span className="text-amber-400 font-bold mr-2">{i + 1}.</span>
              <span className="text-white font-semibold">{s}</span>
            </li>
          ))}
        </ol>
        <p className="text-sm text-slate-400">
          Most apps, including Teen Patti Master, use the order above. Some tables place A-2-3 differently, as shown further
          down this page.
        </p>
        <p>
          Want it on paper? Print the{" "}
          <a href="/print/teen-patti-hand-rankings.html" className="text-amber-400 underline hover:text-amber-300">
            Teen Patti hand rankings chart
          </a>{" "}
          or download the{" "}
          <a href="/print/teen-patti-sequence-list.pdf" className="text-amber-400 underline hover:text-amber-300">
            3 Patti sequence list PDF
          </a>{" "}
          with all six hands and all 12 sequences on one A4 page.
        </p>
        <figure className="space-y-2">
          <Image
            src="/teen-patti-sequence-list-chart.webp"
            alt="Teen Patti sequence list chart: Trail, Pure Sequence, Sequence, Colour, Pair, High Card and all sequences from A-K-Q to 4-3-2"
            width={1200}
            height={1500}
            sizes="(max-width: 560px) 100vw, 512px"
            className="w-full max-w-[512px] h-auto mx-auto rounded-2xl border border-slate-800"
          />
          <figcaption className="text-sm text-slate-400 text-center">
            The whole sequence list on one chart.{" "}
            <a href="/teen-patti-sequence-list-chart.webp" download className="text-amber-400 underline">Save the chart</a>
          </figcaption>
        </figure>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Is it a sequence? Check your three cards</h2>
        <SequenceCheck />
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900 text-amber-300">
              <tr><th className="p-3">Cards</th><th className="p-3">Sequence?</th><th className="p-3">Why</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {isIt.map(([c, y, w]) => (
                <tr key={c}><td className="p-3 font-semibold text-white whitespace-nowrap">{c}</td><td className="p-3">{y}</td><td className="p-3">{w}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">How strong is each sequence?</h2>
        <p>
          This table counts how many of the 22,100 possible hands beat each sequence. Even 4-3-2 in mixed suits, the lowest
          sequence, is beaten by fewer than 4 hands in 100.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900 text-amber-300">
              <tr><th className="p-3">Sequence</th><th className="p-3">Hands that beat it, one suit</th><th className="p-3">Hands that beat it, mixed suits</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800 tabular-nums">
              {sequences.map((s, i) => (
                <tr key={s}><td className="p-3 font-semibold text-white whitespace-nowrap">{s}</td><td className="p-3">{beatenBy(i, true)}</td><td className="p-3">{beatenBy(i, false)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">A-2-3 or A-K-Q: which is bigger?</h2>
        <p>
          It depends on the table. On most apps and tables A-K-Q is bigger. Some published rules put A-2-3 first, and some
          families play it last. Every other sequence keeps its place.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900 text-amber-300">
              <tr><th className="p-3">House rule</th><th className="p-3">Order</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {houseRules.map(([r, o]) => (
                <tr key={r}><td className="p-3 font-semibold text-white">{r}</td><td className="p-3">{o}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>Ask one question before the first deal: &ldquo;Where does A-2-3 go?&rdquo;</p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Teen Patti practice: pick the winning hand</h2>
        <p>Learn the order by playing it. Every round deals two new hands and explains the result.</p>
        <HandPractice />
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Which Teen Patti sequence wins? Quick examples</h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900 text-amber-300">
              <tr>
                <th className="p-3">Hand 1</th>
                <th className="p-3">Hand 2</th>
                <th className="p-3">Winner and reason</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {matchups.map(([a, b, w]) => (
                <tr key={a + b}>
                  <td className="p-3 whitespace-nowrap">{a}</td>
                  <td className="p-3 whitespace-nowrap">{b}</td>
                  <td className="p-3">{w}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Each of the 12 sequences can be made in 64 ways (4 × 4 × 4 suits): 4 of them are pure and 60 are mixed. That gives
          48 pure sequences and 720 normal sequences in total.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Colour ranking in Teen Patti</h2>
        <p>
          When two players both hold a colour, compare the <strong className="text-white">highest card</strong> first. If it
          matches, compare the second card, then the third. On most tables the suit itself does not rank.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900 text-amber-300">
              <tr>
                <th className="p-3">Stronger colour</th>
                <th className="p-3">Weaker colour</th>
                <th className="p-3">Decided by</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              <tr><td className="p-3">A♠ 9♠ 4♠</td><td className="p-3">K♥ Q♥ 10♥</td><td className="p-3">Highest card: A beats K</td></tr>
              <tr><td className="p-3">K♦ J♦ 3♦</td><td className="p-3">K♣ 10♣ 8♣</td><td className="p-3">Second card: J beats 10</td></tr>
              <tr><td className="p-3">K♠ 9♠ 5♠</td><td className="p-3">K♥ 9♥ 4♥</td><td className="p-3">Third card: 5 beats 4</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          The best colour is <strong className="text-white">A-K-J</strong> of one suit (A-K-Q of one suit counts as a pure
          sequence). The lowest colour is <strong className="text-white">5-3-2</strong> of one suit.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Every hand explained with examples</h2>
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-white">1. Trail (Trio or Set)</h3>
            <p>
              Three cards of the same rank, like 7♠ 7♥ 7♦. Between two Trails the higher rank wins, so A-A-A is the best hand
              in the game and 2-2-2 is the lowest Trail.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">2. Pure Sequence (Straight Flush)</h3>
            <p>
              Three cards in a row, all in one suit, like J♦ Q♦ K♦. The best pure sequence is A-K-Q of one suit, and pure
              sequences follow the same order as the sequence list above.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">3. Sequence (Run or Straight)</h3>
            <p>
              Three cards in a row in mixed suits, like 9♣ 10♥ J♠. It ranks above a colour because only 720 of the 22,100
              possible hands are sequences.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">4. Colour (Flush)</h3>
            <p>
              Three cards of one suit that are not in a row, like 3♥ 8♥ Q♥. Compare two colours by the highest card, then the
              second, then the third.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">5. Pair (Double)</h3>
            <p>
              Two cards of the same rank plus one other card, like 10♠ 10♦ 4♣. The best pair is A-A with a King, and the
              lowest is 2-2 with a 3.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">6. High Card</h3>
            <p>
              Three cards that make none of the hands above, like A♣ 9♦ 5♥. About three hands in four are high card hands, so
              knowing how they compare matters more than it seems.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">How to use the ranking at the table</h2>
        <ul className="space-y-3 list-disc pl-6">
          <li>
            <strong className="text-white">Know your hand at a glance.</strong> Check for a Trail, then a sequence, then a
            colour, then a pair. Reading in that order means you never miss a strong hand.
          </li>
          <li>
            <strong className="text-white">Play Blind early.</strong> Blind players bet half as much as Seen players, which
            keeps the first rounds cheap while you watch how others bet. See the{" "}
            <Link href="/blog/teen-patti-blind-vs-seen" className="text-amber-400 underline">blind and seen betting limits</Link>.
          </li>
          <li>
            <strong className="text-white">Value pairs and better.</strong> Since three hands in four are high card hands, a
            pair is already stronger than most hands at the table.
          </li>
          <li>
            <strong className="text-white">Use the side show wisely.</strong> A Seen player can ask the previous Seen player
            to compare cards privately. It is a handy way to stay in with a medium hand without going to a full Show.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">How ties are decided</h2>
        <ul className="space-y-3 list-disc pl-6">
          <li>
            <strong className="text-white">Same hand type:</strong> compare the highest card first, then the second, then the third.
            For example, a colour of K-9-4 beats a colour of K-8-6.
          </li>
          <li>
            <strong className="text-white">Pairs:</strong> the higher pair wins (Q-Q beats J-J). If both pairs match, the higher
            third card decides it.
          </li>
          <li>
            <strong className="text-white">Sequences:</strong> use the list above. A-K-Q beats A-2-3, and A-2-3 beats K-Q-J.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Variations that change the ranking</h2>
        <p>
          In <strong className="text-white">Muflis</strong> the ranking is turned upside down and the lowest hand wins. In{" "}
          <strong className="text-white">AK47</strong>, every Ace, King, 4 and 7 is a joker. See all the rules in our{" "}
          <Link href="/blog/teen-patti-variations" className="text-amber-400 underline">Teen Patti variations guide</Link>, and put
          the ranking to work with our{" "}
          <Link href="/blog/teen-patti-master-game#strategy" className="text-amber-400 underline">Teen Patti Master strategy guide</Link>.
        </p>
        <p className="text-sm">
          Prefer Hindi? Read the{" "}
          <Link href="/blog/teen-patti-sequence-list" className="text-amber-400 underline" hrefLang="hi-IN">
            Teen Patti sequence list in Hindi
          </Link>
          .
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

      <Sources ids={["teenPatti"]} />
    </article>
  );
}
