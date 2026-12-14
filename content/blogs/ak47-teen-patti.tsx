import React from "react";
import Link from "next/link";
import DeeperSections from "./deeperSections";
import PlayingCard from "@/app/components/PlayingCard";
import { updatedMonth } from "./pageInfo";

const SLUG = "ak47-teen-patti";

const faqs = [
  {
    q: "What is AK47 in Teen Patti?",
    a: "AK47 is a Teen Patti variation where every Ace, King, 4 and 7 is a joker. A joker can stand in for any card, so you use it to complete the best hand you can. Everything else, including the hand rankings and betting, works like classic Teen Patti.",
  },
  {
    q: "Which cards are jokers in AK47 Teen Patti?",
    a: "All four Aces, all four Kings, all four 4s and all four 7s. That makes 16 wild cards in a standard 52-card deck.",
  },
  {
    q: "Are the hand rankings different in AK47?",
    a: "No. AK47 uses the classic order: Trail, Pure Sequence, Sequence, Colour, Pair, High Card. The wild cards only help you build these hands, which is why Trails and sequences show up much more often.",
  },
  {
    q: "Does a Trail made with jokers beat a natural Trail?",
    a: "This depends on the app. Some tables treat both the same way and others rank a natural Trail higher. Open the table's rules screen before you play to see how your table handles it, along with its tie-break rules.",
  },
  {
    q: "Is a pair a good hand in AK47 Teen Patti?",
    a: "A pair is only an average hand in AK47. With 16 wild cards in play, other players make Trails and sequences far more often than in classic Teen Patti, so a high pair that feels strong in a normal game is just a middle hand here.",
  },
];

const wildRanks: { rank: string; suit: "♠" | "♥" | "♦" | "♣"; name: string }[] = [
  { rank: "A", suit: "♠", name: "Aces" },
  { rank: "K", suit: "♥", name: "Kings" },
  { rank: "4", suit: "♦", name: "Fours" },
  { rank: "7", suit: "♣", name: "Sevens" },
];

const examples: {
  id: string;
  cards: [string, "♠" | "♥" | "♦" | "♣"][];
  result: string;
  how: string;
}[] = [
  {
    id: "trail-nines",
    cards: [["A", "♠"], ["9", "♥"], ["9", "♣"]],
    result: "Trail of 9s",
    how: "The Ace is wild, so it becomes a third 9. Two 9s plus a joker make a Trail, the top hand type.",
  },
  {
    id: "sequence-567",
    cards: [["7", "♦"], ["5", "♣"], ["6", "♥"]],
    result: "Sequence",
    how: "The 7 is a joker, but here it can simply act as a 7 (or as a 4) to finish the run with the 5 and 6. A sequence beats a pair, so that is the better choice. If the 5 and 6 were the same suit, the joker could match that suit and make a Pure Sequence.",
  },
  {
    id: "trail-jacks",
    cards: [["K", "♣"], ["4", "♦"], ["J", "♠"]],
    result: "Trail of Jacks",
    how: "The King and the 4 are both wild. Two jokers copy the third card, so any card you hold with them gives you a Trail of that rank.",
  },
  {
    id: "colour-hearts",
    cards: [["Q", "♥"], ["8", "♥"], ["A", "♣"]],
    result: "Colour",
    how: "The Ace is wild. Q and 8 are too far apart for a sequence, so the joker becomes a heart and you get a Colour, which ranks above the pair you could also make.",
  },
];

const ranking = ["Trail", "Pure Sequence", "Sequence", "Colour", "Pair", "High Card"];

