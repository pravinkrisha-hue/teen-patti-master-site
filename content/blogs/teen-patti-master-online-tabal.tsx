import React from "react";
import Image from "next/image";
import Link from "next/link";
import { AUTHOR, personSchema, publisherRef } from "@/app/siteTeam";

const PAGE_URL = "https://www.techtonis.com/blog/teen-patti-master-online";
const TITLE = "Teen Patti Master Online Tables: Types and How to Choose";

const tables = [
  ["Classic", "Standard rules: boot, Blind and Seen (Chaal), Side Show and Show.", "Learning the game; most hand values are as you expect."],
  ["Muflis (Lowball)", "Hand rankings are reversed: the lowest hand wins.", "Re-learn which hands are strong before you bet."],
  ["AK47", "Every Ace, King, 4 and 7 is wild.", "Big hands become common, so a pair is weak here."],
  ["Joker", "A card chosen at random each hand acts as a wild card.", "Expect more Trails and Sequences than usual."],
  ["Private table", "A room you create and share with friends using a code.", "Playing with people you know, at stakes you agree on."],
];

const faqs = [
  {
    q: "How do I join an online table in Teen Patti Master?",
    a: "Open the lobby, pick a game type such as Classic or Muflis, then choose a table by its boot amount. The app seats you with other players and deals the next hand.",
  },
  {
    q: "What is the boot amount?",
    a: "The boot is the compulsory starting bet every player puts into the pot before cards are dealt. It also sets the size of the first bets, so a higher boot means a more expensive table.",
  },
  {
    q: "Are the other players at online tables real?",
    a: "The app says tables are played against other users. We can't verify this from outside the app, and some apps are known to fill tables with bots. Treat any claim about opponents with caution.",
  },
];

export default function TeenPattiMasterOnlineTabal() {
  return (
    <article className="max-w-4xl mx-auto py-6 text-slate-300 font-sans leading-relaxed space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Article",
              headline: TITLE,
              url: PAGE_URL,
              image: "https://www.techtonis.com/teen-patti-master-online.webp",
              datePublished: "2026-10-05",
              dateModified: "2026-11-28",
              inLanguage: "en-IN",
              author: personSchema(AUTHOR),
              publisher: publisherRef,
            },
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            },
          ]),
        }}
      />

      <header className="space-y-5 border-b border-slate-800 pb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
          Game modes • Online tables
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">{TITLE}</h1>
        <div className="flex justify-center">
          <Image
            src="/teen-patti-master-online.webp"
            alt="Teen Patti Master online table types: Classic, Muflis, AK47, Joker and private tables"
            width={512}
            height={512}
            sizes="(max-width: 560px) 100vw, 512px"
            className="w-full max-w-[512px] h-auto rounded-2xl border border-slate-800 shadow-xl"
            priority
          />
        </div>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">The short answer</h2>
        <p>
          Teen Patti Master&apos;s online lobby groups tables by game type (Classic, Muflis, AK47, Joker and private tables) and by
          boot amount, the compulsory starting bet. Beginners should start with Classic at the lowest boot, because wild-card and
          lowball tables change which hands are strong.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Table types at a glance</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border border-slate-800 rounded-xl overflow-hidden">
            <thead className="bg-slate-800 text-amber-300 text-xs uppercase">
              <tr><th className="p-3">Table</th><th className="p-3">What changes</th><th className="p-3">What it means for you</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800 bg-slate-900/60">
              {tables.map(([name, rule, tip]) => (
                <tr key={name}>
                  <td className="p-3 font-semibold text-white">{name}</td>
                  <td className="p-3">{rule}</td>
                  <td className="p-3 text-slate-400">{tip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Each variation is explained in detail in our <Link href="/blog/teen-patti-variations" className="text-amber-400 underline">Teen Patti variations guide</Link>.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">How a hand plays out at an online table</h2>
        <ol className="space-y-3 list-decimal pl-6">
          <li>Every player puts the <strong className="text-white">boot</strong> into the pot and gets three cards face down.</li>
          <li>Players act in turn, clockwise. A <strong className="text-white">blind</strong> player bets without looking; a <strong className="text-white">seen</strong> player has looked and must bet at least twice the blind stake.</li>
          <li>A seen player can ask the previous seen player for a <strong className="text-white">Side Show</strong>: a private comparison where the weaker hand packs.</li>
          <li>Players who don&apos;t want to continue <strong className="text-white">pack</strong> (fold).</li>
          <li>When two players are left, either can ask for a <strong className="text-white">Show</strong>; the better hand wins the pot.</li>
        </ol>
        <p>
          The full rules are in <Link href="/blog/teen-patti-master-game" className="text-amber-400 underline">how to play Teen Patti Master</Link>,
          and in Hindi in <Link href="/blog/teen-patti-master-kaise-khele" className="text-amber-400 underline">Teen Patti Master kaise khele</Link>.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Choosing a table</h2>
        <ul className="space-y-2 list-disc pl-6">
          <li><strong className="text-white">Pick the boot by your limit, not your hopes.</strong> A pot can grow to many times the boot in one hand.</li>
          <li><strong className="text-white">Fewer players, more decisions.</strong> At a table of three, you play more hands and bluffs work more often; at a full table, someone usually holds a real hand.</li>
          <li><strong className="text-white">Use your position.</strong> Acting after most players lets you see who packed and who stayed seen before you decide.</li>
          <li><strong className="text-white">Practise first.</strong> Free-chip and <Link href="/blog/teen-patti-master-offline" className="text-amber-400 underline">offline modes</Link> let you learn a variation without risking money.</li>
        </ul>
        <p>
          For decisions inside a hand, see our <Link href="/blog/teen-patti-master-secrets" className="text-amber-400 underline">strategy tips</Link> and the{" "}
          <Link href="/blog/teen-patti-probability" className="text-amber-400 underline">odds of each hand</Link>.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Frequently asked questions</h2>
        <div className="space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="bg-slate-900/70 border border-slate-800 rounded-xl p-4">
              <summary className="font-semibold text-white cursor-pointer">{f.q}</summary>
              <p className="mt-2">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <div className="bg-red-950/40 border border-red-500/40 rounded-2xl p-5 text-sm">
        <p>
          <strong className="text-white">18+ only.</strong> Online money games, their advertising and payments for them are banned
          in India under the 2025 Online Gaming Act, and playing for money carries a real risk of losing it.
        </p>
      </div>
    </article>
  );
}
