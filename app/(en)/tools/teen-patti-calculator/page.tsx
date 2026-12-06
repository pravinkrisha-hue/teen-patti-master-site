import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import OddsCalculator from "@/app/components/tools/OddsCalculator";
import { SITE_NAME, SITE_URL } from "@/app/siteTeam";
import { SHARE_IMAGE } from "@/app/shareImage";

const URL_PATH = "/tools/teen-patti-calculator";
const TITLE = "Teen Patti Odds Calculator: How Strong Is Your Hand?";
const DESCRIPTION =
  "Free Teen Patti odds calculator. Pick any 3 cards to see the hand name, your chance of beating one opponent and how your hand ranks among all 22,100 hands.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL_PATH, languages: { "en-IN": URL_PATH, "hi-IN": "/tools/teen-patti-calculator-hindi", "x-default": URL_PATH } },
  openGraph: { type: "website", url: URL_PATH, siteName: SITE_NAME, locale: "en_IN", title: TITLE, description: DESCRIPTION, images: [SHARE_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [SHARE_IMAGE] },
};

const faqs = [
  {
    q: "How does the Teen Patti odds calculator work?",
    a: "It checks your three cards against every hand an opponent could hold from the other 49 cards (18,424 hands) and counts how many you beat, tie and lose to. It also compares your hand with all 22,100 possible three-card hands.",
  },
  {
    q: "What is a good hand in Teen Patti?",
    a: "Any Pair beats every High Card hand, which is 74.4% of all deals, and only about one hand in four is a Pair or better. Trails, pure sequences and sequences together make up less than 4% of all deals.",
  },
  {
    q: "Is A-2-3 a high sequence in this calculator?",
    a: "Yes. The calculator follows the usual table rule: A-K-Q is the highest sequence and A-2-3 the second highest, followed by K-Q-J down to 4-3-2. K-A-2 is not a sequence.",
  },
  {
    q: "Do the odds change with more players?",
    a: "Yes. A pair of 9s beats one random hand 83.9% of the time, but beats all of three random hands only about 59% of the time. Strong hands such as a sequence lose much less value.",
  },
  {
    q: "Does the calculator work for Muflis, AK47 or Joker?",
    a: "No, it uses the classic Teen Patti ranking. Wild-card and lowball tables change the ranking, so see the variation guides for those rules.",
  },
];

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Teen Patti Odds Calculator",
    url: `${SITE_URL}${URL_PATH}`,
    applicationCategory: "GameApplication",
    operatingSystem: "Any (web browser)",
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    description: DESCRIPTION,
    publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  },
];

