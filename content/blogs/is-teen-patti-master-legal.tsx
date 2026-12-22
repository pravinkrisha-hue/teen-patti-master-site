import React from "react";
import Image from "next/image";
import Link from "next/link";
import { updatedMonth } from "./pageInfo";
import { BLOG_DATES } from "@/content/pageDates";

const SLUG = "is-teen-patti-master-legal";
const PAGE_URL = `https://www.techtonis.com/blog/${SLUG}`;

const faqs = [
  {
    q: "Is Teen Patti Master legal in India?",
    a: "Since the Promotion and Regulation of Online Gaming Act, 2025 (PROGA), online money games, including Teen Patti played for real money, are banned in India, along with their advertising and the payments that fund them. Free or social Teen Patti, where no money is staked, is outside that ban.",
  },
  {
    q: "What is PROGA 2025?",
    a: "PROGA is the short name for the Promotion and Regulation of Online Gaming Act, 2025. Parliament passed it in August 2025 and it received presidential assent on 22 August 2025. It bans online money games, their advertising and payments for them, and promotes e-sports and online social games.",
  },
  {
    q: "Will I be punished for playing Teen Patti Master for money?",
    a: "The Act's penalties are aimed at those who offer, advertise or process payments for online money games, and official summaries describe players as the people the law is meant to protect. Rules and enforcement can change, so this is general information, not legal advice.",
  },
  {
    q: "Is Teen Patti itself illegal?",
    a: "No. Teen Patti is a traditional card game. The 2025 Act targets online games where users stake money expecting to win money. Playing with free chips, offline, or socially without money is a different thing.",
  },
  {
    q: "Does skill vs chance still matter?",
    a: "Not for online money games. Before 2025, many states treated games of skill differently from games of chance. PROGA covers online money games whether they are based on skill, chance or both.",
  },
  {
    q: "Is tax charged on Teen Patti winnings?",
    a: "Yes. Under India's income-tax rules, net winnings from online games are taxed at a flat 30%, and 30% tax is deducted at source on net winnings when you withdraw or at the end of the financial year.",
  },
  {
    q: "What should I do with money already in an app wallet?",
    a: "Keep your wallet balance small and withdraw regularly to your own UPI or bank account. Our withdrawal guide walks through the steps.",
  },
  {
    q: "Is it legal to play Teen Patti offline or on free-chip tables?",
    a: "Games without real-money stakes fall outside the money-game ban. Offline practice modes and free-chip tables are a great way to enjoy the game.",
  },
];

const atAGlance = [
  ["Offering online money games", "Banned", "Up to 3 years in jail and/or a fine up to ₹1 crore"],
  ["Advertising online money games", "Banned", "Up to 2 years in jail and/or a fine up to ₹50 lakh"],
  ["Processing payments for them", "Banned for banks and payment providers", "Penalties similar to offering the games"],
  ["Playing", "Not the target of the penalties", "Summaries describe players as the people the law protects"],
  ["E-sports and online social games", "Recognised and promoted", "Overseen by a national online gaming authority"],
];

const states = [
  ["Telangana", "Banned online games played with stakes (2017 amendment)"],
  ["Andhra Pradesh", "Banned online gaming with stakes, including rummy and poker (2020 amendment)"],
  ["Tamil Nadu", "2022 law on online gambling; in 2023 the Madras High Court kept it for games of chance but not for rummy and poker"],
  ["Karnataka", "2021 ban on online games with stakes, struck down by the Karnataka High Court in 2022"],
  ["Assam and Odisha", "Older gambling laws already restricted betting on games, including skill games"],
  ["Sikkim and Nagaland", "Licensing laws that allowed some regulated online games"],
  ["Most other states", "No specific online gaming law; older public gambling acts applied"],
];

const byPlay = [
  ["Teen Patti with family and friends, no money", "Outside PROGA", "The traditional way to play, at Diwali and all year"],
  ["Free-chip or offline tables in an app", "Outside the money-game ban", "Great for practice and learning hand rankings"],
  ["Online tables played for real money", "Covered by the PROGA ban", "Applies whether the game is called skill or chance"],
  ["E-sports and online social games", "Recognised and promoted", "No money stakes from players"],
];

const th = "p-3 text-left text-xs uppercase tracking-wider text-amber-300 font-semibold";
const td = "p-3 align-top";

