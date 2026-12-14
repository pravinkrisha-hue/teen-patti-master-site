import React from "react";
import Link from "next/link";
import { updatedMonth } from "./pageInfo";

const SLUG = "pool-rummy";

const faqs = [
  {
    q: "What is pool rummy?",
    a: "Pool rummy is a format of 13 card rummy played over many deals. Your points add up from deal to deal, and you are out when your total reaches the pool limit, usually 101 or 201. The last player left wins the pool.",
  },
  {
    q: "What are the 101 pool rummy rules?",
    a: "In 101 pool you are eliminated at 101 points or more. A first drop costs 20 points, a middle drop costs 40 points, and the most you can score in one deal is 80 points. The deal winner scores 0.",
  },
  {
    q: "What is the difference between 101 and 201 pool rummy?",
    a: "The pool limit and drop costs change. 201 pool ends a player at 201 points, with a first drop of 25 and a middle drop of 50. The maximum per deal stays 80 points in both, so 201 pool games usually last more deals.",
  },
  {
    q: "How are points scored in pool rummy?",
    a: "The deal winner scores 0. Every other player counts their ungrouped cards: A, K, Q and J are 10 each, number cards are face value and jokers are 0, capped at 80 points. A wrong show scores the full 80.",
  },
  {
    q: "Can I rejoin a pool rummy game after elimination?",
    a: "Some apps offer a rejoin option or a prize split when only a few players remain. These extras differ from app to app, so open the table's rules screen before you join to see what that table allows.",
  },
];

const pools: [string, string, string, string, string][] = [
  ["101 pool", "101 points", "20 points", "40 points", "80 points"],
  ["201 pool", "201 points", "25 points", "50 points", "80 points"],
];

const scoring: [string, string][] = [
  ["Winner of the deal", "0 points"],
  ["Ace, King, Queen, Jack (ungrouped)", "10 points each"],
  ["Number cards 2 to 10 (ungrouped)", "Face value"],
  ["Jokers (wild and printed)", "0 points"],
  ["Wrong show", "80 points"],
  ["Cap for any one deal", "80 points"],
];

const example: [string, string, string, string, string][] = [
  ["Deal 1", "A declares", "0 (total 0)", "20, first drop (total 20)", "45 (total 45)"],
  ["Deal 2", "B declares", "40, middle drop (total 40)", "0 (total 20)", "30 (total 75)"],
  ["Deal 3", "A declares", "0 (total 40)", "80, wrong show (total 100)", "30 (total 105), out"],
  ["Deal 4", "B declares", "65 (total 105), out", "0 (total 100), wins", "Already out"],
];

const formats: [string, string, string][] = [
  ["Points Rummy", "One quick deal", "The winner collects points from the other players"],
  ["Pool Rummy", "Many deals until players reach the limit (often 101 or 201)", "The last player left wins the pool"],
  ["Deals Rummy", "A fixed number of deals", "The player with the most chips at the end wins"],
];

const th = "p-3 text-left text-xs uppercase tracking-wider text-amber-300 font-semibold";

