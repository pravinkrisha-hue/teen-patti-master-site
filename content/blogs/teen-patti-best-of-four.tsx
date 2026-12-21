import React from "react";
import Link from "next/link";
import DeeperSections from "./deeperSections";
import PlayingCard from "@/app/components/PlayingCard";
import { updatedMonth } from "./pageInfo";

const SLUG = "teen-patti-best-of-four";

const faqs = [
  {
    q: "What is Teen Patti Best of Four?",
    a: "Best of Four, also called 4 Card Teen Patti, is a variation where each player gets four cards instead of three. You play the best three of them and the fourth card is ignored.",
  },
  {
    q: "How many three-card hands can I make from four cards?",
    a: "Exactly four. Leave out each of your four cards once and you get four different three-card combinations. Check all four before you bet.",
  },
  {
    q: "Are the hand rankings different in 4 Card Teen Patti?",
    a: "No. The classic order applies: Trail, Pure Sequence, Sequence, Colour, Pair, High Card. Only the number of cards you are dealt changes.",
  },
  {
    q: "What is a Trail in cards?",
    a: "A Trail is three cards of the same rank, such as 7-7-7. It is the highest hand in Teen Patti, and A-A-A is the best Trail. In Best of Four, any three of your four cards can make it.",
  },
  {
    q: "Do blind, seen, side show and show work the same way?",
    a: "Yes. Betting, playing blind or seen, asking for a side show and calling a show all work the same as in classic Teen Patti.",
  },
  {
    q: "Are hands stronger in Best of Four?",
    a: "Yes. Counted over all 270,725 four-card hands, 54.3% make a Pair or better (25.6% in classic), 10.73% make a Sequence (3.26% in classic) and 0.93% make a Trail (0.24% in classic).",
  },
];

const steps = [
  ["Look for a Trail and a pure sequence first", "Check whether any three of your cards share a rank, or run in order in one suit."],
  ["Then check for a sequence and a colour", "Look for three cards in a row in any suits, then three cards of one suit."],
  ["Settle on a pair or high card last", "If nothing above fits, keep your best pair, or your three highest cards."],
];

type C = [string, "♠" | "♥" | "♦" | "♣"];

const examples: { id: string; title: string; cards: C[]; combos: string[]; best: string }[] = [
  {
    id: "ex-sequence",
    title: "The hidden sequence",
    cards: [["7", "♠"], ["8", "♥"], ["9", "♣"], ["9", "♦"]],
    combos: [
      "8-9-9: Pair of 9s",
      "7-9-9: Pair of 9s",
      "7♠ 8♥ 9♦: Sequence",
      "7♠ 8♥ 9♣: Sequence",
    ],
    best: "Play 7-8-9. The pair of 9s catches the eye, but a Sequence beats a Pair.",
  },
  {
    id: "ex-colour",
    title: "Colour over a pair of Kings",
    cards: [["K", "♥"], ["9", "♥"], ["4", "♥"], ["K", "♣"]],
    combos: [
      "9♥ 4♥ K♣: High Card (King)",
      "K♥ 4♥ K♣: Pair of Kings",
      "K♥ 9♥ K♣: Pair of Kings",
      "K♥ 9♥ 4♥: Colour",
    ],
    best: "Play K♥ 9♥ 4♥. A Colour ranks above a Pair, even a pair of Kings.",
  },
  {
    id: "ex-pure",
    title: "Pure sequence over a plain sequence",
    cards: [["10", "♦"], ["J", "♦"], ["Q", "♦"], ["Q", "♠"]],
    combos: [
      "J♦ Q♦ Q♠: Pair of Queens",
      "10♦ Q♦ Q♠: Pair of Queens",
      "10♦ J♦ Q♠: Sequence",
      "10♦ J♦ Q♦: Pure Sequence",
    ],
    best: "Play 10♦ J♦ Q♦. All three in one suit makes a Pure Sequence, second only to a Trail.",
  },
  {
    id: "ex-high",
    title: "No combination, so keep the highest cards",
    cards: [["A", "♣"], ["9", "♦"], ["5", "♥"], ["2", "♠"]],
    combos: [
      "9-5-2: High Card (9)",
      "A-5-2: High Card (Ace)",
      "A-9-2: High Card (Ace)",
      "A-9-5: High Card (Ace)",
    ],
    best: "Play A-9-5. With no pair, sequence or colour, drop the lowest card and keep your three highest.",
  },
];

