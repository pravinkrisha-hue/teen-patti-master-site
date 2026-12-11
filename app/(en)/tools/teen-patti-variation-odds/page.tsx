import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import CopyBox from "@/app/components/tools/CopyBox";
import { SITE_NAME, SITE_URL } from "@/app/siteTeam";
import { SHARE_IMAGE } from "@/app/shareImage";
import { HANDS, VARIATIONS, pct } from "./oddsData";
import { PAGE_DATES } from "@/content/pageDates";
import { updatedDay } from "@/content/blogs/pageInfo";

const URL_PATH = "/tools/teen-patti-variation-odds";
const TITLE = "Teen Patti Variation Odds: AK47, Joker, Best of Four (Data)";
const DESCRIPTION =
  "Exact odds of every Teen Patti hand in Classic, AK47, Lowest Joker, Highest Joker and Best of Four, counted over all possible hands. Free to cite, embed and download as CSV.";
const CSV_PATH = "/data/teen-patti-variation-odds.csv";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL_PATH },
  openGraph: { type: "website", url: URL_PATH, siteName: SITE_NAME, locale: "en_IN", title: TITLE, description: DESCRIPTION, images: [SHARE_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [SHARE_IMAGE] },
};

const EMBED_CODE = `<iframe src="${SITE_URL}/embed/teen-patti-variation-odds.html" title="Teen Patti variation odds" width="100%" height="520" style="border:0;max-width:760px" loading="lazy"></iframe>
<p style="font-size:13px">Data: <a href="${SITE_URL}${URL_PATH}">Teen Patti variation odds</a> by ${SITE_NAME}</p>`;

const UPDATED = PAGE_DATES["/tools/teen-patti-variation-odds"] ?? "2026-12-03";

