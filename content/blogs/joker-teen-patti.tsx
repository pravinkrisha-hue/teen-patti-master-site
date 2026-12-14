import React from "react";
import Link from "next/link";
import PlayingCard from "@/app/components/PlayingCard";
import { updatedMonth } from "./pageInfo";

const SLUG = "joker-teen-patti";

const faqs = [
  {
    q: "What is Joker Teen Patti?",
    a: "Joker Teen Patti is a classic Teen Patti game with wild cards. In the open joker (hukam) version, one card is turned face up before the deal and every card of that rank becomes wild for all players.",
  },
  {
    q: "What does hukam mean in Teen Patti?",
    a: "Hukam is the common Indian name for the open joker card. It is the card turned face up before the deal, and all cards of its rank act as jokers for everyone at the table.",
  },
  {
    q: "What is the difference between Low Joker and High Joker?",
    a: "In Lowest Joker, the lowest card in each player's own hand is wild. In Highest Joker, the highest card in each player's own hand is wild. Every hand gets a joker in both games, so pairs are very common and Trails are easier.",
  },
  {
    q: "Do hand rankings change in Joker Teen Patti?",
    a: "No. The classic order stays the same: Trail, Pure Sequence, Sequence, Colour, Pair, High Card. Betting, blind and seen play, side show and show also work the same as in classic Teen Patti.",
  },
  {
    q: "How often do you get a Trail in Joker Teen Patti?",
    a: "With an open joker (hukam), a Trail comes in 1.96% of hands, about once in 51, against once in 425 in classic Teen Patti. In Lowest Joker and Highest Joker it is 17.18%, about 1 in 6, and there are no High Card hands at all.",
  },
  {
    q: "Does a joker-made Trail beat a natural Trail?",
    a: "It depends on the app. Some tables rank a natural Trail higher and some treat them the same. Check the rules screen of your table before you play.",
  },
];

const compare = [
  ["Open Joker (Hukam)", "One card turned face up before the deal", "Every card of that rank, for all players", "Only some hands hold a joker"],
  ["Lowest Joker (Low Wild)", "Your own hand", "Your lowest card (both cards if it is a pair)", "Every hand has a joker"],
  ["Highest Joker (High Wild)", "Your own hand", "Your highest card", "Every hand has a joker"],
];

