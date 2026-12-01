import React from "react";
import Link from "next/link";
import DeeperSections from "./deeperSections";
import PlayingCard from "@/app/components/PlayingCard";
import { updatedMonth } from "./pageInfo";

const SLUG = "999-teen-patti";

type Suit = "♠" | "♥" | "♦" | "♣";

const faqs = [
  {
    q: "What is 999 Teen Patti?",
    a: "999 Teen Patti is a variation where each player arranges their three cards to make the 3-digit number closest to 999. The player with the closest number wins the show. Betting, blind and seen play work the same as in classic Teen Patti.",
  },
  {
    q: "What are the card values in the 999 variation?",
    a: "Ace counts as 1, cards 2 to 9 count as their face value, and 10, J, Q and K count as 0. Suits do not matter.",
  },
  {
    q: "What is the best hand in 999 Teen Patti?",
    a: "The best hand is 9-9-9 in any suits, because it makes 999 exactly. The lowest possible number is 000, for example Q-J-10 or any three cards from 10, J, Q and K.",
  },
  {
    q: "Teen Patti 999 kaise khele?",
    a: "Look at your three cards, turn each into a digit (A = 1, 2 to 9 = face value, 10/J/Q/K = 0), then put the biggest digit first, the next biggest second and the smallest last. That number is your hand. Highest number at the show wins.",
  },
  {
    q: "Does a Trail still win in 999 Teen Patti?",
    a: "Not automatically. Only the number counts. A Trail of 8s makes 888, so it loses to A-K-9, which makes 910. A Trail of 9s is still the best hand because it makes 999.",
  },
];

const values = [
  ["A (Ace)", "1"],
  ["2, 3, 4, 5, 6, 7, 8, 9", "Same as the card (2 = 2 … 9 = 9)"],
  ["10, J, Q, K", "0"],
];

const showdown: { cards: [string, Suit][]; num: string; note: string }[] = [
  { cards: [["9", "♠"], ["9", "♥"], ["9", "♦"]], num: "999", note: "Best possible hand" },
  { cards: [["9", "♣"], ["8", "♥"], ["K", "♠"]], num: "980", note: "9 first, then 8, then K as 0" },
  { cards: [["9", "♥"], ["7", "♦"], ["7", "♣"]], num: "977", note: "Two 7s still beat a lower first digit" },
  { cards: [["9", "♠"], ["A", "♥"], ["K", "♣"]], num: "910", note: "A-K-9 arranged as 9-A-K" },
  { cards: [["8", "♠"], ["8", "♥"], ["8", "♦"]], num: "888", note: "A Trail, but only 888 here" },
  { cards: [["Q", "♥"], ["J", "♠"], ["10", "♦"]], num: "000", note: "Lowest possible hand" },
];

function Hand({ cards }: { cards: [string, Suit][] }) {
  return (
    <span className="inline-flex gap-1.5">
      {cards.map(([r, s], i) => (
        <PlayingCard key={`${r}${s}${i}`} rank={r} suit={s} small />
      ))}
    </span>
  );
}