const faqs = [
  { q: "How often do you get a Trail in AK47 Teen Patti?", a: "In 26.15% of hands, about 1 in 4 (5,780 of 22,100). In classic Teen Patti a Trail comes once in 425 hands, so AK47 Trails are over 100 times as common." },
  { q: "What is the most common hand in AK47?", a: "A Pair, in 29.54% of hands, followed by Trail at 26.15%. High Card drops to 22.0%, against 74.39% in classic play." },
  { q: "What is the Muflis ranking, from best to worst?", a: "High Card, Pair, Colour, Sequence, Pure Sequence, Trail. The best hand type, High Card, is dealt in 16,440 of 22,100 hands (74.39%). The worst, Trail, comes in just 52." },
  { q: "Can you get a High Card hand in Joker Teen Patti?", a: "No. In Lowest Joker and Highest Joker your joker always pairs with another card, so every hand is at least a Pair, and 17.18% are Trails." },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const GITHUB_URL = "https://github.com/vihanpatel1245-maker/teen-patti-variation-odds";

const CITE = `Teen Patti Variation Odds. ${SITE_NAME}, December 2026. ${SITE_URL}${URL_PATH}`;

const schema = {
  "@context": "https://schema.org",
  "@type": "Dataset",
  name: "Teen Patti hand odds by variation",
  description: DESCRIPTION,
  url: `${SITE_URL}${URL_PATH}`,
  creator: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL },
  sameAs: GITHUB_URL,
  license: "https://creativecommons.org/licenses/by/4.0/",
  isAccessibleForFree: true,
  datePublished: "2026-12-03",
  dateModified: UPDATED,
  keywords: ["Teen Patti", "AK47", "Joker", "Best of Four", "probability", "odds"],
  variableMeasured: "Share of all possible hands in each Teen Patti hand category",
  distribution: [{ "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: `${SITE_URL}${CSV_PATH}` }],
};

export default function VariationOddsPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white py-10 px-4 sm:px-6 md:px-8 font-sans">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([schema, faqSchema]) }} />
      <div className="max-w-5xl mx-auto space-y-8 text-slate-300 leading-relaxed">
        <Breadcrumbs items={[{ name: "Free Tools", href: "/tools/teen-patti-calculator" }, { name: "Variation Odds", href: URL_PATH }]} />

        <header className="space-y-4">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
            Free data • Updated {updatedDay(UPDATED)}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">Teen Patti Variation Odds</h1>
          <p className="text-base sm:text-lg text-slate-400">
            How often each hand comes up in the five most played Teen Patti variations. We counted every possible hand: 22,100
            three-card hands, and 270,725 four-card hands for Best of Four. Jokers are always used in the best way.
          </p>
        </header>

        <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2" aria-labelledby="short-answer">
          <h2 id="short-answer" className="text-xl font-bold text-amber-300">Short answer</h2>
          <p>
            Jokers change everything. A Trail comes in <strong className="text-white">about 1 in 4 AK47 hands (26.15%)</strong> against
            1 in 425 in Classic, and Joker games never deal a plain High Card. Muflis deals the same hands as Classic but reverses
            the order, so High Card (74.39% of hands) is the best hand type.
          </p>
        </section>

        <section className="space-y-3" aria-labelledby="key-facts">
          <h2 id="key-facts" className="text-2xl sm:text-3xl font-bold text-white">Key facts</h2>
          <ul className="space-y-2 list-disc pl-6">
            <li>In <strong className="text-white">AK47</strong>, a Trail comes in <strong className="text-white">26.15%</strong> of hands, more than 100 times as often as in Classic (0.24%).</li>
            <li>In <strong className="text-white">Lowest Joker</strong> and <strong className="text-white">Highest Joker</strong>, every hand makes at least a Pair, and 17.18% are Trails.</li>
            <li>In <strong className="text-white">Best of Four</strong>, choosing your best three of four cards lifts a Trail to 0.93% and a Sequence to 10.73%.</li>
            <li>In <strong className="text-white">999</strong>, the middle number is 730, the first digit is 9 in 21.74% of hands, and a perfect 999 comes once in 5,525 deals.</li>
            <li>In <strong className="text-white">Muflis</strong>, the hands are dealt as often as in Classic, but the order is reversed, so High Card wins.</li>
          </ul>
        </section>

        <section className="space-y-3" aria-labelledby="odds-table">
          <h2 id="odds-table" className="text-2xl sm:text-3xl font-bold text-white">Odds of each hand, by variation</h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-800">
            <table className="w-full text-sm">
              <caption className="sr-only">Percent of all possible hands in each category</caption>
              <thead className="bg-slate-900 text-left text-white">
                <tr>
                  <th scope="col" className="p-3">Hand</th>
                  {VARIATIONS.map((v) => (
                    <th key={v.name} scope="col" className="p-3 text-right whitespace-nowrap">{v.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {HANDS.map((hand, i) => (
                  <tr key={hand} className="border-t border-slate-800">
                    <th scope="row" className="p-3 text-left font-semibold text-white whitespace-nowrap">{hand}</th>
                    {VARIATIONS.map((v) => (
                      <td key={v.name} className="p-3 text-right tabular-nums">
                        {pct(v.counts[i], v.total)}%
                        <span className="block text-xs text-slate-400">{v.counts[i].toLocaleString("en-IN")}</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-400">
            Small numbers show how many hands out of {(22100).toLocaleString("en-IN")} (Best of Four: out of{" "}
            {(270725).toLocaleString("en-IN")}).
          </p>
        </section>

        <section className="space-y-3" aria-labelledby="rules">
          <h2 id="rules" className="text-2xl sm:text-3xl font-bold text-white">The rules behind each column</h2>
          <ul className="space-y-2">
            {VARIATIONS.map((v) => (
              <li key={v.name}>
                <strong className="text-white">{v.name}:</strong> {v.rule}.{" "}
                {v.slug && (
                  <Link href={`/blog/${v.slug}`} className="text-amber-400 underline">
                    {v.name === "Classic" ? "How the Classic odds are counted" : `${v.name} rules`}
                  </Link>
                )}
              </li>
            ))}
            <li>
              <strong className="text-white">999 and Muflis:</strong> see the{" "}
              <Link href="/blog/999-teen-patti" className="text-amber-400 underline">999 rules</Link> and the{" "}
              <Link href="/blog/muflis-teen-patti" className="text-amber-400 underline">Muflis rules</Link>.
            </li>
          </ul>
          <p>
            Check a single hand with the free{" "}
            <Link href="/tools/teen-patti-calculator" className="text-amber-400 underline">Teen Patti odds calculator</Link> or see the{" "}
            <Link href="/tools/hand-rankings-chart" className="text-amber-400 underline">hand rankings chart</Link>.
          </p>
        </section>

        <section className="space-y-3" aria-labelledby="method">
          <h2 id="method" className="text-2xl sm:text-3xl font-bold text-white">How we counted</h2>
          <p>
            A computer dealt every possible hand from a 52-card deck, once each, and placed it in the best category it can make.
            Ace is high, and A-2-3 also counts as a run. With a joker, the hand takes whichever card gives the highest category.
            Nothing is simulated or estimated, so the numbers are exact.
          </p>
          <p>
            Check it yourself: the counting script and the data are on{" "}
            <a href={GITHUB_URL} className="text-amber-400 underline" target="_blank" rel="noopener noreferrer">GitHub</a>.
            Run it with Python and it recounts every hand.
          </p>
        </section>

        <section className="space-y-3" aria-labelledby="faq">
          <h2 id="faq" className="text-2xl sm:text-3xl font-bold text-white">Frequently asked questions</h2>
          <div className="space-y-3">
            {faqs.map((f) => (
              <div key={f.q} className="bg-slate-900/60 p-5 rounded-xl border border-slate-800">
                <h3 className="font-semibold text-white mb-1">{f.q}</h3>
                <p className="text-sm text-slate-400">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4" aria-labelledby="use">
          <h2 id="use" className="text-2xl sm:text-3xl font-bold text-white">Use this data</h2>
          <p>
            Writers, teachers and creators are welcome to use these numbers. Please credit {SITE_NAME} with a link to this page.
          </p>
          <p>
            <a href={CSV_PATH} download className="inline-block px-4 py-2 rounded-xl bg-amber-400 text-slate-950 font-bold text-sm hover:bg-amber-300">
              Download the data (CSV)
            </a>
          </p>
          <h3 className="text-lg font-bold text-white">Cite this page</h3>
          <p className="font-mono text-xs bg-slate-900 border border-slate-800 rounded-xl p-3 break-words">{CITE}</p>
          <h3 className="text-lg font-bold text-white">Embed the table</h3>
          <CopyBox code={EMBED_CODE} label="Embed code for the Teen Patti variation odds table" />
        </section>

        <p className="text-xs text-slate-400">
          18+ only. Play for fun and set a budget before you start. Read our{" "}
          <Link href="/responsible-gaming" className="text-amber-400 underline">Responsible Gaming</Link> page.
        </p>
      </div>
    </div>
  );
}
