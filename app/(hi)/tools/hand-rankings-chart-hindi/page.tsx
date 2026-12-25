import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import HandRankingVisual from "@/app/components/HandRankingVisual";
import HandCompare from "@/app/components/tools/HandCompare";
import { SITE_NAME, SITE_URL } from "@/app/siteTeam";
import { SHARE_IMAGE } from "@/app/shareImage";
import { PAGE_DATES } from "@/content/pageDates";
import { updatedDay } from "@/content/blogs/pageInfo";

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

const UPDATED = PAGE_DATES["/tools/hand-rankings-chart-hindi"] ?? PAGE_DATES["/tools"];

const faqs = [
  { q: "Teen Patti में सबसे बड़ा हाथ कौन सा है?", a: "तीन इक्कों का Trail (A-A-A)। यह 22,100 में से सिर्फ़ 4 हाथों में आता है।" },
  { q: "Sequence बड़ा है या Colour?", a: "Sequence बड़ा है। 22,100 हाथों में sequence 720 बार बनता है और colour 1,096 बार, इसलिए sequence की rank ऊपर है।" },
  { q: "सबसे बड़ा sequence A-K-Q है या A-2-3?", a: "A-K-Q सबसे बड़ा sequence है, उसके बाद A-2-3, फिर K-Q-J। कुछ घरेलू खेलों में A-2-3 को सबसे ऊपर मानते हैं, इसलिए पहली बाज़ी से पहले तय कर लें।" },
  { q: "क्या 2-3-5, A-A-A से बड़ा है?", a: "नहीं। Classic Teen Patti में A-A-A (इक्कों का Trail) सबसे बड़ा हाथ है और अलग-अलग रंग का 2-3-5 सबसे छोटा। 2-3-5 सिर्फ़ Muflis में जीतता है, जहाँ ranking उल्टी होती है और सबसे छोटा हाथ जीतता है।" },
  { q: "Trail कितनी बार आता है?", a: "आपको लगभग 425 हाथों में एक बार Trail मिलता है। 6 खिलाड़ियों की table पर किसी एक के पास Trail होने का chance 1.40% है, यानी लगभग 71 deal में एक बार।" },
  { q: "Teen Patti में सबसे बड़ा colour कौन सा है?", a: "एक ही suit का A-K-J सबसे बड़ा colour है। एक suit का A-K-Q pure sequence गिना जाता है, जो colour से ऊपर है। Suit की अपनी कोई रैंक नहीं होती, इसलिए पान का A-K-J और हुकुम का A-K-J बराबर हैं।" },
  { q: "क्या Colour, Pair से बड़ा है?", a: "हाँ। Colour (एक ही suit के तीन पत्ते) किसी भी pair से बड़ा है। 22,100 हाथों में 1,096 colour और 3,744 pair बनते हैं, इसलिए colour कम आता है।" },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  inLanguage: "hi-IN",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const schema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: TITLE,
  url: `${SITE_URL}${URL_PATH}`,
  inLanguage: "hi-IN",
  description: DESCRIPTION,
  dateModified: UPDATED,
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([schema, faqSchema]) }} />
      <div lang="hi" className="max-w-4xl mx-auto space-y-8 text-slate-300 leading-relaxed">
        <Breadcrumbs items={[{ name: "Free Tools", href: "/tools/teen-patti-calculator" }, { name: "Hand Rankings Chart (हिंदी)", href: URL_PATH }]} />

        <header className="space-y-4">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
            मुफ़्त chart • हिंदी • अपडेट {updatedDay(UPDATED)}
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

        <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2" aria-labelledby="short-answer">
          <h2 id="short-answer" className="text-xl font-bold text-amber-300">छोटा जवाब</h2>
          <p>
            Teen Patti में हाथों का क्रम है: <strong className="text-white">Trail &gt; Pure Sequence &gt; Sequence &gt; Colour &gt; Pair &gt; High Card</strong>।
            सबसे बड़ा हाथ A-A-A है। सबसे बड़ा sequence <strong className="text-white">A-K-Q, फिर A-2-3</strong>, फिर K-Q-J, और सबसे छोटा 4-3-2।
            पत्तों का क्रम A (सबसे बड़ा), K, Q, J, 10 से 2 तक है; suit की कोई rank नहीं होती।
          </p>
        </section>

        <HandRankingVisual lang="hi" />

        <p className="text-sm">
          <a href="/print/teen-patti-rules-chart.pdf" className="inline-block px-4 py-2 rounded-lg bg-amber-500 text-slate-950 font-bold hover:bg-amber-400 transition">
            3 Patti rules chart PDF डाउनलोड करें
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

        <section className="space-y-3" aria-labelledby="which-hand-wins">
          <h2 id="which-hand-wins" className="text-2xl sm:text-3xl font-bold text-white">कौन सा हाथ जीतेगा? दो हाथ जाँचें</h2>
          <p>एक ही गड्डी से कोई भी दो हाथ चुनें। यह tool विजेता और उसकी वजह बताता है।</p>
          <HandCompare lang="hi" />
          <p>
            खुद को परखना है?{" "}
            <Link href="/blog/teen-patti-sequence-list" className="text-amber-400 underline">मुफ़्त Teen Patti practice game खेलें</Link>
          </p>
        </section>

        <section className="space-y-3" aria-labelledby="faq">
          <h2 id="faq" className="text-2xl sm:text-3xl font-bold text-white">अक्सर पूछे जाने वाले सवाल</h2>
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
