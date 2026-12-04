import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import HandRankingVisual from "@/app/components/HandRankingVisual";
import { SITE_NAME, SITE_URL } from "@/app/siteTeam";
import { SHARE_IMAGE } from "@/app/shareImage";

const URL_PATH = "/tools/hand-rankings-chart-hindi";
const EN_PATH = "/tools/hand-rankings-chart";
const TITLE = "Teen Patti Hand Rankings Chart: पूरी ranking (हिंदी)";
const DESCRIPTION =
  "Teen Patti hand rankings chart हिंदी में: Trail से High Card तक सभी छह हाथ, पत्तों की तस्वीरों और 22,100 हाथों में हर हाथ के chances के साथ।";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL_PATH, languages: { "en-IN": EN_PATH, "hi-IN": URL_PATH, "x-default": EN_PATH } },
  openGraph: { type: "website", url: URL_PATH, siteName: SITE_NAME, locale: "hi_IN", title: TITLE, description: DESCRIPTION, images: [SHARE_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [SHARE_IMAGE] },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: TITLE,
  url: `${SITE_URL}${URL_PATH}`,
  inLanguage: "hi-IN",
  description: DESCRIPTION,
  isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: SITE_NAME, url: SITE_URL },
  mainEntity: {
    "@type": "ItemList",
    name: "Teen Patti हाथों की ranking, सबसे बड़े से सबसे छोटे तक",
    itemListElement: ["Trail", "Pure Sequence", "Sequence", "Colour", "Pair", "High Card"].map((name, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
    })),
  },
};

export default function HandRankingsChartHindiPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white py-10 px-4 sm:px-6 md:px-8 font-sans">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div lang="hi" className="max-w-4xl mx-auto space-y-8 text-slate-300 leading-relaxed">
        <Breadcrumbs items={[{ name: "Free Tools", href: "/tools/teen-patti-calculator" }, { name: "Hand Rankings Chart (हिंदी)", href: URL_PATH }]} />

        <header className="space-y-4">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
            मुफ़्त chart • हिंदी
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Teen Patti Hand Rankings Chart: सबसे बड़े से सबसे छोटे हाथ तक
          </h1>
          <p className="text-base sm:text-lg text-slate-400">
            Teen Patti के सभी छह हाथ, सबसे बड़े से सबसे छोटे क्रम में। हर हाथ का एक उदाहरण और 22,100 संभावित हाथों में वह कितनी बार
            आता है। Trail सबसे बड़ा हाथ है और High Card सबसे छोटा।
          </p>
          <p className="text-sm">
            Read in English:{" "}
            <Link href={EN_PATH} hrefLang="en-IN" className="text-amber-400 underline">Teen Patti hand rankings chart</Link>
          </p>
        </header>

        <HandRankingVisual lang="hi" />

        <p className="text-sm">
          <a href="/print/teen-patti-hand-rankings.html" className="inline-block px-4 py-2 rounded-lg bg-amber-500 text-slate-950 font-bold hover:bg-amber-400 transition">
            Printable chart (A4): print करें या PDF save करें
          </a>{" "}
          <span className="text-slate-400">नए खिलाड़ियों के लिए table पर रखें।</span>
        </p>

        <section className="space-y-3">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Teen Patti हाथ, क्रम से</h2>
          <ol className="space-y-2 list-decimal pl-6">
            <li><strong className="text-white">Trail (Trio):</strong> एक ही नंबर के तीन पत्ते। A-A-A खेल का सबसे बड़ा हाथ है।</li>
            <li><strong className="text-white">Pure Sequence:</strong> एक ही suit के लगातार तीन पत्ते, जैसे A♠ K♠ Q♠।</li>
            <li><strong className="text-white">Sequence (Run):</strong> अलग-अलग suit के लगातार तीन पत्ते। A-K-Q सबसे बड़ा, फिर A-2-3।</li>
            <li><strong className="text-white">Colour (Flush):</strong> एक ही suit के तीन पत्ते जो लगातार नहीं हैं।</li>
            <li><strong className="text-white">Pair:</strong> एक ही नंबर के दो पत्ते; बराबरी पर तीसरा पत्ता फ़ैसला करता है।</li>
            <li><strong className="text-white">High Card:</strong> ऊपर में से कुछ नहीं; सबसे बड़ा पत्ता फ़ैसला करता है।</li>
          </ol>
          <p>
            अपना कोई भी हाथ{" "}
            <Link href="/tools/teen-patti-calculator-hindi" className="text-amber-400 underline">Teen Patti odds calculator (हिंदी)</Link> में जाँचें,
            या पूरी{" "}
            <Link href="/blog/teen-patti-sequence-list" className="text-amber-400 underline">Teen Patti sequence list</Link> पढ़ें।
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">यह chart अपनी website पर लगाएँ</h2>
          <p>
            कार्ड गेम का blog या YouTube channel चलाते हैं? यह chart आप मुफ़्त में इस्तेमाल कर सकते हैं। Embed code हमारे{" "}
            <Link href={EN_PATH} className="text-amber-400 underline">English chart पेज</Link> पर है।
          </p>
        </section>

        <p className="text-xs text-slate-400">
          18+ के लिए। अपना बजट तय करके खेलें। हमारा{" "}
          <Link href="/responsible-gaming" className="text-amber-400 underline">Responsible Gaming</Link> पेज पढ़ें।
        </p>
      </div>
    </div>
  );
}
