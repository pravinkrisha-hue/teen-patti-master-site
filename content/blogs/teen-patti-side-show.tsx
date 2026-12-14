import React from "react";
import Link from "next/link";
import DeeperSections from "./deeperSections";
import { updatedMonth } from "./pageInfo";

const SLUG = "teen-patti-side-show";

const faqs = [
  {
    q: "What is a side show in Teen Patti?",
    a: "A side show is a private comparison between two seen players. If the player who receives the request accepts, the two compare cards privately, the weaker hand folds and the stronger hand stays in the round.",
  },
  {
    q: "Who can ask for a side show?",
    a: "A seen player can ask the seen player just before them in turn order. The rule covers seen players only, and the request goes to that one player.",
  },
  {
    q: "Can the other player refuse a side show?",
    a: "Yes. The player who receives the request may refuse. If they do, the two hands are not compared.",
  },
  {
    q: "Is a side show the same as a show?",
    a: "No. A show happens when only two players are left, and the stronger hand wins the pot. A side show happens during the round, and it only decides which of two seen players stays in.",
  },
  {
    q: "How is a tie handled in a side show?",
    a: "This guide does not set out a tie rule or the cost of a side show, because tables may differ. Open the table's rules screen to see how that table handles both.",
  },
  {
    q: "What are my chances of winning a side show?",
    a: "Against one random hand, a mixed 9-8-7 Sequence wins 97.7% of the time, A-A-7 wins 91.1%, 2-2-5 wins 74.2% and K-9-5 of mixed suits wins 49.5%. A seen player who stays in usually holds better than a random hand, so treat these as the best case.",
  },
];

const comparison: [string, string, string][] = [
  ["When it happens", "During the round, between two seen players", "When only two players are left"],
  ["Who asks", "A seen player, asking the seen player just before them", "One of the two remaining players"],
  ["Cards", "The two compare cards privately", "Both players reveal their cards"],
  ["Result", "The weaker hand folds and the stronger hand stays in", "The stronger hand wins the pot"],
];

const th = "p-3 text-left text-xs uppercase tracking-wider text-amber-300 font-semibold";

export default function TeenPattiSideShow() {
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
          Teen Patti Side Show Rules: Who Can Ask and When the Other Player Can Refuse
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          A side show lets two seen players compare cards privately during a Teen Patti round. This guide covers who can ask,
          when the other player can refuse, what happens after, how a side show differs from a show, and when it fits your
          game. For the basics first, read the{" "}
          <Link href="/blog/teen-patti-master-game" className="text-amber-400 underline">Teen Patti Master game guide</Link>.
        </p>
        <p className="text-sm">
          Hindi में पढ़ें:{" "}
          <Link href="/blog/teen-patti-side-show-hindi" hrefLang="hi-IN" className="text-amber-400 underline">
            Side show के नियम (हिंदी गाइड)
          </Link>
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">Short answer</h2>
        <p>
          A seen player can ask the seen player just before them for a side show. If that player accepts, the two{" "}
          <strong className="text-white">compare cards privately, the weaker hand folds and the stronger hand stays in</strong>.
          The other player may refuse the request. The stronger hand usually decides it: a Pair of Aces beats{" "}
          <strong className="text-white">91.1%</strong> of the hands an opponent could hold, while a King-high hand beats only{" "}
          <strong className="text-white">49.5%</strong>.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">What is a side show in Teen Patti?</h2>
        <p>
          A side show is a private check between two players who have both looked at their cards. It does not end the whole
          round. It only decides which of the two stays in. Because the comparison is private, the two players learn the
          result without a full reveal at the table.
        </p>
        <p>
          The move is useful because it can remove one opponent from the hand. To know when that makes sense, you first need
          to know who is allowed to ask.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Who can ask for a side show</h2>
        <p>
          A seen player can ask the seen player who acts just before them. Both players must be seen. The rule covers seen
          players only, so the request always travels from one seen player to the seen player before them.
        </p>
        <p>
          Turn order decides the request. Look at who acted just before you. If that player is also seen, you can ask them.
          You cannot ask a player who acted before them, or one who acts after you, under this rule.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">When the other player can refuse</h2>
        <p>
          The player who receives the request does not have to agree. They may refuse, and in that case the two hands are not
          compared. Acceptance is the only route to the comparison.
        </p>
        <ul className="space-y-2 list-disc pl-6">
          <li>
            <strong className="text-white">If they accept:</strong> the two players compare cards privately and the result
            follows the next section.
          </li>
          <li>
            <strong className="text-white">If they refuse:</strong> no cards are compared. The request ends there.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">What happens after a side show</h2>
        <ol className="space-y-2 list-decimal pl-6">
          <li><strong className="text-white">The two players compare cards privately.</strong></li>
          <li><strong className="text-white">The weaker hand folds</strong> and leaves the round.</li>
          <li><strong className="text-white">The stronger hand stays in</strong> and the round continues with the rest of the table.</li>
        </ol>
        <p>
          To judge which hand is stronger, use the{" "}
          <Link href="/blog/teen-patti-sequence-list-english" className="text-amber-400 underline">Teen Patti hand rankings</Link>.
          Trail is the highest, followed by Pure Sequence, Sequence, Colour, Pair and High Card. The <Link href="/tools/hand-rankings-chart" className="text-amber-400 underline">Teen Patti hand chart</Link> shows each one with cards.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Side show vs show</h2>
        <p>
          Both moves compare hands, but they happen at different points in the game and have different results.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[520px]">
            <thead className="bg-slate-900/80">
              <tr>
                <th className={th}>Feature</th>
                <th className={th}>Side show</th>
                <th className={th}>Show</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {comparison.map(([f, s, w]) => (
                <tr key={f}>
                  <td className="p-3 font-semibold text-white">{f}</td>
                  <td className="p-3">{s}</td>
                  <td className="p-3">{w}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          A show is the final reveal when two players are left. A side show is a smaller, private check during the round that
          removes one of two seen players. You can read more about the{" "}
          <Link href="/blog/teen-patti-terms" className="text-amber-400 underline">Teen Patti terms</Link> used at the table.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">When a side show fits your game</h2>
        <p>
          A side show works best when you are seen and the player before you is also seen. Asking then gives you a clear
          comparison with one opponent, and it removes that opponent from the hand if their hand is weaker.
        </p>
        <ul className="space-y-2 list-disc pl-6">
          <li>
            <strong className="text-white">Check your hand first:</strong> you know what you hold because you are seen, so ask
            only when your hand is one that can win a comparison.
          </li>
          <li>
            <strong className="text-white">Read the player before you:</strong> watch how they have played. Their habits can
            guide your decision, but they do not change the rules.
          </li>
          <li>
            <strong className="text-white">Pair it with your overall plan:</strong> if you want to know when to stay blind or
            look at your cards, see the{" "}
            <Link href="/blog/teen-patti-blind-vs-seen" className="text-amber-400 underline">blind vs seen guide</Link>.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Check your table&apos;s rules</h2>
        <p>
          This guide sets out the core side show rule. It does not state how a tie is settled or what a side show costs,
          because tables may differ on those details. Open the table&apos;s rules screen before you play so you know what that
          table allows.
        </p>
        <p>
          For more on how the round works, read about{" "}
          <Link href="/blog/teen-patti-bluffing-tips" className="text-amber-400 underline">bluffing and reading opponents</Link>{" "}
          in Teen Patti.
        </p>
      </section>

      <DeeperSections slug="teen-patti-side-show" />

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
