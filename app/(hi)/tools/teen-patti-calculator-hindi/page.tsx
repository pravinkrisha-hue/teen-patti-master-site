import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import OddsCalculator from "@/app/components/tools/OddsCalculator";
import { SITE_NAME, SITE_URL } from "@/app/siteTeam";
import { SHARE_IMAGE } from "@/app/shareImage";

const URL_PATH = "/tools/teen-patti-calculator-hindi";
const EN_PATH = "/tools/teen-patti-calculator";
const TITLE = "Teen Patti Odds Calculator: आपका हाथ कितना मज़बूत? (हिंदी)";
const DESCRIPTION =
  "मुफ़्त Teen Patti odds calculator: कोई भी 3 पत्ते चुनें और देखें हाथ का नाम, एक खिलाड़ी से जीतने का chance और 22,100 हाथों में आपकी ranking।";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL_PATH, languages: { "en-IN": EN_PATH, "hi-IN": URL_PATH, "x-default": EN_PATH } },
  openGraph: { type: "website", url: URL_PATH, siteName: SITE_NAME, locale: "hi_IN", title: TITLE, description: DESCRIPTION, images: [SHARE_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [SHARE_IMAGE] },
};

const faqs = [
  {
    q: "Teen Patti odds calculator कैसे काम करता है?",
    a: "यह आपके तीन पत्तों की तुलना बाकी 49 पत्तों से बनने वाले हर हाथ (18,424 हाथ) से करता है और गिनता है कि आप कितनों से जीतते हैं, कितनों से बराबरी होती है और कितनों से हारते हैं। साथ ही सभी 22,100 संभावित हाथों में आपकी ranking भी दिखाता है।",
  },
  {
    q: "Teen Patti में अच्छा हाथ कौन सा है?",
    a: "कोई भी Pair हर High Card हाथ से बड़ा होता है, जो सभी हाथों का 74.4% है। लगभग चार में से एक हाथ ही Pair या उससे बेहतर होता है। Trail, Pure Sequence और Sequence मिलाकर 4% से भी कम हाथों में आते हैं।",
  },
  {
    q: "क्या इस calculator में A-2-3 बड़ा sequence है?",
    a: "हाँ। Calculator आम table नियम मानता है: A-K-Q सबसे बड़ा sequence है, फिर A-2-3, फिर K-Q-J से लेकर 4-3-2 तक। K-A-2 sequence नहीं है।",
  },
  {
    q: "क्या यह Muflis, AK47 या Joker के लिए भी काम करता है?",
    a: "नहीं, यह classic Teen Patti ranking पर चलता है। Joker और Muflis tables पर ranking बदल जाती है, उनके नियम हमारी variation गाइड में हैं।",
  },
];

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Teen Patti Odds Calculator (हिंदी)",
    url: `${SITE_URL}${URL_PATH}`,
    inLanguage: "hi-IN",
    applicationCategory: "GameApplication",
    operatingSystem: "Any (web browser)",
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    description: DESCRIPTION,
    publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: "hi-IN",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  },
];

export default function TeenPattiCalculatorHindiPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white py-10 px-4 sm:px-6 md:px-8 font-sans">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div lang="hi" className="max-w-4xl mx-auto space-y-8 text-slate-300 leading-relaxed">
        <Breadcrumbs items={[{ name: "Free Tools", href: EN_PATH }, { name: "Odds Calculator (हिंदी)", href: URL_PATH }]} />

        <header className="space-y-4">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
            मुफ़्त tool • हिंदी
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Teen Patti Odds Calculator: आपका हाथ कितना मज़बूत है?
          </h1>
          <p className="text-base sm:text-lg text-slate-400">
            कोई भी तीन पत्ते चुनें और देखें: हाथ का नाम, एक खिलाड़ी से जीतने का chance, और सभी 22,100 Teen Patti हाथों में आपका
            हाथ कहाँ आता है। हर नंबर अंदाज़े से नहीं, पूरी गिनती से निकाला गया है।
          </p>
          <p className="text-sm">
            Read in English:{" "}
            <Link href={EN_PATH} hrefLang="en-IN" className="text-amber-400 underline">Teen Patti odds calculator</Link>
          </p>
        </header>

        <OddsCalculator lang="hi" />

        <section className="space-y-3">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">नतीजा कैसे पढ़ें</h2>
          <ul className="space-y-2 list-disc pl-6">
            <li><strong className="text-white">1 खिलाड़ी से जीत:</strong> एक खिलाड़ी के संभावित हाथों में से कितनों से आपका हाथ बड़ा है।</li>
            <li><strong className="text-white">बराबरी:</strong> बिल्कुल बराबर ताकत वाले हाथ, जैसे अलग suit में A-K-9 बनाम A-K-9।</li>
            <li><strong className="text-white">X% से बेहतर:</strong> हर संभावित तीन पत्तों के हाथ से तुलना।</li>
          </ul>
          <p>
            Table पर ज़्यादा खिलाड़ी हों तो किसी के पास बेहतर हाथ होने का chance बढ़ जाता है। पूरी ranking हमारी{" "}
            <Link href="/blog/teen-patti-sequence-list" className="text-amber-400 underline">Teen Patti sequence list (हिंदी)</Link> में है, और
            Joker या Muflis के नियम{" "}
            <Link href="/blog/teen-patti-variations-hindi" className="text-amber-400 underline">variations हिंदी गाइड</Link> में। सभी हाथ एक नज़र
            में देखने के लिए{" "}
            <Link href="/tools/hand-rankings-chart-hindi" className="text-amber-400 underline">hand rankings chart (हिंदी)</Link> देखें।
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">अक्सर पूछे जाने वाले सवाल</h2>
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
          18+ के लिए। अपना बजट तय करके खेलें। हमारा{" "}
          <Link href="/responsible-gaming" className="text-amber-400 underline">Responsible Gaming</Link> पेज पढ़ें।
        </p>
      </div>
    </div>
  );
}
