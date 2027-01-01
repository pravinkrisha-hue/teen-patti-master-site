import React from "react";
import Link from "next/link";
import RummyHandsVisual from "@/app/components/RummyHandsVisual";
import PlayingCard, { type Card } from "@/app/components/PlayingCard";
import { updatedMonth } from "./pageInfo";

const SLUG = "how-to-play-rummy";

const faqs = [
  {
    q: "What are the rules for 7 card rummy?",
    a: "In basic 7 card rummy, each player gets 7 cards from one 52-card deck. On your turn you draw one card, lay down any set or run of three or more cards if you wish, and discard one. The first player to use up all their cards wins the round. Indian rummy is different: it uses 13 cards and needs a pure sequence.",
  },
  {
    q: "What are the rules of 13 card rummy?",
    a: "Each player gets 13 cards and draws and discards one card per turn. To declare, you need at least two sequences, one of them pure (no joker), and every other card in a valid sequence or set. Jokers can replace any card except inside a pure sequence, and cards left ungrouped count as points against you.",
  },
  {
    q: "How do you play rummy step by step?",
    a: "Each player gets 13 cards. On your turn, draw one card from the closed deck or the open pile, then discard one card. Keep arranging your cards into sequences and sets. When all 13 cards are in valid groups, with at least two sequences and one of them pure, discard your last card and declare.",
  },
  {
    q: "What is a pure sequence in rummy?",
    a: "A pure sequence is three or more consecutive cards of the same suit with no joker, such as 5♥ 6♥ 7♥. You must have at least one pure sequence to make a valid declaration.",
  },
  {
    q: "How many players can play 13 card rummy?",
    a: "13 card rummy is played by 2 to 6 players. Online tables usually use two decks with printed jokers; at home, two players can play with a single deck and one printed joker.",
  },
  {
    q: "How are points counted in rummy?",
    a: "Ace, King, Queen and Jack count 10 points each, number cards count their face value, and jokers count zero. The winner scores zero, and the most a player can lose in one deal is 80 points.",
  },
  {
    q: "Can an Ace be low in rummy?",
    a: "Yes. A-2-3 and Q-K-A are both valid sequences. K-A-2 is not, because a sequence cannot wrap around from King to 2.",
  },
  {
    q: "What are the best 13 card rummy tricks?",
    a: "Build your pure sequence first, keep middle cards such as 5, 6 and 7 that fit more runs, throw away unused face cards early because they count 10 points each, watch what opponents pick from the open pile, and check every group before you declare.",
  },
  {
    q: "What happens if I declare wrongly?",
    a: "A wrong show, such as declaring without a pure sequence, counts as a full 80-point loss for that deal, so check every group before you declare.",
  },
  {
    q: "Which are the 13 cards in 13 card rummy?",
    a: "There is no fixed set. Each player is dealt any 13 cards at random from the shuffled decks, and the aim is to arrange those 13 cards into valid sequences and sets.",
  },
  {
    q: "How many decks are used in 13 card rummy?",
    a: "Online tables for 2 to 6 players usually use two standard decks with printed jokers. At home, two players can play with one deck and one printed joker.",
  },
];

const glance: [string, string][] = [
  ["Players", "2 to 6"],
  ["Cards per player", "13"],
  ["Decks", "Usually 2 decks with printed jokers"],
  ["Goal", "Arrange all 13 cards into valid sequences and sets, then declare first"],
  ["To declare", "At least 2 sequences, 1 of them pure"],
  ["Time per deal", "About 5 to 15 minutes"],
];

const steps: [string, string][] = [
  ["Deal 13 cards", "Each player gets 13 cards. The rest form the closed deck, and one card is turned face up to start the open pile."],
  ["Pick the wild joker", "One card is chosen at random as the wild joker. Every card of that rank is wild for the deal, along with any printed jokers."],
  ["Draw a card", "On your turn, take one card from the closed deck or the top of the open pile."],
  ["Discard a card", "Put one card on the open pile, so you always hold 13 cards between turns."],
  ["Build your groups", "Arrange your cards into sequences and sets. Make your pure sequence first, since you can't declare without it."],
  ["Declare", "When every card fits a valid group, discard your 14th card and declare. Your hand is checked and the deal is scored."],
];

const points: [string, string][] = [
  ["Ace, King, Queen, Jack", "10 points each"],
  ["Number cards (2 to 10)", "Face value"],
  ["Jokers (wild and printed)", "0 points"],
  ["Winner of the deal", "0 points"],
  ["First drop (before your first draw)", "20 points"],
  ["Middle drop (after your first draw)", "40 points"],
  ["Wrong show / maximum per deal", "80 points"],
];

// Worked example with 8 as the wild rank. The final hand is a valid declaration; neither earlier hand is.
const dealt: Card[] = [
  ["10", "♠"], ["J", "♠"], ["Q", "♠"], ["4", "♥"], ["5", "♥"], ["3", "♦"], ["4", "♦"],
  ["7", "♣"], ["7", "♦"], ["", "J"], ["K", "♣"], ["A", "♥"], ["2", "♠"],
];