export default function TeenPattiCalculatorPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white py-10 px-4 sm:px-6 md:px-8 font-sans">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="max-w-4xl mx-auto space-y-8 text-slate-300 leading-relaxed">
        <Breadcrumbs items={[{ name: "Free Tools", href: "/tools/teen-patti-calculator" }, { name: "Teen Patti Odds Calculator", href: URL_PATH }]} />

        <header className="space-y-4">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
            Free tool
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">Teen Patti Odds Calculator</h1>
          <p className="text-base sm:text-lg text-slate-400">
            Pick any three cards and see how strong your hand is: its name, your chance of beating one opponent, and where
            it ranks among all 22,100 possible Teen Patti hands. Every number is counted exactly, not estimated.
          </p>
          <p className="text-sm">
            Hindi में पढ़ें:{" "}
            <Link href="/tools/teen-patti-calculator-hindi" hrefLang="hi-IN" className="text-amber-400 underline">Teen Patti odds calculator (हिंदी)</Link>
          </p>
        </header>

        <OddsCalculator />

        <section className="space-y-3">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">How to read the result</h2>
          <ul className="space-y-2 list-disc pl-6">
            <li><strong className="text-white">Wins vs 1 player:</strong> the share of hands one opponent could hold that your hand beats.</li>
            <li><strong className="text-white">Tie:</strong> hands of exactly the same strength, such as A-K-9 against another A-K-9 in different suits.</li>
            <li><strong className="text-white">Stronger than X%:</strong> how your hand compares with every possible three-card deal.</li>
          </ul>
          <p>
            With more players at the table, someone is more likely to hold a better hand, so a hand that is strong against one
            player is worth less at a full table. The full rankings are in our{" "}
            <Link href="/blog/teen-patti-sequence-list-english" className="text-amber-400 underline">Teen Patti sequence list</Link>, and the
            maths behind each hand is in{" "}
            <Link href="/blog/teen-patti-probability" className="text-amber-400 underline">Teen Patti probability</Link>.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Example odds against 1, 2, 3 and 5 opponents</h2>
          <p>The chance that your hand beats every opponent, if all hands are random:</p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-sm min-w-[520px]">
            <thead className="bg-slate-900 text-amber-300">
              <tr><th className="p-3">Your hand</th><th className="p-3">Type</th><th className="p-3">1 opponent</th><th className="p-3">2</th><th className="p-3">3</th><th className="p-3">5</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              <tr><td className="p-3 text-white font-semibold">A-K-Q, one suit</td><td className="p-3">Pure Sequence</td><td className="p-3">99.8%</td><td className="p-3">99.5%</td><td className="p-3">99%</td><td className="p-3">99%</td></tr>
              <tr><td className="p-3 text-white font-semibold">9-8-7, mixed</td><td className="p-3">Sequence</td><td className="p-3">97.7%</td><td className="p-3">95%</td><td className="p-3">93%</td><td className="p-3">89%</td></tr>
              <tr><td className="p-3 text-white font-semibold">A-K-9, one suit</td><td className="p-3">Colour</td><td className="p-3">96.1%</td><td className="p-3">92%</td><td className="p-3">89%</td><td className="p-3">82%</td></tr>
              <tr><td className="p-3 text-white font-semibold">A-A-7</td><td className="p-3">Pair</td><td className="p-3">91.1%</td><td className="p-3">83%</td><td className="p-3">76%</td><td className="p-3">63%</td></tr>
              <tr><td className="p-3 text-white font-semibold">9-9-4</td><td className="p-3">Pair</td><td className="p-3">83.9%</td><td className="p-3">70%</td><td className="p-3">59%</td><td className="p-3">41%</td></tr>
              <tr><td className="p-3 text-white font-semibold">2-2-5</td><td className="p-3">Pair</td><td className="p-3">74.2%</td><td className="p-3">55%</td><td className="p-3">41%</td><td className="p-3">23%</td></tr>
              <tr><td className="p-3 text-white font-semibold">A-K-9, mixed</td><td className="p-3">High Card</td><td className="p-3">73.9%</td><td className="p-3">55%</td><td className="p-3">40%</td><td className="p-3">22%</td></tr>
              <tr><td className="p-3 text-white font-semibold">K-9-5, mixed</td><td className="p-3">High Card</td><td className="p-3">49.5%</td><td className="p-3">24%</td><td className="p-3">11%</td><td className="p-3">2%</td></tr>
            </tbody>
          </table>
        </div>
          <p className="text-sm text-slate-400">
            The one-opponent column is an exact count. The other columns are rounded estimates from a computer simulation of
            random deals. Ties are not counted as wins.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Hand rankings chart</h2>
          <p>
            Want the six hands at a glance? See the{" "}
            <Link href="/tools/hand-rankings-chart" className="text-amber-400 underline">Teen Patti hand rankings chart</Link>, which you can
            also embed on your own website. Playing a variation? Read the rules for{" "}
            <Link href="/blog/muflis-teen-patti" className="text-amber-400 underline">Muflis</Link>,{" "}
            <Link href="/blog/ak47-teen-patti" className="text-amber-400 underline">AK47</Link> and{" "}
            <Link href="/blog/joker-teen-patti" className="text-amber-400 underline">Joker</Link>.
          </p>
        </section>

        <section className="space-y-3">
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
          18+ only. Play for fun and set a budget before you start. Read our{" "}
          <Link href="/responsible-gaming" className="text-amber-400 underline">Responsible Gaming</Link> page.
        </p>
      </div>
    </div>
  );
}
