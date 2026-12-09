import React from "react";
import Link from "next/link";
import DeeperSections from "./deeperSections";
import PlayingCard from "@/app/components/PlayingCard";
import { updatedMonth } from "./pageInfo";

const SLUG = "muflis-teen-patti";

const faqs = [
  {
    q: "What is Muflis in Teen Patti?",
    a: "Muflis, also called Lowball, is a Teen Patti variation where the hand ranking is reversed and the lowest hand wins the pot. Betting, blind and seen play, side show and show all work the same as classic Teen Patti.",
  },
  {
    q: "What is the best hand in Muflis Teen Patti?",
    a: "The best Muflis hand is usually 2-3-5 in mixed suits. These are the lowest cards that make no sequence, no colour and no pair.",
  },
  {
    q: "Is a Trail good or bad in Muflis?",
    a: "A Trail is the worst hand type in Muflis. In classic Teen Patti it is the best hand, but Muflis turns the whole ranking upside down.",
  },
  {
    q: "Does K-2-3 beat K-K-9 in Muflis?",
    a: "Yes. K-2-3 has no pair, so it is a high card hand, while K-K-9 is a pair. In Muflis a high card hand ranks lower than a pair, so K-2-3 wins.",
  },
  {
    q: "Is A-2-3 a sequence in Muflis?",
    a: "It depends on the app. Some apps count A-2-3 as a sequence in Muflis and some do not, and tie-break rules can also differ. Open the rules screen of your table before you play to see how it is set.",
  },
];

const ranking = [
  { pos: 1, hand: "High Card", note: "Best Muflis hand type. No pair, sequence or colour; lower cards are better", count: 16440 },
  { pos: 2, hand: "Pair", note: "Two cards of the same rank", count: 3744 },
  { pos: 3, hand: "Colour", note: "Three cards of one suit, not in order", count: 1096 },
  { pos: 4, hand: "Sequence", note: "Three cards in order, mixed suits", count: 720 },
  { pos: 5, hand: "Pure Sequence", note: "Three cards in order, all one suit", count: 48 },
  { pos: 6, hand: "Trail", note: "Three cards of the same rank. Worst Muflis hand type", count: 52 },
];