export default function PoolRummy() {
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
          Pool Rummy Rules: How 101 Pool and 201 Pool Rummy Work
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          Pool rummy is the long-game version of 13 card rummy. Instead of one quick deal, you play deal after deal, your
          points keep adding up, and the last player still under the limit wins. This guide explains 101 pool and 201 pool
          rummy rules, drop costs, scoring and a full worked example.
        </p>
        <p className="text-sm">
          हिंदी में पढ़ें:{" "}
          <Link href="/blog/pool-rummy-hindi" hrefLang="hi-IN" className="text-amber-400 underline">
            Pool rummy के नियम (हिंदी गाइड)
          </Link>
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">Short answer</h2>
        <p>
          In pool rummy, each deal&apos;s points add to your running total, and{" "}
          <strong className="text-white">you are out when you reach 101 points (101 pool) or 201 points (201 pool)</strong>.
          The deal winner scores 0, others score their ungrouped cards up to 80. The last player left wins the pool.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">What is pool rummy?</h2>
        <p>
          Pool rummy uses the same 13-card rules as every other Indian rummy format. You draw and discard to build sequences
          and sets, and you need at least two sequences, one of them pure, to declare. Jokers work the same way too. If you
          are new to these basics, start with our{" "}
          <Link href="/blog/how-to-play-rummy" className="text-amber-400 underline">13 card rummy rules guide</Link> and
          the{" "}
          <Link href="/blog/pure-sequence-rummy" className="text-amber-400 underline">pure sequence explainer</Link>.
        </p>
        <p>
          What changes is how a winner is decided. In pool rummy, low points are good. Every deal you lose adds points to
          your total, and the game keeps going until only one player is left under the pool limit.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">How a pool rummy game runs</h2>
        <ol className="space-y-2 list-decimal pl-6">
          <li><strong className="text-white">Everyone starts at 0 points</strong> and plays a normal 13 card rummy deal.</li>
          <li><strong className="text-white">One player declares a valid hand</strong> and scores 0 for that deal.</li>
          <li><strong className="text-white">The other players count their ungrouped cards</strong> and add those points to their totals.</li>
          <li><strong className="text-white">Anyone who reaches the pool limit is eliminated.</strong> The rest play the next deal.</li>
          <li><strong className="text-white">The last player left wins the pool.</strong></li>
        </ol>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">101 pool vs 201 pool rummy</h2>
        <p>
          Both versions use the same scoring. The pool limit and the cost of dropping are what differ:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[520px]">
            <thead className="bg-slate-900/80">
              <tr>
                <th className={th}>Format</th>
                <th className={th}>Out at</th>
                <th className={th}>First drop</th>
                <th className={th}>Middle drop</th>
                <th className={th}>Max per deal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {pools.map(([f, l, d1, d2, m]) => (
                <tr key={f}>
                  <td className="p-3 font-semibold text-white">{f}</td>
                  <td className="p-3">{l}</td>
                  <td className="p-3">{d1}</td>
                  <td className="p-3">{d2}</td>
                  <td className="p-3">{m}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Since the maximum per deal is 80 in both, a 201 pool game usually lasts more deals and gives you more room to
          recover from a bad hand. 101 pool is quicker and suits a shorter session.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Scoring and drops in pool rummy</h2>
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
          A <strong className="text-white">first drop</strong> means leaving the deal before your first draw. A{" "}
          <strong className="text-white">middle drop</strong> means leaving after you have drawn. Either way, you take the
          fixed drop cost for that deal and sit out until the next one starts.
        </p>
        <h3 className="text-xl font-semibold text-white">When dropping makes sense</h3>
        <ul className="space-y-2 list-disc pl-6">
          <li><strong className="text-white">A weak opening hand:</strong> many high cards, no pure sequence in sight and few connected cards. A first drop of 20 (or 25 in 201 pool) is much smaller than the 80 you could score.</li>
          <li><strong className="text-white">Early, not late:</strong> the first drop costs half of the middle drop, so decide quickly after you see your cards.</li>
          <li><strong className="text-white">With your total in mind:</strong> at 85 in 101 pool, a first drop of 20 would take you to 105, so playing the hand out may be the only way to stay in.</li>
        </ul>
        <p>
          Keeping score at home? Print our free{" "}
          <a href="/print/rummy-score-sheet.html" className="text-amber-400 underline">rummy score sheet</a>: 6 players, 15 deals
          and a totals row, with card values, drop points and the 80-point cap printed on the page.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Worked example: a 101 pool game with 3 players</h2>
        <p>
          Players A, B and C start at 0. Each cell shows the points for that deal, with the running total in brackets.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[640px]">
            <thead className="bg-slate-900/80">
              <tr>
                <th className={th}>Deal</th>
                <th className={th}>Result</th>
                <th className={th}>Player A</th>
                <th className={th}>Player B</th>
                <th className={th}>Player C</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {example.map(([d, r, a, b, c]) => (
                <tr key={d}>
                  <td className="p-3 font-semibold text-white">{d}</td>
                  <td className="p-3">{r}</td>
                  <td className="p-3">{a}</td>
                  <td className="p-3">{b}</td>
                  <td className="p-3">{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="space-y-2 list-disc pl-6">
          <li><strong className="text-white">Deal 3:</strong> C reaches 105 (75 + 30) and is eliminated. B is on 100 after a wrong show, just one point under the limit, and stays in.</li>
          <li><strong className="text-white">Deal 4:</strong> B declares first. A scores 65 and reaches 105 (40 + 65), so A is out.</li>
          <li><strong className="text-white">Result:</strong> B is the last player left and wins the pool, even though B was on 100 points going into the final deal.</li>
        </ul>
        <p>
          The lesson: in pool rummy, every point counts, but staying under the limit is all that matters. A single good
          deal can turn the game around.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Pool vs Points vs Deals rummy</h2>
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
        <p>New to the one-deal game? See <Link href="/blog/points-rummy" className="text-amber-400 underline">how points rummy is scored</Link>.</p>
        <p>
          Some apps add pool extras, such as rejoining after elimination or splitting the prize when only a few players
          remain. These vary by app, so check the table&apos;s rules screen before you sit down. Curious how rummy compares
          with 3-card games? See{" "}
          <Link href="/blog/teen-patti-master-vs-rummy" className="text-amber-400 underline">Teen Patti vs Rummy</Link>.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Tips for pool rummy</h2>
        <ol className="space-y-2 list-decimal pl-6">
          <li><strong className="text-white">Track every total, not just yours.</strong> A player close to the limit often plays more carefully.</li>
          <li><strong className="text-white">Build the pure sequence first.</strong> Without it, you cannot make a valid declaration.</li>
          <li><strong className="text-white">Discard unused high cards early.</strong> A, K, Q and J count 10 each if someone else declares.</li>
          <li><strong className="text-white">Check before you declare.</strong> A wrong show adds the full 80 points.</li>
          <li><strong className="text-white">Practice on free tables first</strong> to get a feel for when to drop and when to play on.</li>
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

      <p className="text-xs text-slate-400">
        For players 18+ only. Set a budget and play for fun. Read our{" "}
        <Link href="/responsible-gaming" className="text-amber-400 underline">Responsible Gaming</Link> page.
      </p>
    </article>
  );
}
