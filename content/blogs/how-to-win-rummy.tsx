import React from "react";
import Link from "next/link";
import PlayingCard from "@/app/components/PlayingCard";
import { updatedMonth } from "./pageInfo";

const SLUG = "how-to-win-rummy";

const faqs = [
  {
    q: "How do you win rummy every time?",
    a: "No player wins every deal, because the cards you are dealt change each time. You can win more often by making your pure sequence first, cutting high cards early, watching the open pile and dropping very weak hands at the start.",
  },
  {
    q: "What is the best strategy for 13 card rummy?",
    a: "Build the pure sequence first, keep flexible middle cards such as 5, 6 and 7, discard unused Aces and face cards early, save jokers for impure sequences and sets, and track which cards have already gone to the open pile.",
  },
  {
    q: "Rummy jeetne ka tarika kya hai?",
    a: "Sabse pehle pure sequence banao, bade unused cards (A, K, Q, J) jaldi discard karo, open pile par nazar rakho aur joker ko impure sequence ya set mein use karo. Declare karne se pehle har group check karo.",
  },
  {
    q: "When should I drop in rummy?",
    a: "Drop at the very start when the hand is very weak, for example no near-sequences, no joker and many scattered high cards. A first drop costs 20 points, while a full loss later can cost up to 80 points.",
  },
  {
    q: "Which cards should I discard first in rummy?",
    a: "Discard high cards that are not part of any group or near-sequence, such as a lone King or Queen. They count 10 points each if another player declares, and they fit fewer sequences than middle cards.",
  },
  {
    q: "Should I use a joker in a pure sequence?",
    a: "No. A pure sequence cannot contain a joker. Use jokers to complete impure sequences and sets, especially where the natural card you need is hard to get.",
  },
];

type Tip = { t: string; d: string };

const tipGroups: { title: string; tips: Tip[] }[] = [
  {
    title: "At the start",
    tips: [
      { t: "Sort your cards by suit.", d: "Group hearts, spades, diamonds and clubs, then keep pairs and near-sequences side by side so you can see your options at a glance." },
      { t: "Decide early whether to play or drop.", d: "If the hand is very weak, with no near-sequences and no joker, a first drop costs only 20 points against up to 80 later." },
      { t: "Make the pure sequence your first goal.", d: "You cannot declare without it, so put your drawing effort into the suit that is closest to three in a row." },
      { t: "Cut unused high cards.", d: "A lone Ace, King, Queen or Jack counts 10 points if someone else declares. Throw them early when they do not fit a group." },
    ],
  },
  {
    title: "During the game",
    tips: [
      { t: "Keep middle cards.", d: "Cards from about 4 to 9 fit more sequences than an Ace or King. A 6♦ can join 4-5-6, 5-6-7 or 6-7-8; a K♦ only fits J-Q-K or Q-K-A." },
      { t: "Watch the open pile and opponents' picks.", d: "If a player picks up 8♣ from the open pile, they may be collecting clubs or eights. Avoid throwing them a card that fits." },
      { t: "Track which cards are gone.", d: "If both 7♠ cards in a two-deck game are already in the discard pile, stop waiting for 7♠ and rebuild that group another way." },
      { t: "Use jokers where they help most.", d: "Put jokers into impure sequences and sets, not where a natural card is easy to find. Never place one in your pure sequence." },
      { t: "Try fishing for the card you need.", d: "Discarding a card close to the one you want can make opponents think that area is safe, so they may throw the neighbour you are waiting for." },
    ],
  },
  {
    title: "Before you declare",
    tips: [
      { t: "Check every group.", d: "Confirm you have at least two sequences, one of them pure, and that every other card sits in a valid sequence or set." },
      { t: "Check jokers and Aces.", d: "Make sure no joker is inside your pure sequence and no sequence wraps around, such as K-A-2." },
      { t: "Declare calmly.", d: "A wrong show costs the full 80 points, so take a moment on the last turn rather than rushing the button." },
    ],
  },
];

const mistakes = [
  "Holding several high cards for too long while waiting for one perfect card.",
  "Building sets and impure sequences before the pure sequence is ready.",
  "Using a joker where a natural card was easy to pick up.",
  "Throwing a card that an opponent clearly needs from the open pile.",
  "Waiting for a card that has already been discarded twice.",
  "Playing out a very weak hand instead of taking the 20-point first drop.",
  "Declaring without checking each group, which turns a win into an 80-point wrong show.",
];

const tipStart = tipGroups.map((_, i) => tipGroups.slice(0, i).reduce((sum, g) => sum + g.tips.length, 0));

