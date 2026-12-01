import React from "react";
import Link from "next/link";
import { updatedMonth } from "./pageInfo";

const SLUG = "deals-rummy";

const faqs = [
  {
    q: "What is deals rummy?",
    a: "Deals rummy is a 13 card rummy format played over a fixed number of deals, often 2 or 3. Every player starts with the same number of chips. After each deal, the losers' points are paid in chips to the deal winner, and the player with the most chips after the last deal wins.",
  },
  {
    q: "How many deals are played in deals rummy?",
    a: "The number is fixed before the game starts. Two or three deals are common, but the exact number depends on the table, so open the rules screen before you join.",
  },
  {
    q: "How are chips paid in deals rummy?",
    a: "Each losing player pays their points in chips to the deal winner, and the deal winner pays nothing. The chip value of a point is set by the table. This guide uses 1 point = 1 chip so that every step is easy to check.",
  },
  {
    q: "Does the winner of the first deal win the game?",
    a: "Not necessarily. The game goes to the player with the most chips after the last deal. A player who wins an early deal can still finish behind if they pay more chips in later deals.",
  },
  {
    q: "How is deals rummy different from pool rummy?",
    a: "Pool rummy keeps adding points until a player reaches a limit such as 101 or 201, and the last player left wins. Deals rummy plays a fixed number of deals, moves chips after each one, and the player with the most chips at the end wins.",
  },
];

const formats: [string, string, string, string][] = [
  ["Points Rummy", "One quick deal", "Points, each worth a rupee value set by the table", "The winner collects points from the other players"],
  ["Pool Rummy", "Many deals until a player reaches the limit (often 101 or 201)", "A running points total", "The last player left under the limit wins the pool"],
  ["Deals Rummy", "A fixed number of deals (often 2 or 3)", "Chips, paid to the deal winner after each deal", "The most chips after the last deal"],
];

const chips: [string, string, string, string, string][] = [
  ["Start", "160", "160", "160", "480"],
  ["Deal 1 points (A declares)", "0", "25", "80", "-"],
  ["After Deal 1", "265 (+105)", "135 (-25)", "80 (-80)", "480"],
  ["Deal 2 points (B declares)", "55", "0", "45", "-"],
  ["After Deal 2", "210 (-55)", "235 (+100)", "35 (-45)", "480"],
];

const th = "p-3 text-left text-xs uppercase tracking-wider text-amber-300 font-semibold";