export default function JokerTeenPatti() {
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
          Joker Teen Patti Rules: Open Joker (Hukam), Low Joker &amp; High Joker
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          Joker Teen Patti adds wild cards to the classic game. A wild card can stand in for any card you need, so strong hands
          like Trails and sequences come up far more often. Here is how the open joker (hukam) works, how its two cousins Lowest
          Joker and Highest Joker differ, and how to read your hand in each one.
        </p>
        <p className="text-sm">Hindi में पढ़ें:{" "}<Link href="/blog/joker-teen-patti-hindi" hrefLang="hi-IN" className="text-amber-400 underline">Joker Teen Patti के नियम (हिंदी गाइड)</Link></p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">Short answer</h2>
        <p>
          In <strong className="text-white">Joker Teen Patti</strong>, one card is turned face up before the deal and every card
          of that rank becomes wild for everyone. In <strong className="text-white">Lowest Joker</strong> your lowest card is
          wild, and in <strong className="text-white">Highest Joker</strong> your highest card is wild. Hand rankings, betting,
          side show and show stay the same as classic Teen Patti. With an open joker, a Trail comes{" "}
          <strong className="text-white">about once in 51 hands (1.96%)</strong>, eight times as often as in classic play; in Low
          and High Joker it is <strong className="text-white">about 1 in 6 (17.18%)</strong>.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">What is Joker Teen Patti?</h2>
        <p>
          Joker Teen Patti is one of the most popular{" "}
          <Link href="/blog/teen-patti-variations" className="text-amber-400 underline">Teen Patti variations</Link>. Each player
          still gets three cards, and the hands still rank in the classic order:{" "}
          <strong className="text-white">Trail, Pure Sequence, Sequence, Colour, Pair, High Card</strong>. The only change is that
          some cards become jokers. A joker can act as any card, so you count it as whatever card gives you the best hand.
        </p>
        <p>
          Betting works the same as the classic game. You can play blind or seen, ask for a side show and call a show exactly as
          you normally would. If you want a refresher on the order of hands, see our{" "}
          <Link href="/blog/teen-patti-sequence-list-english" className="text-amber-400 underline">Teen Patti sequence list</Link>.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">How the open joker (hukam) works</h2>
        <p>
          Before the cards are dealt, one card is turned face up on the table. This is the joker card, often called the{" "}
          <strong className="text-white">hukam</strong>. Every card of the same rank becomes wild for every player at the table.
        </p>
        <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 space-y-3">
          <p className="font-semibold text-white">Example: the joker card is a 9</p>
          <p className="flex flex-wrap items-center gap-3">
            <span>Joker card:</span>
            <span className="inline-flex gap-1.5"><PlayingCard rank="9" suit="♦" small /></span>
          </p>
          <p>
            All four 9s are now wild. If you hold two 9s plus any other card, you already have a Trail:
          </p>
          <span className="inline-flex gap-1.5">
            <PlayingCard rank="9" suit="♠" small />
            <PlayingCard rank="9" suit="♥" small />
            <PlayingCard rank="4" suit="♣" small />
          </span>
          <p>The two 9s act as 4s, so this hand plays as a Trail.</p>
        </div>
        <p>
          <strong className="text-white">Look at the joker card first.</strong> Once you see it, check your own cards for that
          rank. Holding even one wild card changes how strong your hand is, because it can fill the gap in a pair, a sequence or
          a colour.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Lowest Joker (Low Wild) rules</h2>
        <p>
          In Lowest Joker there is no face-up card. Instead, the lowest-ranked card in each player&apos;s own hand becomes that
          player&apos;s joker. If the lowest card is part of a pair, both cards of that pair act as jokers.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 space-y-3">
            <span className="inline-flex gap-1.5">
              <PlayingCard rank="A" suit="♠" small />
              <PlayingCard rank="K" suit="♥" small />
              <PlayingCard rank="K" suit="♦" small />
            </span>
            <p className="text-sm">
              The two Kings are the lowest cards, so both act as jokers. The hand becomes{" "}
              <strong className="text-white">A-A-A</strong>.
            </p>
          </div>
          <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 space-y-3">
            <span className="inline-flex gap-1.5">
              <PlayingCard rank="A" suit="♣" small />
              <PlayingCard rank="K" suit="♠" small />
              <PlayingCard rank="2" suit="♥" small />
            </span>
            <p className="text-sm">
              The 2 is the joker. It can make <strong className="text-white">A-K-A</strong>, a pair of Aces, or whatever best
              hand the joker can form.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Highest Joker (High Wild) rules</h2>
        <p>
          Highest Joker uses the same idea in reverse: the highest card in each player&apos;s hand is wild. Here your low cards
          matter more, because they stay as they are while the top card fills in whatever you need.
        </p>
        <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 space-y-3">
          <span className="inline-flex gap-1.5">
            <PlayingCard rank="2" suit="♠" small />
            <PlayingCard rank="3" suit="♦" small />
            <PlayingCard rank="K" suit="♣" small />
          </span>
          <p className="text-sm">
            The King is the highest card, so it is wild. With a 2 and a 3 already in hand, the King can complete a{" "}
            <strong className="text-white">sequence</strong>.
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Open Joker vs Low Joker vs High Joker</h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-sm min-w-[600px]">
            <thead className="bg-slate-900 text-amber-300">
              <tr>
                <th className="p-3">Game</th>
                <th className="p-3">Where the joker comes from</th>
                <th className="p-3">Which cards are wild</th>
                <th className="p-3">Who has a joker</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {compare.map(([g, from, wild, who]) => (
                <tr key={g}>
                  <td className="p-3 font-semibold text-white">{g}</td>
                  <td className="p-3">{from}</td>
                  <td className="p-3">{wild}</td>
                  <td className="p-3">{who}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">How hand strength shifts with jokers</h2>
        <ul className="space-y-3 list-disc pl-6">
          <li>
            <strong className="text-white">Open joker:</strong> only players holding a card of the joker rank get a wild card.
            A hand with one or two jokers jumps ahead of hands without one.
          </li>
          <li>
            <strong className="text-white">Low and High Joker:</strong> every hand has a wild card, so pairs are very common and
            Trails are much easier to make. A plain pair is a weaker hand here than in the classic game.
          </li>
          <li>
            <strong className="text-white">Rankings stay classic:</strong> a Trail still beats a Pure Sequence, and a Sequence
            still beats a Colour. Only the way you build those hands changes.
          </li>
        </ul>
        <h3 className="text-xl font-semibold text-white">Exact odds of each hand, by joker type</h3>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-sm min-w-[600px]">
            <caption className="sr-only">Share of all possible hands in each category, classic against three joker games</caption>
            <thead className="bg-slate-900 text-amber-300">
              <tr><th scope="col" className="p-3">Hand</th><th scope="col" className="p-3 text-right">Classic</th><th scope="col" className="p-3 text-right">Open joker</th><th scope="col" className="p-3 text-right">Low Joker</th><th scope="col" className="p-3 text-right">High Joker</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800 tabular-nums">
              <tr><th scope="row" className="p-3 text-white font-semibold">Trail</th><td className="p-3 text-right">0.24%</td><td className="p-3 text-right">1.96%</td><td className="p-3 text-right">17.18%</td><td className="p-3 text-right">17.18%</td></tr>
              <tr><th scope="row" className="p-3 text-white font-semibold">Pure Sequence</th><td className="p-3 text-right">0.22%</td><td className="p-3 text-right">1.40%</td><td className="p-3 text-right">8.83%</td><td className="p-3 text-right">8.76%</td></tr>
              <tr><th scope="row" className="p-3 text-white font-semibold">Sequence</th><td className="p-3 text-right">3.26%</td><td className="p-3 text-right">6.32%</td><td className="p-3 text-right">26.50%</td><td className="p-3 text-right">26.28%</td></tr>
              <tr><th scope="row" className="p-3 text-white font-semibold">Colour</th><td className="p-3 text-right">4.96%</td><td className="p-3 text-right">6.63%</td><td className="p-3 text-right">11.87%</td><td className="p-3 text-right">11.95%</td></tr>
              <tr><th scope="row" className="p-3 text-white font-semibold">Pair</th><td className="p-3 text-right">16.94%</td><td className="p-3 text-right">22.97%</td><td className="p-3 text-right">35.62%</td><td className="p-3 text-right">35.84%</td></tr>
              <tr><th scope="row" className="p-3 text-white font-semibold">High Card</th><td className="p-3 text-right">74.39%</td><td className="p-3 text-right">60.73%</td><td className="p-3 text-right">0%</td><td className="p-3 text-right">0%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-slate-400">
          We counted every possible hand, with each joker used in the best way. Open joker: one card is turned face up and the
          other three cards of its rank are wild, averaged over every face-up card (1,082,900 hands). About 1 hand in 6 (16.95%)
          holds at least one open joker. Compare all variations on the{" "}
          <Link href="/tools/teen-patti-variation-odds" className="text-amber-400 underline">Teen Patti variation odds</Link> page. You can also check <Link href="/blog/teen-patti-probability" className="text-amber-400 underline">how often each hand comes without jokers</Link>.
        </p>
        <p>
          Apps differ on some details. A few pick a joker suit instead of a rank, tie-break rules vary, and some decide
          differently whether a joker-made Trail beats a natural one. Open the table&apos;s rules screen before your first hand
          so you know exactly how your game plays.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Tips for playing Joker Teen Patti</h2>
        <ul className="space-y-2 list-disc pl-6">
          <li><strong className="text-white">Check the joker card first</strong> in open joker games, then look for that rank in your hand.</li>
          <li><strong className="text-white">Count your joker as the best card</strong> it can be: first try for a Trail, then a sequence, then a colour, then a pair.</li>
          <li><strong className="text-white">Raise your standards in Low and High Joker.</strong> Since every hand has a joker, aim for a sequence or better before betting big.</li>
          <li><strong className="text-white">Value low cards in Highest Joker</strong> and high cards in Lowest Joker, since those are the cards that stay fixed.</li>
          <li><strong className="text-white">Practice on free tables first</strong> to get a feel for how often jokers turn up.</li>
        </ul>
        <p>
          For more wild-card fun, try{" "}
          <Link href="/blog/ak47-teen-patti" className="text-amber-400 underline">AK47 Teen Patti</Link>, or flip the ranking with{" "}
          <Link href="/blog/muflis-teen-patti" className="text-amber-400 underline">Muflis Teen Patti</Link>. Our{" "}
          <Link href="/blog/teen-patti-master-game" className="text-amber-400 underline">Teen Patti Master game guide</Link> covers
          the basics of the app itself.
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
        18+ only. Play for fun, set your own limits and enjoy the game. Responsible Gaming.
      </p>
    </article>
  );
}