export default function MuflisTeenPatti() {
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
          Muflis Teen Patti Rules: How the Lowest Hand Wins
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          Muflis, also known as Lowball, is the Teen Patti variation that flips the game upside down. If you have searched
          &quot;muflis kya hai&quot;, the answer is simple: the lowest hand wins. Here is the reversed ranking, the best and
          worst hands, a few worked showdowns and practical tips for switching over from classic play.
        </p>
        <p className="text-sm">Hindi में पढ़ें:{" "}<Link href="/blog/muflis-teen-patti-hindi" hrefLang="hi-IN" className="text-amber-400 underline">Muflis Teen Patti के नियम (हिंदी गाइड)</Link></p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">Short answer</h2>
        <p>
          In <strong className="text-white">Muflis Teen Patti</strong> the hand ranking is reversed, so the{" "}
          <strong className="text-white">lowest hand wins</strong> and a Trail becomes the worst hand. The best Muflis hand is
          usually <strong className="text-white">2-3-5 in mixed suits</strong>. Betting, blind and seen play, side show and show
          work exactly as in classic Teen Patti.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">What is Muflis Teen Patti?</h2>
        <p>
          Muflis is played with the same deck, the same three cards per player and the same table flow as normal Teen Patti.
          The only big change is how hands are compared at the end. Everything is reversed: the hand that would lose in a
          classic game is the one that takes the pot in Muflis.
        </p>
        <p>
          That means the cards you usually hope for become the ones you want to avoid. High cards that are strong in classic
          play are weak here, and even a pair counts against you. A plain, low hand with nothing matching is what you want.
        </p>
        <p>
          Muflis is one of several popular formats. For a quick look at the others, see our{" "}
          <Link href="/blog/teen-patti-variations" className="text-amber-400 underline">Teen Patti variations guide</Link>.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">How the ranking flips in Muflis</h2>
        <p>
          The classic order from highest to lowest is Trail, Pure Sequence, Sequence, Colour, Pair, High Card (full details in
          our <Link href="/blog/teen-patti-sequence-list-english" className="text-amber-400 underline">Teen Patti sequence list</Link>).
          Muflis simply reads that list from the bottom up.
        </p>
        <h3 className="text-xl font-semibold text-white">Muflis ranking, lowest (best) to highest (worst)</h3>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-sm min-w-[480px]">
            <thead className="bg-slate-900 text-amber-300">
              <tr><th className="p-3">#</th><th className="p-3">Hand</th><th className="p-3">What it means in Muflis</th><th className="p-3 text-right">Dealt in (of 22,100)</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {ranking.map((r) => (
                <tr key={r.pos}>
                  <td className="p-3 text-amber-400 font-bold">{r.pos}</td>
                  <td className="p-3 font-semibold text-white">{r.hand}</td>
                  <td className="p-3">{r.note}</td>
                  <td className="p-3 text-right tabular-nums whitespace-nowrap">{r.count.toLocaleString("en-IN")} ({((100 * r.count) / 22100).toFixed(2)}%)</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Three out of four hands are High Card hands, so in Muflis most rounds are decided by who holds the{" "}
          <strong className="text-white">lowest top card</strong>. A Pure Sequence (48 hands) is rarer than a Trail (52), but
          Muflis keeps the classic order and simply reverses it.
        </p>
        <p className="text-sm text-slate-400">
          Apps can differ on small details, such as tie-breaks and whether A-2-3 counts as a sequence in Muflis. The rules
          screen at your table shows the exact setting.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Best and worst Muflis hands</h2>
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-white">Best hand: 2-3-5 in mixed suits</h3>
            <p className="mb-2">
              These are the lowest cards that still make no sequence, no colour and no pair. With 2-3-4 you would have a
              sequence, which is a weak hand in Muflis, so the 5 is what keeps the hand clean.
            </p>
            <span className="inline-flex gap-1.5">
              <PlayingCard rank="2" suit="♠" small />
              <PlayingCard rank="3" suit="♥" small />
              <PlayingCard rank="5" suit="♣" small />
            </span>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Worst hand type: Trail</h3>
            <p className="mb-2">
              Three cards of the same rank are the best hand in classic Teen Patti and the worst in Muflis.
            </p>
            <span className="inline-flex gap-1.5">
              <PlayingCard rank="7" suit="♠" small />
              <PlayingCard rank="7" suit="♥" small />
              <PlayingCard rank="7" suit="♦" small />
            </span>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Worked examples: who wins the show?</h2>
        <div className="space-y-5">
          <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 space-y-3">
            <h3 className="font-semibold text-white">Example 1: K-2-3 vs K-K-9</h3>
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex gap-1.5">
                <PlayingCard rank="K" suit="♦" small />
                <PlayingCard rank="2" suit="♣" small />
                <PlayingCard rank="3" suit="♠" small />
              </span>
              <span className="text-slate-400">vs</span>
              <span className="inline-flex gap-1.5">
                <PlayingCard rank="K" suit="♠" small />
                <PlayingCard rank="K" suit="♥" small />
                <PlayingCard rank="9" suit="♣" small />
              </span>
            </div>
            <p>
              <strong className="text-white">K-2-3 wins.</strong> It has no pair, so it is a high card hand. K-K-9 is a pair,
              which ranks above high card in the reversed order. In a classic game the pair would win.
            </p>
          </div>
          <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 space-y-3">
            <h3 className="font-semibold text-white">Example 2: 2-3-5 vs a pair</h3>
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex gap-1.5">
                <PlayingCard rank="2" suit="♥" small />
                <PlayingCard rank="3" suit="♣" small />
                <PlayingCard rank="5" suit="♦" small />
              </span>
              <span className="text-slate-400">vs</span>
              <span className="inline-flex gap-1.5">
                <PlayingCard rank="4" suit="♠" small />
                <PlayingCard rank="4" suit="♦" small />
                <PlayingCard rank="2" suit="♣" small />
              </span>
            </div>
            <p>
              <strong className="text-white">2-3-5 wins.</strong> Even with small cards, the second player holds a pair, and
              pairs are a disadvantage in Muflis.
            </p>
          </div>
          <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 space-y-3">
            <h3 className="font-semibold text-white">Example 3: a Colour vs a Trail</h3>
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex gap-1.5">
                <PlayingCard rank="3" suit="♥" small />
                <PlayingCard rank="8" suit="♥" small />
                <PlayingCard rank="Q" suit="♥" small />
              </span>
              <span className="text-slate-400">vs</span>
              <span className="inline-flex gap-1.5">
                <PlayingCard rank="A" suit="♠" small />
                <PlayingCard rank="A" suit="♥" small />
                <PlayingCard rank="A" suit="♦" small />
              </span>
            </div>
            <p>
              <strong className="text-white">The Colour wins.</strong> A Trail sits at the very bottom of the Muflis ranking,
              so any Colour beats it.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">How betting works in Muflis</h2>
        <p>
          Betting is exactly the same as classic Teen Patti. You can play blind or seen, ask for a side show and call for a
          show in the usual way. Only the final comparison of hands changes. If you already know the table flow, you can sit
          down at a Muflis table straight away. New to the game? Our{" "}
          <Link href="/blog/teen-patti-master-game" className="text-amber-400 underline">how to play Teen Patti Master guide</Link>{" "}
          covers each step.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Tips for switching from classic to Muflis</h2>
        <ul className="space-y-3 list-disc pl-6">
          <li>
            <strong className="text-white">Read your hand from the bottom up.</strong> Check for a pair, colour, sequence or
            Trail first. If you have none of them, you hold the best hand type in Muflis.
          </li>
          <li>
            <strong className="text-white">Love low cards.</strong> Small, unmatched cards are your friends. High cards and
            pairs that you would welcome in classic play are weak here.
          </li>
          <li>
            <strong className="text-white">Check the rules screen.</strong> Look at how your table handles tie-breaks and A-2-3
            before the first hand.
          </li>
          <li>
            <strong className="text-white">Practice on free tables first.</strong> A few relaxed rounds help the reversed
            ranking feel natural.
          </li>
        </ul>
        <p>
          Enjoy trying new formats? Read our guides to{" "}
          <Link href="/blog/ak47-teen-patti" className="text-amber-400 underline">AK47 Teen Patti</Link> and{" "}
          <Link href="/blog/joker-teen-patti" className="text-amber-400 underline">Joker Teen Patti</Link>.
        </p>
      </section>

      <DeeperSections slug="muflis-teen-patti" />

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
        <strong className="text-white">18+ only.</strong> Play for fun, set your own limits and take breaks. Responsible
        Gaming keeps every game enjoyable.
      </p>
    </article>
  );
}