export default function HowToWinRummy() {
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
          Rummy strategy • Updated {updatedMonth(SLUG)}
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          How to Win Rummy: 12 Tips and Tricks for 13 Card Rummy
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          Winning at rummy comes from good habits: building the right groups first, keeping your points low and reading the
          table. These 12 rummy tips and tricks, with card pictures and two worked examples, help you play smarter from your
          very next deal.
        </p>
        <p className="text-sm">Hindi में पढ़ें:{" "}<Link href="/blog/how-to-win-rummy-hindi" hrefLang="hi-IN" className="text-amber-400 underline">Rummy jeetne ke 12 tips (हिंदी गाइड)</Link></p>
        <p className="text-sm">
          New to the game? Start with our{" "}
          <Link href="/blog/how-to-play-rummy" className="text-amber-400 underline">13 card rummy rules</Link>, or read them in
          Hindi:{" "}
          <Link href="/blog/rummy-kaise-khele" hrefLang="hi-IN" className="text-amber-400 underline">Rummy kaise khele</Link>.
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">Short answer</h2>
        <p>
          To win rummy, <strong className="text-white">make your pure sequence first</strong>, throw away unused high cards
          (A, K, Q, J count 10 points each), keep flexible middle cards, watch what opponents pick from the open pile, and
          use jokers only in impure sequences and sets. Drop very weak hands early, and check every group before you
          declare.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Start with the pure sequence</h2>
        <p>
          Every valid declaration needs at least two sequences, and one of them must be pure: three or more cards in a row of
          the same suit, with no joker. Here is a pure sequence:
        </p>
        <span className="inline-flex gap-1.5">
          <PlayingCard rank="5" suit="♥" small />
          <PlayingCard rank="6" suit="♥" small />
          <PlayingCard rank="7" suit="♥" small />
        </span>
        <p>
          Once it is done, every joker and every other card works for you, and your remaining points stay low. Our{" "}
          <Link href="/blog/pure-sequence-rummy" className="text-amber-400 underline">pure sequence guide</Link> shows more
          examples, including Ace-low and Ace-high runs.
        </p>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">12 rummy tips and tricks to win more games</h2>
        {tipGroups.map((g, gi) => (
          <div key={g.title} className="space-y-3">
            <h3 className="text-xl font-semibold text-amber-300">{g.title}</h3>
            <ol className="space-y-3">
              {g.tips.map((tip, ti) => (
                <li key={tip.t} className="relative bg-slate-900/70 border border-slate-800 rounded-xl p-4 pl-14">
                  <span className="absolute left-4 top-4 w-7 h-7 rounded-full bg-amber-400 text-slate-950 font-black text-sm flex items-center justify-center">
                    {tipStart[gi] + ti + 1}
                  </span>
                  <strong className="block text-white">{tip.t}</strong>
                  <span className="text-sm">{tip.d}</span>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Worked example 1: which card to discard?</h2>
        <p>You have drawn your 14th card and must throw one. Your hand looks like this:</p>
        <div className="flex flex-wrap gap-4">
          <span className="inline-flex gap-1.5">
            <PlayingCard rank="5" suit="♥" small />
            <PlayingCard rank="6" suit="♥" small />
            <PlayingCard rank="7" suit="♥" small />
          </span>
          <span className="inline-flex gap-1.5">
            <PlayingCard rank="9" suit="♠" small />
            <PlayingCard rank="10" suit="♠" small />
            <PlayingCard rank="" suit="J" small />
          </span>
          <span className="inline-flex gap-1.5">
            <PlayingCard rank="3" suit="♣" small />
            <PlayingCard rank="3" suit="♦" small />
            <PlayingCard rank="3" suit="♠" small />
          </span>
          <span className="inline-flex gap-1.5">
            <PlayingCard rank="7" suit="♣" small />
            <PlayingCard rank="8" suit="♣" small />
          </span>
          <span className="inline-flex gap-1.5">
            <PlayingCard rank="6" suit="♦" small />
            <PlayingCard rank="8" suit="♦" small />
          </span>
          <span className="inline-flex gap-1.5">
            <PlayingCard rank="K" suit="♦" small />
          </span>
        </div>
        <p>
          You already have a pure sequence (5♥ 6♥ 7♥), an impure sequence (9♠ 10♠ with the joker as J♠) and a set of threes.
          The open groups are 7♣ 8♣ and 6♦ 8♦, plus a lone K♦.
        </p>
        <p>
          <strong className="text-white">Discard the K♦.</strong> It does not connect to any group, and it counts 10 points
          if someone else declares. The 7♣ 8♣ pair needs a 6♣ or 9♣, and 6♦ 8♦ needs only the 7♦, so both are close to
          finished. One more card and you are ready to declare.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Worked example 2: reading the open pile</h2>
        <p>
          Earlier in the deal, the player before you picked up 8♣ from the open pile. Now you need to throw one of these two
          unused cards:
        </p>
        <span className="inline-flex gap-1.5">
          <PlayingCard rank="9" suit="♣" small />
          <PlayingCard rank="Q" suit="♥" small />
        </span>
        <p>
          <strong className="text-white">Throw the Q♥, keep the 9♣.</strong> The 8♣ pick suggests that player is building
          a club sequence, and 9♣ could complete it. The Q♥ carries more points anyway, so throwing it also lowers your
          score.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Common rummy mistakes to avoid</h2>
        <ul className="space-y-2 list-disc pl-6">
          {mistakes.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Practise to build speed</h2>
        <p>
          Free and practice tables are the best place to try these tips. You learn to sort cards quickly, spot near-sequences
          and read the open pile without the clock pressing you. In multi-deal formats such as{" "}
          <Link href="/blog/pool-rummy" className="text-amber-400 underline">pool rummy</Link>, the same habits help you
          stay in the game across many deals. Before playing for real money, set a budget and time limit; our{" "}
          <Link href="/blog/teen-patti-master-loss-recover" className="text-amber-400 underline">bankroll and limits guide</Link>{" "}
          shows a simple way to do it.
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
