import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import HandRankingVisual from "@/app/components/HandRankingVisual";
import CopyBox from "@/app/components/tools/CopyBox";
import { SITE_NAME, SITE_URL } from "@/app/siteTeam";
import { SHARE_IMAGE } from "@/app/shareImage";

const URL_PATH = "/tools/hand-rankings-chart";
const TITLE = "Teen Patti Hand Rankings Chart (Free to Embed)";
const DESCRIPTION =
  "Teen Patti hand rankings chart: all six hands from Trail to High Card with card pictures and odds out of 22,100 hands. Free to share and embed on your site.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL_PATH, languages: { "en-IN": URL_PATH, "hi-IN": "/tools/hand-rankings-chart-hindi", "x-default": URL_PATH } },
  openGraph: { type: "website", url: URL_PATH, siteName: SITE_NAME, locale: "en_IN", title: TITLE, description: DESCRIPTION, images: [SHARE_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [SHARE_IMAGE] },
};

const EMBED_CODE = `<iframe src="${SITE_URL}/embed/teen-patti-hand-rankings.html" title="Teen Patti hand rankings chart" width="100%" height="560" style="border:0;max-width:720px" loading="lazy"></iframe>
<p style="font-size:13px">Chart: <a href="${SITE_URL}${URL_PATH}">Teen Patti hand rankings</a> by ${SITE_NAME}</p>`;

const faqs = [
  { q: "What is the highest hand in Teen Patti?", a: "A Trail of three Aces (A-A-A)." },
  { q: "What is the lowest hand in Teen Patti?", a: "5-3-2 of mixed suits: a High Card hand with no pair, sequence or colour." },
  { q: "Does a sequence beat a colour in Teen Patti?", a: "Yes. A sequence ranks above a colour, because there are 720 possible sequences and 1,096 colours." },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const schema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: TITLE,
  url: `${SITE_URL}${URL_PATH}`,
  description: DESCRIPTION,
  isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: SITE_NAME, url: SITE_URL },
  mainEntity: {
    "@type": "ItemList",
    name: "Teen Patti hand rankings, highest to lowest",
    itemListElement: ["Trail", "Pure Sequence", "Sequence", "Colour", "Pair", "High Card"].map((name, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
    })),
  },
};