export default function IsTeenPattiMasterLegal() {
  return (
    <article className="max-w-4xl mx-auto py-6 text-slate-300 font-sans leading-relaxed space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Article",
              headline: "Is Teen Patti Master Legal in India? PROGA 2025 Explained",
              url: PAGE_URL,
              image: "https://www.techtonis.com/teen-patti-master-faq.webp",
              datePublished: "2026-11-01",
              dateModified: BLOG_DATES[SLUG] ?? "2026-11-01",
              author: { "@type": "Person", "@id": "https://www.techtonis.com/authors/rohan-mehta#person", name: "Rohan Mehta", url: "https://www.techtonis.com/authors/rohan-mehta" },
              publisher: { "@type": "Organization", "@id": "https://www.techtonis.com/#organization", name: "Techtonis", logo: { "@type": "ImageObject", url: "https://www.techtonis.com/icon.png" } },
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
          Legal explainer • Updated {updatedMonth(SLUG)}
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          Is Teen Patti Master Legal in India? PROGA 2025 Explained
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          For years the answer was &quot;it depends on your state&quot;. In August 2025 that changed: India passed a central law,
          the Promotion and Regulation of Online Gaming Act (PROGA), covering online money games across the country. Here is
          what the law says, how it compares with the old state rules, how winnings are taxed, and the many ways to enjoy
          Teen Patti today. This is a plain-language explainer, not legal advice.
        </p>
        <p className="text-sm">
          हिंदी में पढ़ें:{" "}
          <Link href="/blog/is-teen-patti-master-legal-hindi" hrefLang="hi-IN" className="text-amber-400 underline">
            क्या Teen Patti Master भारत में legal है?
          </Link>
        </p>
        <div className="flex justify-center">
          <Image
            src="/teen-patti-master-faq.webp"
            alt="Is Teen Patti Master legal in India — PROGA 2025 explained"
            width={512}
            height={341}
            sizes="(max-width: 560px) 100vw, 512px"
            className="w-full max-w-[512px] h-auto rounded-2xl border border-slate-800 shadow-xl"
            priority
          />
        </div>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">The short answer</h2>
        <p>
          Playing Teen Patti for <strong>real money</strong> online falls under <strong>PROGA 2025</strong>, which bans online
          money games in India, whether they are based on skill, chance or both, and also bans advertising them and processing
          payments for them. Teen Patti with <strong>free chips, offline or socially</strong>, with no money at stake, is outside
          that ban.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">PROGA 2025 at a glance</h2>
        <p>
          Parliament passed the Act in August 2025 and it received presidential assent on 22 August 2025. It applies to
          services offered to people in India, including those run from abroad. Here is what it covers:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[560px]">
            <thead className="bg-slate-900/80">
              <tr><th className={th}>Activity</th><th className={th}>Under PROGA</th><th className={th}>Details</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {atAGlance.map(([a, b, c]) => (
                <tr key={a}><td className={`${td} font-semibold text-white`}>{a}</td><td className={td}>{b}</td><td className={td}>{c}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-slate-400">
          Penalties are taken from the Act and the government&apos;s press note; repeat offences carry higher minimums.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Skill vs chance: what changed</h2>
        <p>
          Before 2025, the big question was whether a game was mainly <strong className="text-white">skill</strong> or mainly{" "}
          <strong className="text-white">chance</strong>. In 1967 the Supreme Court held that rummy is mainly a game of skill, and
          many skill-based games with entry fees were allowed in most states on that basis.
        </p>
        <p>
          PROGA changes the test for online play. It defines an online money game as one played by paying fees or depositing
          money expecting to win money, <strong className="text-white">whether it is based on skill, chance or both</strong>. So
          for online real-money tables, the skill argument no longer decides the answer.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">State rules before 2025</h2>
        <p>
          Before the central law, each state set its own rules. That is why older articles say &quot;Teen Patti is legal
          except in some states&quot;. Since August 2025, PROGA applies across India to online money games.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[520px]">
            <thead className="bg-slate-900/80">
              <tr><th className={th}>State</th><th className={th}>Position before PROGA</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {states.map(([s, p]) => (
                <tr key={s}><td className={`${td} font-semibold text-white whitespace-nowrap`}>{s}</td><td className={td}>{p}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Legal status by type of play</h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[560px]">
            <thead className="bg-slate-900/80">
              <tr><th className={th}>How you play</th><th className={th}>Status</th><th className={th}>Good to know</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {byPlay.map(([a, b, c]) => (
                <tr key={a}><td className={`${td} font-semibold text-white`}>{a}</td><td className={td}>{b}</td><td className={td}>{c}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Tax on Teen Patti winnings</h2>
        <p>
          Winnings from online games are taxable in India. According to the Income Tax Department:
        </p>
        <ul className="space-y-2 list-disc pl-6">
          <li><strong className="text-white">Flat 30% tax</strong> on net winnings from online games, whether the game is skill or chance.</li>
          <li><strong className="text-white">30% TDS</strong> is deducted on net winnings when you withdraw, or at the end of the financial year if you don&apos;t withdraw.</li>
          <li><strong className="text-white">Net winnings</strong> means what you withdraw (plus any closing balance) minus what you deposited.</li>
        </ul>
        <p>
          Keep your deposit and withdrawal records; they make filing your return simple. For your own situation, a tax
          professional can help.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Smart tips for Teen Patti Master players</h2>
        <ul className="space-y-2 list-disc pl-6">
          <li><strong className="text-white">Keep balances small.</strong> Withdraw regularly to your own UPI or bank account. Our <Link href="/blog/teen-patti-master-withdrawal" className="text-amber-400 underline">withdrawal guide</Link> covers every step.</li>
          <li><strong className="text-white">Use the official app.</strong> Install from the official link and use in-app support. See our <Link href="/blog/teen-patti-master-apk-download" className="text-amber-400 underline">APK download guide</Link>.</li>
          <li><strong className="text-white">Keep details private.</strong> Your OTP, UPI PIN and passwords stay with you.</li>
          <li><strong className="text-white">Practice for free.</strong> Free-chip and offline tables are the best way to sharpen your game.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Ways to enjoy Teen Patti that stay clearly legal</h2>
        <ul className="space-y-2 list-disc pl-6">
          <li><strong className="text-white">Play with family and friends</strong> offline, without money — the way Teen Patti has been played at Diwali for generations.</li>
          <li><strong className="text-white">Free-chip and offline modes</strong> in apps, where no real money is staked. See our <Link href="/blog/teen-patti-master-offline" className="text-amber-400 underline">offline practice guide</Link>.</li>
          <li><strong className="text-white">Learn the game itself</strong> — rules, hand rankings and strategy: <Link href="/blog/teen-patti-master-kaise-khele" className="text-amber-400 underline">Teen Patti kaise khele</Link>, the <Link href="/blog/teen-patti-sequence-list-english" className="text-amber-400 underline">Teen Patti sequence list</Link> and <Link href="/blog/teen-patti-variations" className="text-amber-400 underline">variations</Link>.</li>
        </ul>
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

      <section className="space-y-3 text-sm">
        <h2 className="text-xl font-bold text-white">Sources</h2>
        <ul className="space-y-1 list-disc pl-6">
          <li><a href="https://www.meity.gov.in/static/uploads/2025/10/8a7f103cefc68ed8aaa2ebc9a2ed7c13.pdf" target="_blank" rel="noopener noreferrer" className="text-amber-400 underline">The Promotion and Regulation of Online Gaming Act, 2025 — full text (MeitY)</a></li>
          <li><a href="https://www.pib.gov.in/PressNoteDetails.aspx?NoteId=155075&ModuleId=3" target="_blank" rel="noopener noreferrer" className="text-amber-400 underline">Press note on the Online Gaming Bill, 2025 (PIB)</a></li>
          <li><a href="https://www.incometaxindia.gov.in/w/winnings-from-online-games" target="_blank" rel="noopener noreferrer" className="text-amber-400 underline">Winnings from online games (Income Tax Department)</a></li>
          <li><a href="https://prsindia.org/billtrack/prs-products/prs-bill-summary-1755751535" target="_blank" rel="noopener noreferrer" className="text-amber-400 underline">PRS Legislative Research — Bill summary</a></li>
        </ul>
        <p className="text-slate-400">
          This article is general information, not legal or tax advice. Laws and rules can change; for your own situation,
          a qualified lawyer or tax professional can help.
        </p>
      </section>
    </article>
  );
}
