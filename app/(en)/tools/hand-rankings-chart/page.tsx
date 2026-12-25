import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import HandRankingVisual from "@/app/components/HandRankingVisual";
import HandCompare from "@/app/components/tools/HandCompare";
import CopyBox from "@/app/components/tools/CopyBox";
import { SITE_NAME, SITE_URL } from "@/app/siteTeam";
import { SHARE_IMAGE } from "@/app/shareImage";
import { PAGE_DATES } from "@/content/pageDates";
import { updatedDay } from "@/content/blogs/pageInfo";

const URL_PATH = "/tools/hand-rankings-chart";
const TITLE = "Teen Patti Hands Ranking Chart (3 Patti Chart) + PDF";
const DESCRIPTION =
  "Teen Patti hand rankings chart: all six hands from Trail to High Card with card pictures, odds and quick 3 Patti rules. Free A4 PDF to download and print.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL_PATH, languages: { "en-IN": URL_PATH, "hi-IN": "/tools/hand-rankings-chart-hindi", "x-default": URL_PATH } },
  openGraph: { type: "website", url: URL_PATH, siteName: SITE_NAME, locale: "en_IN", title: TITLE, description: DESCRIPTION, images: [SHARE_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [SHARE_IMAGE] },
};

const EMBED_CODE = `<iframe src="${SITE_URL}/embed/teen-patti-hand-rankings.html" title="Teen Patti hand rankings chart" width="100%" height="560" style="border:0;max-width:720px" loading="lazy"></iframe>
<p style="font-size:13px">Chart: <a href="${SITE_URL}${URL_PATH}">Teen Patti hand rankings</a> by ${SITE_NAME}</p>`;

// Exact chance that at least one of N players is dealt a Trail from one 52-card deck (inclusion-exclusion).
const TABLE_TRAIL_ODDS = [
  { players: 2, pct: "0.47", once: 213 },
  { players: 3, pct: "0.70", once: 142 },
  { players: 4, pct: "0.94", once: 107 },
  { players: 5, pct: "1.17", once: 85 },
  { players: 6, pct: "1.40", once: 71 },
];

const RULES: [string, string][] = [
  ["Boot", "Everyone puts the same small amount of chips or points in the pot."],
  ["Deal", "Each player gets 3 cards, face down."],
  ["Blind", "Play without looking at your cards, for half of what a seen player puts in."],
  ["Seen (Chaal)", "Look at your cards, then put in at least double the blind amount to stay."],
  ["Side show or Pack", "A seen player can ask the previous seen player to compare cards. Or pack to leave the hand."],
  ["Show", "When two players are left, they can compare hands. The higher hand on this chart wins."],
];