export default function DealsRummy() {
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
          Deals Rummy Rules: How Chips and a Fixed Number of Deals Decide the Winner
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          Deals rummy is a 13 card rummy format played over a set number of deals, usually two or three. Everyone starts
          with the same chips. After each deal, the losers pay their points to the deal winner in chips, and the player
          with the most chips after the last deal wins. This guide explains the rules, shows how the chip count changes,
          and walks through a complete example with three players.
        </p>
        <p className="text-sm">
          हिंदी में पढ़ें:{" "}
          <Link href="/blog/deals-rummy-hindi" hrefLang="hi-IN" className="text-amber-400 underline">
            Deals rummy के नियम (हिंदी गाइड)
          </Link>
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">Short answer</h2>
        <p>
          In deals rummy, you play a <strong className="text-white">fixed number of deals</strong> and every player starts
          with the same chips. After each deal, the losers&apos; points are paid in chips to the deal winner. The{" "}
          <strong className="text-white">player with the most chips after the last deal wins</strong>.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">What is deals rummy?</h2>
        <p>
          Deals rummy uses the same 13 card rules as every other Indian rummy format. You draw and discard to build
          sequences and sets, and you need at least two sequences, one of them pure, to declare. If the basics are new to
          you, start with our{" "}
          <Link href="/blog/how-to-play-rummy" className="text-amber-400 underline">how to play rummy guide</Link>.
        </p>
        <p>
          The difference is in the scoring. Points rummy is settled in one deal. Pool rummy adds points across many deals
          until a player reaches a limit. Deals rummy plays a set number of deals and keeps the score in chips, so every
          deal moves chips from one player to another.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">How a deals rummy game runs</h2>
        <ol className="space-y-2 list-decimal pl-6">
          <li><strong className="text-white">The number of deals is set.</strong> The table decides how many deals the game lasts, often 2 or 3. Check the rules screen.</li>
          <li><strong className="text-white">Everyone starts with equal chips.</strong> Each player begins with the same number of chips.</li>
          <li><strong className="text-white">A 13 card deal is played.</strong> The deal ends when a player declares a valid hand.</li>
          <li><strong className="text-white">The losers&apos; points are counted.</strong> The deal winner scores 0. Every other player counts their ungrouped cards, with at most 80 points in one deal.</li>
          <li><strong className="text-white">Points are paid in chips.</strong> Each losing player pays their points in chips to the deal winner.</li>
          <li><strong className="text-white">Chips are counted after the last deal.</strong> The player with the most chips wins.</li>
        </ol>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">How chips move after each deal</h2>
        <p>
          The deal winner scores 0 points, so the winner pays nothing and only receives chips. Each losing player pays the
          points counted from their ungrouped cards. Under the 13 card scoring rules, one deal can cost a player at most 80
          points, and the same cap applies here.
        </p>
        <p>
          The chip value of a point is set by the table. This guide uses 1 point = 1 chip so that each step is easy to
          follow. For a full guide to counting, see{" "}
          <Link href="/blog/rummy-points-calculation" className="text-amber-400 underline">rummy points calculation</Link>.
        </p>
        <p>
          Check the chip total after every deal. Chips only move from the losers to the deal winner, so under this rule the
          total at the table stays the same all game. If your total does not match, recount the points.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Worked example: 2 deals, 3 players, 160 chips each</h2>
        <p>
          Players A, B and C each start with 160 chips, so the table holds 480 chips at the start. A wins Deal 1 and B wins
          Deal 2. The table below shows the points scored in each deal and the chip stack after it. The last column checks
          that the total is still 480.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[600px]">
            <thead className="bg-slate-900/80">
              <tr>
                <th className={th}>Stage</th>
                <th className={th}>Player A</th>
                <th className={th}>Player B</th>
                <th className={th}>Player C</th>
                <th className={th}>Chip total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {chips.map(([s, a, b, c, t]) => (
                <tr key={s}>
                  <td className="p-3 font-semibold text-white">{s}</td>
                  <td className="p-3">{a}</td>
                  <td className="p-3">{b}</td>
                  <td className="p-3">{c}</td>
                  <td className="p-3">{t}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="space-y-2 list-disc pl-6">
          <li>
            <strong className="text-white">Start:</strong> 160 + 160 + 160 = 480 chips.
          </li>
          <li>
            <strong className="text-white">Deal 1:</strong> A declares. B counts 25 points and pays 25 chips to A. C counts
            80 points, the most for one deal, and pays 80 chips to A. A has 160 + 25 + 80 = 265. B has 160 - 25 = 135. C has
            160 - 80 = 80. Check: 265 + 135 + 80 = 480.
          </li>
          <li>
            <strong className="text-white">Deal 2:</strong> B declares. A counts 55 points and pays 55 chips to B. C counts
            45 points and pays 45 chips to B. A has 265 - 55 = 210. B has 135 + 55 + 45 = 235. C has 80 - 45 = 35. Check:
            210 + 235 + 35 = 480.
          </li>
          <li>
            <strong className="text-white">Result:</strong> the game is over after two deals. B has the most chips, 235, so
            B wins.
          </li>
        </ul>
        <p>
          Notice that A won Deal 1 but did not win the game. A had the most chips after one deal, then paid 55 chips in
          Deal 2. Winning a deal brings chips in, but the chip count after the last deal decides the game.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Deals rummy vs points rummy and pool rummy</h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[640px]">
            <thead className="bg-slate-900/80">
              <tr>
                <th className={th}>Format</th>
                <th className={th}>Length</th>
                <th className={th}>Score</th>
                <th className={th}>How you win</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {formats.map(([f, l, s, w]) => (
                <tr key={f}>
                  <td className="p-3 font-semibold text-white">{f}</td>
                  <td className="p-3">{l}</td>
                  <td className="p-3">{s}</td>
                  <td className="p-3">{w}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Points rummy is a single quick deal, so the result is settled in one round. For those rules, read{" "}
          <Link href="/blog/points-rummy" className="text-amber-400 underline">points rummy</Link>. Pool rummy totals
          points across many deals and ends a player&apos;s game at the limit, which is covered in our{" "}
          <Link href="/blog/pool-rummy" className="text-amber-400 underline">pool rummy rules</Link> guide. Deals rummy
          fixes the number of deals and moves chips after each one.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Tips for deals rummy</h2>
        <ol className="space-y-2 list-decimal pl-6">
          <li><strong className="text-white">Track every chip stack, not just your own.</strong> Chips move after each deal, so check the table after every result.</li>
          <li><strong className="text-white">Build the pure sequence first.</strong> Without it, you cannot make a valid declaration.</li>
          <li><strong className="text-white">Discard unused high cards early.</strong> A, K, Q and J count 10 each when someone else declares.</li>
          <li><strong className="text-white">Check before you declare.</strong> A wrong show scores the full 80 points.</li>
          <li><strong className="text-white">Plan for the last deal.</strong> The chip count after the final deal decides the game, so one strong deal is not enough on its own.</li>
        </ol>
        <p>
          For more strategy, read our guide on{" "}
          <Link href="/blog/how-to-win-rummy" className="text-amber-400 underline">how to win at rummy</Link>.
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

      <p className="text-xs text-slate-500">
        For players 18+ only. Set a budget and play for fun. Read our{" "}
        <Link href="/responsible-gaming" className="text-amber-400 underline">Responsible Gaming</Link> page.
      </p>
    </article>
  );
}
