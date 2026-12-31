import React from "react";
import Link from "next/link";
import { updatedMonth } from "./pageInfo";
import BlindSeenCalculator from "@/app/components/tools/BlindSeenCalculator";
import Sources from "@/content/Sources";

const SLUG = "teen-patti-blind-vs-seen";

const faqs = [
  {
    q: "What is the difference between blind and seen in Teen Patti?",
    a: "Blind means you bet without looking at your three cards. Seen, also called chaal, means you have looked at your cards before you bet. A blind bet costs half of what a seen player pays.",
  },
  {
    q: "Is a blind bet cheaper than a seen bet?",
    a: "Yes. A blind bet costs half of a seen player's bet, and a seen bet costs at least twice the blind bet. Blind is the lower-cost way to stay in a hand early on.",
  },
  {
    q: "When should I switch from blind to seen?",
    a: "A common plan is to stay blind for the first one or two rounds at a low boot table, then look at your cards before the pot gets large. Once you are seen, play hands that can win a show.",
  },
  {
    q: "Can I look at my cards in the first round?",
    a: "Yes. You can look at your cards at any point, and once you do, your bets count as seen. Looking early means you pay the seen amount from that round on.",
  },
  {
    q: "What does chaal mean in Teen Patti?",
    a: "Chaal is the word for a seen bet, which you place after looking at your cards. The seen amount is at least twice the blind amount at the same table.",
  },
  {
    q: "What is the blind rule in Teen Patti?",
    a: "A blind player bets without looking at their cards, and pays from 1 to 2 times the current stake. A seen player pays from 2 to 4 times the current stake. You can look at your cards when your turn comes, and you are a seen player from then on.",
  },
  {
    q: "Can a seen player ask for a show against a blind player?",
    a: "Not under the classic rules. If two players are left and one is still blind, the seen player can only bet or pack. The blind player can ask for a show by paying the current stake.",
  },
  {
    q: "How many times can you play blind in Teen Patti?",
    a: "The classic rules set no limit. Some tables allow a fixed number of blind turns, such as three, and then you must look at your cards. Check the rules screen or agree before you start.",
  },
  {
    q: "Can a blind player ask for a side show?",
    a: "No. A side show is for seen players, because both players must know their cards to compare them.",
  },
  {
    q: "What are the chances my blind cards are good?",
    a: "Three unseen cards are a Pair or better 25.61% of the time (about 1 in 4), a Colour or better 8.67% and a Sequence or better 3.71% (about 1 in 27). The other 74.39% are High Card hands.",
  },
];

const compare: [string, string, string][] = [
  ["When you act", "Before you look at your cards", "After you have looked at your cards"],
  ["Cost of a bet", "Half of a seen player's bet", "At least twice the blind bet"],
  ["What others know", "They cannot read your hand", "They know you can see your hand"],
  ["Main benefit", "Lower cost in early rounds", "You can fold weak hands before the pot grows"],
  ["Best used", "First one or two rounds at low boot tables", "Once you have a hand that can win a show"],
];

const example: [string, string, string, string][] = [
  ["Boot", "₹10 (paid by every player before the deal)", "Sets the stakes at this table", "Not a chaal bet"],
  ["Round 1", "Priya plays blind and bets ₹10", "Half of the seen bet", "Cards still face down"],
  ["Round 2", "Priya looks at her cards and bets ₹20", "Seen bet, at least twice the blind bet", "Now she can judge her hand"],
  ["Choice", "If she had looked in round 1, that bet would be ₹20", "Going blind saved ₹10 in that round", "Looking early costs more"],
];

const limits: [string, string, string][] = [
  ["Smallest bet", "1 × the current stake", "2 × the current stake"],
  ["Largest bet", "2 × the current stake", "4 × the current stake"],
  ["Stake for the next player", "The amount you bet", "Half the amount you bet"],
  ["Asking for a show", "Yes, for 1 × the stake", "Only if the other player is seen, for 2 × the stake"],
  ["Asking for a side show", "No", "Yes, with the player before you"],
];

const round: [string, string, string, string][] = [
  ["Start", "Four players put in a boot of 10", "10", "40"],
  ["Asha, blind", "Bets 10, the smallest blind bet", "10", "50"],
  ["Bala", "Looks at his cards and packs", "10", "50"],
  ["Chitra, seen", "Can bet 20 to 40. Bets 40, so the stake becomes half of that", "20", "90"],
  ["Dev, blind", "Can bet 20 to 40. Bets 20", "20", "110"],
  ["Asha, now seen", "Looks at her cards. Can bet 40 to 80. Bets 40", "20", "150"],
  ["Chitra", "Packs, so two players are left", "20", "150"],
  ["Dev, blind", "Pays 20 and asks for a show. The better hand takes the pot", "20", "170"],
];

const th = "p-3 text-left text-xs uppercase tracking-wider text-amber-300 font-semibold";