export default function Ak47TeenPatti() {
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
          AK47 Teen Patti Rules: Jokers, Examples &amp; Hand Strength
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          AK47 is one of the most popular Teen Patti variations, and it is easy to learn once you know which cards are wild.
          This guide shows the four joker ranks, how they complete your hand, and how hand strength changes compared with a
          classic game.
        </p>
        <p className="text-sm">Hindi में पढ़ें:{" "}<Link href="/blog/ak47-teen-patti-hindi" hrefLang="hi-IN" className="text-amber-400 underline">AK47 Teen Patti के नियम (हिंदी गाइड)</Link></p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">Short answer</h2>
        <p>
          In <strong className="text-white">AK47 Teen Patti</strong>, every <strong className="text-white">Ace, King, 4 and 7</strong>{" "}
          is a joker that can stand in for any card, giving 16 wild cards in the deck. Hand rankings, betting, side show and
          show all work like classic Teen Patti, but a Trail comes in <strong className="text-white">about 1 in 4 hands (26.15%)</strong>{" "}
          against 1 in 425 in a classic game, so a high pair is only an average hand.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">What is AK47 Teen Patti?</h2>
        <p>
          AK47 is a wild-card version of Teen Patti. Each player still gets three cards and still tries to make the best hand
          from the classic ranking. The difference is that four whole ranks are jokers. The name comes straight from those
          ranks: <strong className="text-white">A</strong>ce, <strong className="text-white">K</strong>ing,{" "}
          <strong className="text-white">4</strong> and <strong className="text-white">7</strong>.
        </p>
        <p>
          If you are new to the game&apos;s variations, our{" "}
          <Link href="/blog/teen-patti-variations" className="text-amber-400 underline">Teen Patti variations guide</Link>{" "}
          compares AK47 with Muflis, Joker and the other popular formats side by side.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Which cards are wild in AK47?</h2>
        <p>
          All four suits of each joker rank are wild. Four ranks with four cards each gives{" "}
          <strong className="text-white">16 wild cards</strong> in a standard 52-card deck.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {wildRanks.map((w) => (
            <div key={w.rank} className="bg-slate-900/70 border border-slate-800 rounded-xl p-4 flex flex-col items-center gap-2">
              <PlayingCard rank={w.rank} suit={w.suit} />
              <span className="text-white font-semibold">All {w.name}</span>
              <span className="text-xs text-slate-400">4 jokers</span>
            </div>
          ))}
        </div>
        <p className="text-sm text-slate-400">
          A joker can become any rank and any suit, so it fits whatever hand helps you most.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">How jokers complete your hand: 4 examples</h2>
        <p>
          The rule is simple: look at your non-wild cards first, then use each joker to make the highest hand type
          possible. Here is how that works in practice.
        </p>
        <div className="space-y-3">
          {examples.map((e) => (
            <div key={e.id} className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 space-y-2">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex gap-1.5">
                  {e.cards.map(([r, s]) => (
                    <PlayingCard key={`${e.id}-${r}${s}`} rank={r} suit={s} small />
                  ))}
                </span>
                <span className="text-amber-400 font-bold">= {e.result}</span>
              </div>
              <p className="text-sm">{e.how}</p>
            </div>
          ))}
        </div>
        <p>
          Notice the pattern: two jokers always make a Trail, and one joker turns a pair into a Trail or a near-run into a
          sequence.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">How hand strength shifts compared with classic play</h2>
        <p>
          AK47 keeps the classic ranking from top to bottom:
        </p>
        <ol className="flex flex-wrap gap-2">
          {ranking.map((h, i) => (
            <li key={h} className="bg-slate-900/70 border border-slate-800 rounded-xl px-4 py-2">
              <span className="text-amber-400 font-bold mr-2">{i + 1}.</span>
              <span className="text-white font-semibold">{h}</span>
            </li>
          ))}
        </ol>
        <p>
          What changes is how often each hand appears. With 16 wild cards in play,{" "}
          <strong className="text-white">Trails and sequences appear far more often</strong> than in a normal game. That
          moves the middle of the table upward. A hand that wins plenty of classic rounds, such as a high pair, is only an
          average hand in AK47.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-sm min-w-[440px]">
            <caption className="sr-only">Share of all 22,100 hands in each category, AK47 against classic</caption>
            <thead className="bg-slate-900 text-amber-300">
              <tr><th scope="col" className="p-3">Hand</th><th scope="col" className="p-3 text-right">AK47</th><th scope="col" className="p-3 text-right">Classic</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800 tabular-nums">
              <tr><th scope="row" className="p-3 text-white font-semibold">Trail</th><td className="p-3 text-right">26.15%</td><td className="p-3 text-right">0.24%</td></tr>
              <tr><th scope="row" className="p-3 text-white font-semibold">Pure Sequence</th><td className="p-3 text-right">3.24%</td><td className="p-3 text-right">0.22%</td></tr>
              <tr><th scope="row" className="p-3 text-white font-semibold">Sequence</th><td className="p-3 text-right">10.37%</td><td className="p-3 text-right">3.26%</td></tr>
              <tr><th scope="row" className="p-3 text-white font-semibold">Colour</th><td className="p-3 text-right">8.71%</td><td className="p-3 text-right">4.96%</td></tr>
              <tr><th scope="row" className="p-3 text-white font-semibold">Pair</th><td className="p-3 text-right">29.54%</td><td className="p-3 text-right">16.94%</td></tr>
              <tr><th scope="row" className="p-3 text-white font-semibold">High Card</th><td className="p-3 text-right">21.99%</td><td className="p-3 text-right">74.39%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-slate-400">
          Exact counts over all 22,100 hands, with jokers used in the best way. Compare every variation on the{" "}
          <Link href="/tools/teen-patti-variation-odds" className="text-amber-400 underline">Teen Patti variation odds</Link> page. For the game without jokers, see <Link href="/blog/teen-patti-probability" className="text-amber-400 underline">classic Teen Patti probability</Link>.
        </p>
        <p>
          For the exact order of every sequence and the classic tie-break rules, see our{" "}
          <Link href="/blog/teen-patti-sequence-list-english" className="text-amber-400 underline">Teen Patti sequence list</Link>.
        </p>
        <p>
          Apps differ on a few details, such as tie-breaks and whether a Trail made with jokers beats a natural Trail. Open
          the table&apos;s rules screen before your first hand so you know exactly how your table settles these.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Betting in AK47 works the same as classic</h2>
        <p>
          Nothing about the betting changes. You can play <strong className="text-white">blind</strong> or{" "}
          <strong className="text-white">seen</strong>, ask for a <strong className="text-white">side show</strong>, and
          call for a <strong className="text-white">show</strong> exactly as you would in a classic game. If you already
          know the regular flow of a round, you only need to learn the joker rule to start playing AK47.
        </p>
        <p>
          New to the betting flow? Our{" "}
          <Link href="/blog/teen-patti-master-game" className="text-amber-400 underline">Teen Patti Master game guide</Link>{" "}
          explains blind, seen, side show and show step by step.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Practical tips for AK47 tables</h2>
        <ul className="space-y-3 list-disc pl-6">
          <li>
            <strong className="text-white">Count your jokers first.</strong> Spot any A, K, 4 or 7 in your hand before
            anything else. Two jokers mean a guaranteed Trail.
          </li>
          <li>
            <strong className="text-white">Aim for the highest hand type.</strong> Use each joker to build the top hand
            available, as in the examples above: a Trail before a sequence, a sequence before a colour or a pair.
          </li>
          <li>
            <strong className="text-white">Rethink what &quot;strong&quot; means.</strong> Since Trails and sequences are
            common, value them as solid hands and treat a pair as a middle hand.
          </li>
          <li>
            <strong className="text-white">Read the rules screen.</strong> A quick look at how your table handles joker
            Trails and ties helps you judge every show with confidence.
          </li>
          <li>
            <strong className="text-white">Practice on free tables first.</strong> A few rounds are enough to get used to
            reading wild cards quickly.
          </li>
        </ul>
        <p>
          Want to try other formats next? Read about{" "}
          <Link href="/blog/muflis-teen-patti" className="text-amber-400 underline">Muflis Teen Patti</Link>, where the
          lowest hand wins, or{" "}
          <Link href="/blog/joker-teen-patti" className="text-amber-400 underline">Joker Teen Patti</Link>.
        </p>
      </section>

      <DeeperSections slug="ak47-teen-patti" />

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