export default function NineNineNineTeenPatti() {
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
          Rules • Updated {updatedMonth(SLUG)}
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          999 Teen Patti: Variation Rules, Card Values &amp; Examples
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          In 999 Teen Patti, you forget the usual hand rankings and play a number game instead. Your three cards become a
          3-digit number, and the player closest to 999 wins. This guide covers the card values, how to build your number
          in three steps, and a showdown table of real example hands.
        </p>
        <p className="text-sm">Hindi में पढ़ें:{" "}<Link href="/blog/999-teen-patti-hindi" hrefLang="hi-IN" className="text-amber-400 underline">999 Teen Patti के नियम (हिंदी गाइड)</Link></p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">Short answer</h2>
        <p>
          In 999 Teen Patti, you arrange your three cards into the 3-digit number closest to 999.{" "}
          <strong className="text-white">Ace = 1, cards 2 to 9 = face value, and 10, J, Q, K = 0</strong>, and suits do not
          matter. Put your biggest value first: the highest number wins, and 9-9-9 is the best hand.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">What is 999 Teen Patti?</h2>
        <p>
          999 is one of the popular{" "}
          <Link href="/blog/teen-patti-variations" className="text-amber-400 underline">Teen Patti variations</Link>. Each
          player still gets three cards, but at the show nobody compares Trails, Sequences or Colors. Instead, every player
          reads their cards as digits and makes a 3-digit number. The number closest to 999 wins the pot.
        </p>
        <p>
          No number can go above 999, so &quot;closest to 999&quot; simply means the highest number you can make. The
          best possible hand is <strong className="text-white">9-9-9 in any suits</strong>.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Card values in the 999 variation</h2>
        <p>Every card turns into a single digit. Suits play no part at all.</p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-sm min-w-[420px]">
            <thead className="bg-slate-900 text-amber-300">
              <tr><th className="p-3">Card</th><th className="p-3">Value (digit)</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {values.map(([c, v]) => (
                <tr key={c}><td className="p-3 font-semibold text-white">{c}</td><td className="p-3">{v}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">How to read your hand in 3 steps</h2>
        <ol className="space-y-3 list-decimal pl-6">
          <li><strong className="text-white">Turn each card into a digit</strong> using the table above. For A-K-9 that gives 1, 0 and 9.</li>
          <li><strong className="text-white">Sort the digits from biggest to smallest.</strong> 9, then 1, then 0.</li>
          <li><strong className="text-white">Read them as one number.</strong> 9-A-K becomes 910. That is your hand.</li>
        </ol>
        <p className="flex flex-wrap items-center gap-3">
          <Hand cards={[["9", "♠"], ["A", "♥"], ["K", "♣"]]} />
          <span>= <strong className="text-white">910</strong></span>
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Examples and showdown table</h2>
        <p>
          Here are six hands sorted from best to worst. Each number is built with the three steps above.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-sm min-w-[520px]">
            <thead className="bg-slate-900 text-amber-300">
              <tr><th className="p-3">Rank</th><th className="p-3">Hand</th><th className="p-3">Number</th><th className="p-3">Note</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {showdown.map((h, i) => (
                <tr key={h.num}>
                  <td className="p-3 font-semibold text-white">{i + 1}</td>
                  <td className="p-3"><Hand cards={h.cards} /></td>
                  <td className="p-3 font-bold text-amber-300">{h.num}</td>
                  <td className="p-3">{h.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          A quick three-player show: one player has A-A-A (111), one has 8-8-8 (888) and one has A-K-9 (910). The A-K-9
          wins, because 910 is the closest to 999.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">How 999 differs from classic hand rankings</h2>
        <p>
          In classic Teen Patti, a Trail of 8s is one of the top hands. In 999, the same three 8s make only 888 and lose to
          a plain-looking A-K-9. Picture cards also change meaning: K, Q and J count as 0, so Q-J-10 makes 000, the lowest
          possible hand.
        </p>
        <p>
          If you want to compare with the normal order of hands, see our{" "}
          <Link href="/blog/teen-patti-sequence-list-english" className="text-amber-400 underline">Teen Patti sequence list</Link>.
          For other twists on the rankings, read about{" "}
          <Link href="/blog/muflis-teen-patti" className="text-amber-400 underline">Muflis Teen Patti</Link>, where the
          lowest hand wins, and{" "}
          <Link href="/blog/ak47-teen-patti" className="text-amber-400 underline">AK47 Teen Patti</Link>, where certain cards
          become jokers.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Betting works the same as classic Teen Patti</h2>
        <p>
          Only the way hands are compared changes. Boot amount, blind and seen play, chaal and show all follow the classic
          rules. Our{" "}
          <Link href="/blog/teen-patti-master-game" className="text-amber-400 underline">Teen Patti Master game guide</Link>{" "}
          explains each of these moves.
        </p>
        <p>
          Apps can differ on small details, such as how ties are settled. Open the rules screen of your table before you play
          to see the exact setup.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Tips for playing 999</h2>
        <ul className="space-y-2 list-disc pl-6">
          <li><strong className="text-white">Look at your first digit first.</strong> A 9 in your hand gives you a number in the 900s straight away.</li>
          <li><strong className="text-white">Forget the old rankings.</strong> Judge your hand by its number, not by whether it is a Trail or Sequence.</li>
          <li><strong className="text-white">Remember that picture cards and 10s are zeros.</strong> They are useful only as the last digits.</li>
          <li><strong className="text-white">Practice on free tables first</strong> until reading your number becomes automatic.</li>
        </ul>
      </section>

      <DeeperSections slug="999-teen-patti" />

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