const faqs = [
  { q: "Where can I download the 3 Patti rules chart as a PDF?", a: "Use the Download button near the top of this page. It is a free one-page A4 PDF with all six hands, their odds and the quick table rules." },
  { q: "What is the highest hand in Teen Patti?", a: "A Trail of three Aces (A-A-A)." },
  { q: "What is the lowest hand in Teen Patti?", a: "5-3-2 of mixed suits: a High Card hand with no pair, sequence or colour." },
  { q: "Is 2-3-5 bigger than A-A-A in Teen Patti?", a: "No. In normal Teen Patti, A-A-A (a Trail of Aces) is the best hand and 2-3-5 of mixed suits is the lowest. 2-3-5 only wins in Muflis, where the ranking is reversed and the lowest hand wins." },
  { q: "Does a sequence beat a colour in Teen Patti?", a: "Yes. A sequence ranks above a colour, because there are 720 possible sequences and 1,096 colours." },
  { q: "How does colour ranking work in Teen Patti?", a: "When two players both hold a colour (three cards of one suit), compare the highest card first, then the second, then the third. So K-9-4 of hearts beats K-8-6 of spades. The best colour is A-K-J of one suit and the lowest is 5-3-2." },
  { q: "Is A-K-Q or A-2-3 the highest sequence in Teen Patti?", a: "A-K-Q is the highest sequence, and A-2-3 is second, above K-Q-J. The same order applies to pure sequences. A few home tables play A-2-3 as the top run, so agree on it before the first deal." },
  { q: "How often does someone at the table get a Trail?", a: "You get a Trail once in about 425 hands. With 6 players, someone at the table holds one in about 1.40% of deals, or once in 71 deals." },
  { q: "Which colour is highest in Teen Patti?", a: "The highest colour is A-K-J of one suit. A-K-Q of one suit counts as a pure sequence, which ranks higher. Suits have no rank, so A-K-J of hearts equals A-K-J of spades." },
  { q: "Is colour higher than pair in Teen Patti?", a: "Yes. A colour (three cards of one suit) beats any pair. There are 1,096 possible colours and 3,744 pairs, so a colour is the rarer hand." },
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
  dateModified: PAGE_DATES["/tools/hand-rankings-chart"] ?? PAGE_DATES["/tools"],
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

const UPDATED = PAGE_DATES["/tools/hand-rankings-chart"] ?? PAGE_DATES["/tools"];

export default function HandRankingsChartPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white py-10 px-4 sm:px-6 md:px-8 font-sans">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([schema, faqSchema]) }} />
      <div className="max-w-4xl mx-auto space-y-8 text-slate-300 leading-relaxed">
        <Breadcrumbs items={[{ name: "Free Tools", href: "/tools/teen-patti-calculator" }, { name: "Hand Rankings Chart", href: URL_PATH }]} />

        <header className="space-y-4">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
            Free chart • Updated {updatedDay(UPDATED)}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">Teen Patti Hands Ranking Chart: Highest to Lowest</h1>
          <p className="text-base sm:text-lg text-slate-400">
            All six Teen Patti hands from highest to lowest, with a card example of each and how often it is dealt out of
            22,100 possible hands. Trail is the best hand and High Card the lowest.
          </p>
          <p className="text-sm">
            Hindi में पढ़ें:{" "}
            <Link href="/tools/hand-rankings-chart-hindi" hrefLang="hi-IN" className="text-amber-400 underline">Teen Patti hand rankings chart (हिंदी)</Link>
          </p>
        </header>

        <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2" aria-labelledby="short-answer">
          <h2 id="short-answer" className="text-xl font-bold text-amber-300">Short answer</h2>
          <p>
            Teen Patti hands rank <strong className="text-white">Trail &gt; Pure Sequence &gt; Sequence &gt; Colour &gt; Pair &gt; High Card</strong>.
            The best hand is A-A-A. The highest run is <strong className="text-white">A-K-Q, then A-2-3</strong>, then K-Q-J, down to 4-3-2.
            Cards rank A (high), K, Q, J, 10 down to 2, and suits do not rank.
          </p>
        </section>

        <HandRankingVisual />

        <p className="text-sm">
          <a href="/print/teen-patti-rules-chart.pdf" className="inline-block px-4 py-2 rounded-lg bg-amber-500 text-slate-950 font-bold hover:bg-amber-400 transition">
            Download 3 Patti rules chart (PDF)
          </a>{" "}
          <a href="/print/teen-patti-hand-rankings.html" className="text-amber-400 underline">Open the printable page</a>.{" "}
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

        <section className="space-y-3" aria-labelledby="which-hand-wins">
          <h2 id="which-hand-wins" className="text-2xl sm:text-3xl font-bold text-white">Which Teen Patti hand wins? Check two hands</h2>
          <p>Pick any two hands from one deck. The checker shows the winner and the reason, using the order on this page.</p>
          <HandCompare />
          <p>
            Want to test yourself?{" "}
            <Link href="/blog/teen-patti-sequence-list-english" className="text-amber-400 underline">Play the free Teen Patti practice game</Link>
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">3 Patti rules chart: the game in 6 steps</h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-800">
            <table className="w-full text-left text-sm min-w-[480px]">
              <thead className="bg-slate-900 text-amber-300">
                <tr><th scope="col" className="p-3">Step</th><th scope="col" className="p-3">What happens</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {RULES.map(([step, text]) => (
                  <tr key={step}><th scope="row" className="p-3 text-white font-semibold">{step}</th><td className="p-3">{text}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Want each step explained? Read the full{" "}
            <Link href="/blog/teen-patti-master-game" className="text-amber-400 underline">Teen Patti rules</Link>.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Biggest sequence and colour ranking in Teen Patti</h2>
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

        <section className="space-y-3" aria-labelledby="table-odds">
          <h2 id="table-odds" className="text-2xl sm:text-3xl font-bold text-white">How often does someone at the table get a Trail?</h2>
          <p>
            Your own chance of a Trail is the same at any table: 52 of 22,100 hands, about 1 in 425. With more players, the
            chance that <em>someone</em> holds one goes up. These are exact figures for one deck, counted by us.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-slate-800">
            <table className="w-full text-left text-sm min-w-[420px]">
              <caption className="sr-only">Chance that at least one player is dealt a Trail, by number of players</caption>
              <thead className="bg-slate-900 text-amber-300">
                <tr><th scope="col" className="p-3">Players</th><th scope="col" className="p-3 text-right">Someone has a Trail</th><th scope="col" className="p-3 text-right">About once in</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-800 tabular-nums">
                {TABLE_TRAIL_ODDS.map((r) => (
                  <tr key={r.players}>
                    <th scope="row" className="p-3 text-white font-semibold">{r.players}</th>
                    <td className="p-3 text-right">{r.pct}%</td>
                    <td className="p-3 text-right">{r.once} deals</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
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