export default function HandRankingsChartPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white py-10 px-4 sm:px-6 md:px-8 font-sans">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([schema, faqSchema]) }} />
      <div className="max-w-4xl mx-auto space-y-8 text-slate-300 leading-relaxed">
        <Breadcrumbs items={[{ name: "Free Tools", href: "/tools/teen-patti-calculator" }, { name: "Hand Rankings Chart", href: URL_PATH }]} />

        <header className="space-y-4">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
            Free chart
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">Teen Patti Hand Rankings Chart</h1>
          <p className="text-base sm:text-lg text-slate-400">
            All six Teen Patti hands from highest to lowest, with a card example of each and how often it is dealt out of
            22,100 possible hands. Trail is the best hand and High Card the lowest.
          </p>
          <p className="text-sm">
            Hindi में पढ़ें:{" "}
            <Link href="/tools/hand-rankings-chart-hindi" hrefLang="hi-IN" className="text-amber-400 underline">Teen Patti hand rankings chart (हिंदी)</Link>
          </p>
        </header>

        <HandRankingVisual />

        <p className="text-sm">
          <a href="/print/teen-patti-hand-rankings.html" className="inline-block px-4 py-2 rounded-lg bg-amber-500 text-slate-950 font-bold hover:bg-amber-400 transition">
            Printable chart (A4): print or save as PDF
          </a>{" "}
          <span className="text-slate-400">Keep one on the table for first-time players.</span>
        </p>

        <section className="space-y-3">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Teen Patti hands in order</h2>
          <ol className="space-y-2 list-decimal pl-6">
            <li><strong className="text-white">Trail (Trio):</strong> three cards of the same rank. A-A-A is the best hand in the game.</li>
            <li><strong className="text-white">Pure Sequence:</strong> three cards in a row in the same suit, such as A♠ K♠ Q♠.</li>
            <li><strong className="text-white">Sequence (Run):</strong> three cards in a row in mixed suits. A-K-Q is highest, then A-2-3.</li>
            <li><strong className="text-white">Colour (Flush):</strong> three cards of the same suit that are not in a row.</li>
            <li><strong className="text-white">Pair:</strong> two cards of the same rank; the third card breaks ties.</li>
            <li><strong className="text-white">High Card:</strong> none of the above; the highest card decides.</li>
          </ol>
          <p>
            Check any hand with the free{" "}
            <Link href="/tools/teen-patti-calculator" className="text-amber-400 underline">Teen Patti odds calculator</Link>, compare{" "}
            <Link href="/tools/teen-patti-variation-odds" className="text-amber-400 underline">odds in AK47, Joker and Best of Four</Link>, or read the full{" "}
            <Link href="/blog/teen-patti-sequence-list-english" className="text-amber-400 underline">Teen Patti sequence list</Link>. हिंदी में:{" "}
            <Link href="/blog/teen-patti-sequence-list" hrefLang="hi-IN" className="text-amber-400 underline">Teen Patti sequence list (हिंदी)</Link>.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Biggest sequence and colour ranking</h2>
          <p>
            <strong className="text-white">Biggest sequence in 3 Patti:</strong> A-K-Q, followed by A-2-3 on most tables, then
            K-Q-J. The lowest is 4-3-2.
          </p>
          <p>
            <strong className="text-white">Colour ranking:</strong> compare the highest card, then the second, then the third.
            The best colour is A-K-J of one suit and the lowest is 5-3-2. See{" "}
            <Link href="/blog/teen-patti-sequence-list-english" className="text-amber-400 underline">examples in the sequence list</Link>.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Who wins when both hands are the same type?</h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-sm min-w-[520px]">
            <thead className="bg-slate-900 text-amber-300">
              <tr><th className="p-3">Both players hold</th><th className="p-3">Who wins</th><th className="p-3">Example</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              <tr><td className="p-3 text-white font-semibold">Trail</td><td className="p-3">The higher rank</td><td className="p-3">K-K-K beats Q-Q-Q</td></tr>
              <tr><td className="p-3 text-white font-semibold">Pure Sequence or Sequence</td><td className="p-3">The higher run: A-K-Q, then A-2-3, then K-Q-J</td><td className="p-3">A-2-3 beats K-Q-J</td></tr>
              <tr><td className="p-3 text-white font-semibold">Colour</td><td className="p-3">Highest card, then second, then third</td><td className="p-3">K-9-4 beats K-8-6</td></tr>
              <tr><td className="p-3 text-white font-semibold">Pair</td><td className="p-3">The higher pair; if equal, the third card</td><td className="p-3">9-9-A beats 9-9-K</td></tr>
              <tr><td className="p-3 text-white font-semibold">High Card</td><td className="p-3">Highest card, then second, then third</td><td className="p-3">A-10-3 beats A-9-8</td></tr>
            </tbody>
          </table>
        </div>
          <p>If two hands are exactly equal, tables differ, so agree on the rule before you start.</p>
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

        <section className="space-y-3">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Embed this chart on your website</h2>
          <p>
            Running a card game blog, a YouTube channel page or a gaming forum? You are welcome to use this chart. Copy the
            code below and paste it into your page. Please keep the credit line under the chart.
          </p>
          <CopyBox code={EMBED_CODE} label="Embed code for the Teen Patti hand rankings chart" />
        </section>

        <p className="text-xs text-slate-400">
          18+ only. Play for fun and set a budget before you start. Read our{" "}
          <Link href="/responsible-gaming" className="text-amber-400 underline">Responsible Gaming</Link> page.
        </p>
      </div>
    </div>
  );
}