const turns: [string, string, string, string][] = [
  ["1", "6♥", "K♣", "4♥ 5♥ 6♥ is a second pure sequence, and the unused King was worth 10 points."],
  ["2", "5♦", "A♥", "3♦ 4♦ 5♦ is a third sequence. The Ace fits nothing and also counts 10 points."],
  ["3", "7♠", "2♠", "7♣ 7♦ 7♠ is a set, and the joker joins it. Every card is now in a group, so declare."],
];

const th = "p-3 text-left text-xs uppercase tracking-wider text-amber-300 font-semibold";

export default function HowToPlayRummy() {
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
          Rules guide • Updated {updatedMonth(SLUG)}
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          How to Play Rummy: 13 Card Rummy Rules for Beginners
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          Rummy is India&apos;s most popular card game. In 13 card rummy you draw and discard cards to arrange your hand into
          sequences and sets, and the first player to declare a valid hand wins the deal. This guide covers every rule, with
          card pictures, so you can play your first game today.
        </p>
        <p className="text-sm">
          हिंदी में पढ़ें:{" "}
          <Link href="/blog/rummy-kaise-khele" hrefLang="hi-IN" className="text-amber-400 underline">
            Rummy kaise khele? 13 card rummy के नियम
          </Link>
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">13 card rummy at a glance</h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[480px]">
            <tbody className="divide-y divide-slate-800">
              {glance.map(([k, v]) => (
                <tr key={k}>
                  <th scope="row" className="p-3 text-left font-semibold text-white w-2/5 bg-slate-900/60">{k}</th>
                  <td className="p-3">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="13-patti" className="space-y-3 scroll-mt-24">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">What is 13 Patti?</h2>
        <p>
          <strong className="text-white">13 Patti</strong> is another name for 13 card rummy, the game on this page.
          &quot;Patti&quot; means card, so 13 Patti is the 13-card game, just as 3 Patti (Teen Patti) is the 3-card game.
          The two play very differently: in 13 Patti you arrange all 13 cards into sequences and sets, while in{" "}
          <Link href="/blog/teen-patti-master-game" className="text-amber-400 underline">Teen Patti</Link> you bet on the
          strength of a three-card hand. Every rule below applies to 13 Patti.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Sequences and sets, with card pictures</h2>
        <p>
          Every card in a winning hand belongs to a <strong className="text-white">sequence</strong> (cards in a row of the same
          suit) or a <strong className="text-white">set</strong> (cards of the same rank). Here is what each looks like:
        </p>
        <RummyHandsVisual />
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">How to play rummy, step by step</h2>
        <ol className="grid gap-3 sm:grid-cols-2">
          {steps.map(([t, d], i) => (
            <li key={t} className="relative bg-slate-900/70 border border-slate-800 rounded-xl p-4 pl-14">
              <span className="absolute left-4 top-4 w-7 h-7 rounded-full bg-amber-400 text-slate-950 font-black text-sm flex items-center justify-center">
                {i + 1}
              </span>
              <strong className="block text-white">{t}</strong>
              <span className="text-sm">{d}</span>
            </li>
          ))}
        </ol>
      </section>

      <section id="example" className="space-y-4 scroll-mt-24">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">13 card rummy example: from the deal to a winning hand</h2>
        <p>
          Say you are dealt these 13 cards and the wild joker for the deal is 8. You already hold one pure sequence,
          10♠ J♠ Q♠, plus three pairs of cards that can grow into groups:
        </p>
        <div
          role="img"
          aria-label={`Dealt hand: ${dealt.map(([r, s]) => (s === "J" ? "Joker" : r + s)).join(" ")}`}
          className="flex flex-wrap gap-1 bg-emerald-950/60 border border-emerald-800/60 rounded-2xl p-4"
        >
          {dealt.map(([r, s], i) => (
            <PlayingCard key={i} rank={r} suit={s} small />
          ))}
        </div>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm">
            <thead className="bg-slate-900/80">
              <tr><th className={th}>Turn</th><th className={th}>Draw</th><th className={th}>Discard</th><th className={th}>Why</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {turns.map(([n, draw, drop, why]) => (
                <tr key={n}><td className="p-3 text-white">{n}</td><td className="p-3 text-white whitespace-nowrap">{draw}</td><td className="p-3 whitespace-nowrap">{drop}</td><td className="p-3">{why}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          The declared hand is 10♠ J♠ Q♠, 4♥ 5♥ 6♥, 3♦ 4♦ 5♦ and 7♣ 7♦ 7♠ with the joker. Real games usually take more
          turns, but the order is the same: pure sequence first, then the second sequence, then the rest.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Rules of 13 card rummy you need to know</h2>
        <ul className="space-y-2 list-disc pl-6">
          <li><strong className="text-white">Pure sequence:</strong> three or more consecutive cards of the same suit with no joker, such as 5♥ 6♥ 7♥. You need at least one.</li>
          <li><strong className="text-white">Impure sequence:</strong> consecutive cards of the same suit where a joker stands in for a missing card, such as 8♠ 9♠ joker J♠.</li>
          <li><strong className="text-white">Set:</strong> three or four cards of the same rank in different suits, such as Q♣ Q♦ Q♥. A joker can complete a set.</li>
          <li><strong className="text-white">Valid hand:</strong> at least two sequences, one of them pure, with every other card in a sequence or set.</li>
          <li><strong className="text-white">Ace:</strong> can be low (A-2-3) or high (Q-K-A), but a sequence cannot wrap around (K-A-2 is not valid).</li>
          <li><strong className="text-white">Jokers:</strong> the wild joker for the deal and any printed jokers can replace any card, except inside a pure sequence. See the <Link href="/blog/rummy-joker-rules" className="text-amber-400 underline">rummy joker rules</Link> with examples.</li>
          <li><strong className="text-white">Dropping:</strong> you can leave a deal early. A first drop costs 20 points and a middle drop 40 points.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">How rummy points are counted</h2>
        <p>When someone declares, every other player adds up the cards that are not in valid groups. Lower is better:</p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[420px]">
            <thead className="bg-slate-900/80">
              <tr><th className={th}>Card or situation</th><th className={th}>Points</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {points.map(([k, v]) => (
                <tr key={k}><td className="p-3 text-white">{k}</td><td className="p-3">{v}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Keeping score at home? Print our free{" "}
          <a href="/print/rummy-score-sheet.html" className="text-amber-400 underline">rummy score sheet</a>: 6 players, 15 deals
          and a totals row, with card values, drop points and the 80-point cap printed on the page. For worked hands, see{" "}
          <Link href="/blog/rummy-points-calculation" className="text-amber-400 underline">how to calculate rummy points</Link>.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Points, Pool and Deals rummy</h2>
        <ul className="space-y-2 list-disc pl-6">
          <li><strong className="text-white">Points Rummy:</strong> a single quick deal; the winner collects points from the other players. The fastest format. Read the <Link href="/blog/points-rummy" className="text-amber-400 underline">points rummy rules</Link>.</li>
          <li><strong className="text-white">Pool Rummy:</strong> players stay in across many deals until they reach a points limit, often 101 or 201. The last player left wins. See the full <Link href="/blog/pool-rummy" className="text-amber-400 underline">pool rummy rules</Link>.</li>
          <li><strong className="text-white">Deals Rummy:</strong> a fixed number of deals is played, and the player with the most chips at the end wins. Read the <Link href="/blog/deals-rummy" className="text-amber-400 underline">deals rummy rules</Link>.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Rummy with 2, 3 or 4 players</h2>
        <p>
          The rules stay the same for 2 to 6 players. With fewer players each deal moves faster and you see more of the open
          pile, so it is easier to guess what your opponent is collecting. Online tables usually use two decks with printed
          jokers; for a 2-player game at home, one deck with one printed joker works well.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">13 card rummy tricks for beginners</h2>
        <ol className="space-y-2 list-decimal pl-6">
          <li><strong className="text-white">Make the pure sequence first.</strong> Without it, no hand can be declared.</li>
          <li><strong className="text-white">Keep middle cards.</strong> 5, 6 and 7 fit more sequences than Aces or Kings.</li>
          <li><strong className="text-white">Drop unused high cards early.</strong> Each face card counts 10 points if someone else declares.</li>
          <li><strong className="text-white">Watch the open pile.</strong> Notice what opponents pick up and avoid throwing them those cards.</li>
          <li><strong className="text-white">Use jokers for impure sequences and sets,</strong> not where a natural card is easy to find.</li>
          <li><strong className="text-white">Check before you declare.</strong> A wrong show costs the full 80 points.</li>
        </ol>
        <p>
          More on this in our <Link href="/blog/pure-sequence-rummy" className="text-amber-400 underline">pure sequence guide</Link>{" "}
          and <Link href="/blog/how-to-win-rummy" className="text-amber-400 underline">12 rummy tips to win more games</Link>. New to the words used here? See the{" "}
          <Link href="/blog/rummy-terms" className="text-amber-400 underline">list of rummy terms</Link>.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Where to play and learn more</h2>
        <p>
          Practice tables are the easiest way to learn. Read our reviews of{" "}
          <Link href="/games/rummy-circle" className="text-amber-400 underline">Rummy Circle</Link> and{" "}
          <Link href="/games/junglee-rummy" className="text-amber-400 underline">Junglee Rummy</Link>, or compare the two
          favourite Indian card games in <Link href="/blog/teen-patti-master-vs-rummy" className="text-amber-400 underline">Teen Patti vs Rummy</Link>.
          Like quick 3-card rounds? Start with <Link href="/blog/teen-patti-master-game" className="text-amber-400 underline">how to play Teen Patti</Link>.
          Want a longer game? Marriage is a Nepali relative of rummy with 21 cards each, and Play Marriage explains the{" "}
          <a href="https://playmarriage.app/rules/" target="_blank" rel="noopener noreferrer" className="text-amber-400 underline">21 card Marriage rules</a>.
          Playing for money online? Our <Link href="/blog/is-teen-patti-master-legal" className="text-amber-400 underline">PROGA 2025 guide</Link> explains the law.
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
    </article>
  );
}