export default function TeenPattiBestOfFour() {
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
          Teen Patti Best of Four: 4 Card Teen Patti Rules with Examples
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          In Best of Four you get one extra card, and that changes how you read your hand. Here are the four card Teen Patti
          rules, a simple 3-step way to find your best three cards, and worked examples you can check yourself.
        </p>
        <p className="text-sm">Hindi में पढ़ें:{" "}<Link href="/blog/teen-patti-best-of-four-hindi" hrefLang="hi-IN" className="text-amber-400 underline">4 Card Teen Patti के नियम (हिंदी गाइड)</Link></p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">Short answer</h2>
        <p>
          In Teen Patti Best of Four, each player gets <strong className="text-white">four cards and plays the best three</strong>;
          the fourth card is ignored. Hand rankings, blind and seen play, side show and show all work the same as classic Teen
          Patti. The skill is picking the right three, so check all four possible combinations before you bet. With four cards,{" "}
          <strong className="text-white">54.3% of hands make a Pair or better</strong>, against 25.6% in classic, and a Trail comes
          about once in 108 hands (0.93%).
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">What is 4 Card Teen Patti?</h2>
        <p>
          4 Card Teen Patti is one of the popular{" "}
          <Link href="/blog/teen-patti-variations" className="text-amber-400 underline">Teen Patti variations</Link>. The dealer
          gives every player four cards instead of three. When the hands are compared, each player uses only their best three
          cards, and the leftover card plays no part.
        </p>
        <p>
          Everything else stays familiar. The hands rank in the classic order:{" "}
          <strong className="text-white">Trail, Pure Sequence, Sequence, Colour, Pair, High Card</strong>. If you need a refresher,
          our <Link href="/blog/teen-patti-sequence-list-english" className="text-amber-400 underline">Teen Patti sequence list</Link>{" "}
          has every hand and every sequence in order.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">How to pick your best three in 3 steps</h2>
        <p>
          Four cards give you exactly four possible three-card hands: leave out each card once. Work down the ranking so you
          never miss a stronger hand hiding among your cards.
        </p>
        <ol className="space-y-3 list-decimal pl-6">
          {steps.map(([t, d]) => (
            <li key={t}>
              <strong className="text-white">{t}.</strong> {d}
            </li>
          ))}
        </ol>
        <p>
          The most common slip is spotting a pair and stopping there. A sequence or colour can sit right next to it, as the
          examples below show.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Worked examples</h2>
        <div className="space-y-4">
          {examples.map((ex) => (
            <div key={ex.id} className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 space-y-3">
              <h3 className="text-lg font-semibold text-white">{ex.title}</h3>
              <span className="inline-flex gap-1.5">
                {ex.cards.map(([r, s]) => (
                  <PlayingCard key={`${ex.id}-${r}${s}`} rank={r} suit={s} small />
                ))}
              </span>
              <ul className="list-disc pl-6 text-sm space-y-1">
                {ex.combos.map((c) => (
                  <li key={`${ex.id}-${c}`}>{c}</li>
                ))}
              </ul>
              <p>
                <strong className="text-amber-300">Best three:</strong> {ex.best}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">How hand strength shifts compared with classic</h2>
        <p>
          The extra card gives every player more ways to build a good hand, so hands are stronger on average than in classic
          Teen Patti. A hand that feels big in a three-card game can be closer to the middle of the table here.
        </p>
        <p>
          In practice, this means judging your hand against what others are likely to hold. Everyone at the table has the same
          extra choice, so a sequence, colour or better carries more weight than a lone pair.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Betting works the same as classic</h2>
        <p>
          You can play blind or seen, raise, ask for a side show, or call a show exactly as you would in a normal game. The only
          difference is the thinking you do after seeing your cards. Our{" "}
          <Link href="/blog/teen-patti-master-game" className="text-amber-400 underline">Teen Patti Master game guide</Link>{" "}
          covers the betting flow step by step.
        </p>
        <p>
          Apps can differ on small details such as tie-breaks, so open the table&apos;s rules screen once before your first hand.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Tips for playing Best of Four well</h2>
        <ul className="space-y-2 list-disc pl-6">
          <li><strong className="text-white">Check all four combinations</strong> every time, even when one looks obvious.</li>
          <li><strong className="text-white">Read in ranking order:</strong> Trail, pure sequence, sequence, colour, pair, high card.</li>
          <li><strong className="text-white">Look for hidden runs.</strong> A pair often sits beside a sequence, as in the 7-8-9-9 example.</li>
          <li><strong className="text-white">Practice on free tables first</strong> until picking your best three feels quick and natural.</li>
          <li>
            <strong className="text-white">Try other formats too,</strong> such as{" "}
            <Link href="/blog/muflis-teen-patti" className="text-amber-400 underline">Muflis Teen Patti</Link>, where the lowest hand wins.
          </li>
        </ul>
      </section>

      <DeeperSections slug="teen-patti-best-of-four" />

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
        18+ only. Set a budget and play for fun. Read our{" "}
        <Link href="/responsible-gaming" className="text-amber-400 underline">Responsible Gaming</Link> page.
      </p>
    </article>
  );
}