export default function TeenPattiBlindVsSeen() {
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
          Strategy • Updated {updatedMonth(SLUG)}
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          Teen Patti Blind vs Seen (Chaal): What Each Means and When to Use It
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          In Teen Patti you can bet before you look at your three cards, or after. Blind and seen (chaal) are the two ways to
          play a hand, and they cost different amounts. This guide explains each one, the stake difference, a comparison table
          and a simple betting example.
        </p>
        <p className="text-sm">
          Hindi में पढ़ें:{" "}
          <Link href="/blog/teen-patti-blind-vs-seen-hindi" hrefLang="hi-IN" className="text-amber-400 underline">
            Blind vs Seen हिंदी में (हिंदी गाइड)
          </Link>
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">Short answer</h2>
        <p>
          <strong className="text-white">Blind</strong> means betting without looking at your cards.{" "}
          <strong className="text-white">Seen (chaal)</strong> means betting after you have looked. A blind bet costs half of a
          seen player&apos;s bet, so staying blind is the lower-cost way to stay in a hand early on. Your unseen cards are a{" "}
          <strong className="text-white">Pair or better only 1 time in 4 (25.61%)</strong>; the other 3 times they are High Card.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">What does blind mean in Teen Patti?</h2>
        <p>
          Playing blind means you stay in the hand without looking at your three cards. Your cards stay face down, and you
          decide on the basis of the table, the pot and the players who have acted before you. Each player is dealt three
          cards, so a blind player is still in the same hand as everyone else.
        </p>
        <p>
          The main advantage is cost. A blind bet is half of what a seen player pays, which keeps your chips working for longer.
          Opponents also cannot tell how strong your hand is, so they have less to go on when they decide how to act.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">What does seen (chaal) mean?</h2>
        <p>
          Playing seen, also called chaal, means you have looked at your cards before you bet. From that point, your bets are
          seen bets, and each one costs at least twice the blind bet at the same table.
        </p>
        <p>
          Looking at your cards gives you control. You know exactly what you hold, so you can fold a weak hand before the pot
          grows, or keep playing a hand that can win a show. When you pack, you leave the hand, and the amount you already put
          in stays in the pot.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">The stake difference: blind is half of seen</h2>
        <p>
          The rule to remember is simple. A blind bet costs half of a seen player&apos;s bet, and a seen bet costs at least twice
          the blind bet. If a seen bet at your table is ₹20, the blind bet is ₹10. The same pattern holds at any boot value,
          so the table&apos;s boot sets the size of the stakes while the blind to seen ratio stays the same.
        </p>
        <p>
          The boot itself is the fixed amount every player puts into the pot before the deal. It is separate from the chaal
          bets that follow. Check the table&apos;s rules screen for how the boot and the first bet are shown on that table.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Blind and seen betting limits</h2>
        <p>
          Every bet is measured against the <strong className="text-white">current stake</strong>. It starts as the boot
          amount and changes with each bet. These are the classic limits:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[560px]">
            <thead className="bg-slate-900/80">
              <tr><th className={th}>Rule</th><th className={th}>Blind</th><th className={th}>Seen (chaal)</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {limits.map(([p, b, s]) => (
                <tr key={p}><td className="p-3 font-semibold text-white">{p}</td><td className="p-3">{b}</td><td className="p-3">{s}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          The third row is the one people miss. If a seen player bets 40, the stake becomes 20, not 40. The next blind player
          can stay in for 20.
        </p>
        <h3 className="text-lg font-semibold text-white">Blind and seen bet calculator</h3>
        <BlindSeenCalculator />
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Blind vs seen: comparison table</h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[560px]">
            <thead className="bg-slate-900/80">
              <tr>
                <th className={th}>Point</th>
                <th className={th}>Blind</th>
                <th className={th}>Seen (chaal)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {compare.map(([p, b, s]) => (
                <tr key={p}>
                  <td className="p-3 font-semibold text-white">{p}</td>
                  <td className="p-3">{b}</td>
                  <td className="p-3">{s}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Worked betting example with a ₹10 boot</h2>
        <p>
          Suppose a table has a ₹10 boot. In this example, a blind bet is ₹10 and a seen bet is ₹20, which matches the rule
          that blind costs half of seen. Priya sits at this table and takes these two steps.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[640px]">
            <thead className="bg-slate-900/80">
              <tr>
                <th className={th}>Step</th>
                <th className={th}>What happens</th>
                <th className={th}>Cost</th>
                <th className={th}>Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {example.map(([s, w, c, n]) => (
                <tr key={s}>
                  <td className="p-3 font-semibold text-white">{s}</td>
                  <td className="p-3">{w}</td>
                  <td className="p-3">{c}</td>
                  <td className="p-3">{n}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          In round 1, Priya stays blind and pays ₹10. In round 2, she looks at her cards and pays the seen bet of ₹20. Over these
          two rounds, the blind choice kept ₹10 in her pocket that she would otherwise have paid. This is only an illustration.
          The amounts and how the boot combines with the first bet can differ by app, so check the table&apos;s rules screen.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">A full round with blind and seen players</h2>
        <p>Follow one hand from the boot to the show. The amounts are chips, and everyone sits in the order shown.</p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[560px]">
            <thead className="bg-slate-900/80">
              <tr><th className={th}>Player</th><th className={th}>What they do</th><th className={th}>Stake after</th><th className={th}>Pot</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {round.map(([p, w, s, pot], i) => (
                <tr key={i}><td className="p-3 font-semibold text-white">{p}</td><td className="p-3">{w}</td><td className="p-3">{s}</td><td className="p-3">{pot}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Dev never looked at his cards, so his show cost only 20. Asha was seen and Dev was blind, so she could not have asked
          for the show herself.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">What are your blind cards likely to be?</h2>
        <p>
          Playing blind means betting on cards you have not seen. These are the exact chances, counted over all 22,100
          possible hands, of what you will find when you finally look:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-sm min-w-[480px]">
            <caption className="sr-only">Chance that three unseen cards make at least this hand</caption>
            <thead className="bg-slate-900 text-amber-300">
              <tr><th scope="col" className="p-3">Your cards are at least</th><th scope="col" className="p-3 text-right">Chance</th><th scope="col" className="p-3 text-right">About 1 in</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800 tabular-nums">
              <tr><th scope="row" className="p-3 text-white font-semibold">Pair or better</th><td className="p-3 text-right">25.61%</td><td className="p-3 text-right">4</td></tr>
              <tr><th scope="row" className="p-3 text-white font-semibold">Colour or better</th><td className="p-3 text-right">8.67%</td><td className="p-3 text-right">12</td></tr>
              <tr><th scope="row" className="p-3 text-white font-semibold">Sequence or better</th><td className="p-3 text-right">3.71%</td><td className="p-3 text-right">27</td></tr>
              <tr><th scope="row" className="p-3 text-white font-semibold">Pure Sequence or better</th><td className="p-3 text-right">0.45%</td><td className="p-3 text-right">221</td></tr>
              <tr><th scope="row" className="p-3 text-white font-semibold">Trail</th><td className="p-3 text-right">0.24%</td><td className="p-3 text-right">425</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          So a blind player is usually holding a High Card hand. That is why the blind stake is lower: you pay less while you
          bet without information.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">When does playing blind make sense?</h2>
        <p>
          Blind play suits the early rounds, especially at low boot tables where the pot is still small. Staying blind for the
          first one or two rounds lets you see how other players act before you commit to a seen bet.
        </p>
        <ul className="space-y-2 list-disc pl-6">
          <li><strong className="text-white">The pot is still small:</strong> a blind bet keeps the cost of staying in low while the hand develops.</li>
          <li><strong className="text-white">You want to watch the table:</strong> seeing who bets blind, who looks early and who folds tells you about the other players.</li>
          <li><strong className="text-white">You are at a low boot table:</strong> the stakes are smaller, so blind play fits a slower start.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">When does playing seen make sense?</h2>
        <p>
          Seen play suits the stage when the pot has grown and your hand decisions matter more. Once you have looked, you can
          judge your cards and choose the right move.
        </p>
        <ul className="space-y-2 list-disc pl-6">
          <li><strong className="text-white">The pot is getting large:</strong> looking at your cards lets you fold a weak hand before the bets climb further.</li>
          <li><strong className="text-white">You hold a hand that can win a show:</strong> once seen, play hands that have a real chance in a show.</li>
          <li><strong className="text-white">You want to use a side show:</strong> a side show between two seen players can remove one opponent. Read our{" "}
            <Link href="/blog/teen-patti-side-show" className="text-amber-400 underline">side show guide</Link> for how it works.</li>
        </ul>
        <p>
          New to the other terms, like pack, show and pot limit? The{" "}
          <Link href="/blog/teen-patti-terms" className="text-amber-400 underline">Teen Patti terms guide</Link> explains each
          one in plain words.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Tips for choosing between blind and seen</h2>
        <ol className="space-y-2 list-decimal pl-6">
          <li><strong className="text-white">Start blind at low boot tables.</strong> It gives you time to read the table.</li>
          <li><strong className="text-white">Look before the pot grows.</strong> Seeing your cards earlier helps you decide with more information.</li>
          <li><strong className="text-white">Know the table&apos;s pot limit.</strong> When bets reach the maximum, all remaining players show.</li>
          <li><strong className="text-white">Watch habits as well as cards.</strong> Note who plays blind and who only plays seen.</li>
        </ol>
        <p>
          For more practical ideas, read the{" "}
          <Link href="/blog/teen-patti-bluffing-tips" className="text-amber-400 underline">Teen Patti bluffing tips</Link> guide.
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

      <p className="text-xs text-slate-400">
        For players 18+ only. Set a budget and play for fun. Read our{" "}
        <Link href="/responsible-gaming" className="text-amber-400 underline">Responsible Gaming</Link> page.
      </p>
    </article>
  );
}
