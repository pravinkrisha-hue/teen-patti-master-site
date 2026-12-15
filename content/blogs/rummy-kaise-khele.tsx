import React from "react";
import Link from "next/link";
import RummyHandsVisual from "@/app/components/RummyHandsVisual";
import { updatedMonth } from "./pageInfo";

const SLUG = "rummy-kaise-khele";

const faqs = [
  {
    q: "रमी कैसे खेलते हैं?",
    a: "हर खिलाड़ी को 13 पत्ते मिलते हैं। अपनी बारी में बंद गड्डी या खुली गड्डी से एक पत्ता उठाइए और एक पत्ता फेंकिए। पत्तों को सीक्वेंस और सेट में जमाते रहिए। जब सारे 13 पत्ते सही ग्रुप में हों, जिनमें कम से कम 2 सीक्वेंस हों और 1 प्योर हो, तब आखिरी पत्ता फेंककर डिक्लेयर कीजिए।",
  },
  {
    q: "प्योर सीक्वेंस क्या होता है?",
    a: "एक ही सूट के 3 या ज़्यादा लगातार पत्ते, बिना जोकर के, जैसे 5♥ 6♥ 7♥। डिक्लेयर करने के लिए कम से कम एक प्योर सीक्वेंस ज़रूरी है।",
  },
  {
    q: "13 card rummy कितने लोग खेल सकते हैं?",
    a: "2 से 6 खिलाड़ी। ऑनलाइन टेबल पर आम तौर पर प्रिंटेड जोकर वाली 2 गड्डियाँ होती हैं; घर पर 2 लोग एक गड्डी और एक प्रिंटेड जोकर से खेल सकते हैं।",
  },
  {
    q: "रमी में पॉइंट्स कैसे गिनते हैं?",
    a: "इक्का, बादशाह, बेगम और गुलाम 10-10 पॉइंट के, नंबर वाले पत्ते अपने नंबर जितने, और जोकर 0 पॉइंट का। जीतने वाले के 0 पॉइंट होते हैं और एक डील में ज़्यादा से ज़्यादा 80 पॉइंट लगते हैं।",
  },
  {
    q: "क्या इक्का छोटा भी गिना जाता है?",
    a: "हाँ। A-2-3 और Q-K-A दोनों सही सीक्वेंस हैं, लेकिन K-A-2 सही नहीं है।",
  },
  {
    q: "गलत डिक्लेयर करने पर क्या होता है?",
    a: "गलत शो, जैसे बिना प्योर सीक्वेंस के डिक्लेयर करना, पूरे 80 पॉइंट का होता है। इसलिए डिक्लेयर से पहले हर ग्रुप एक बार जाँच लें।",
  },
  {
    q: "13 card rummy में कौन से 13 पत्ते होते हैं?",
    a: "कोई तय पत्ते नहीं होते। फेंटी हुई गड्डियों से हर खिलाड़ी को कोई भी 13 पत्ते बांटे जाते हैं, और उन्हें सही सीक्वेंस और सेट में जमाना होता है।",
  },
  {
    q: "13 card rummy में कितनी गड्डियाँ लगती हैं?",
    a: "2 से 6 खिलाड़ियों की ऑनलाइन टेबल पर आम तौर पर दो गड्डियाँ, छपे हुए जोकर के साथ, इस्तेमाल होती हैं। घर पर दो खिलाड़ी एक गड्डी और एक छपे जोकर से खेल सकते हैं।",
  },
];

const glance: [string, string][] = [
  ["खिलाड़ी", "2 से 6"],
  ["हर खिलाड़ी के पत्ते", "13"],
  ["गड्डी", "आम तौर पर प्रिंटेड जोकर वाली 2 गड्डियाँ"],
  ["लक्ष्य", "सारे 13 पत्ते सीक्वेंस और सेट में जमाकर सबसे पहले डिक्लेयर करना"],
  ["डिक्लेयर के लिए", "कम से कम 2 सीक्वेंस, जिनमें 1 प्योर"],
  ["एक डील का समय", "लगभग 5 से 15 मिनट"],
];

const steps: [string, string][] = [
  ["13 पत्ते बाँटें", "हर खिलाड़ी को 13 पत्ते मिलते हैं। बाकी पत्ते बंद गड्डी बनते हैं और एक पत्ता सीधा रखकर खुली गड्डी शुरू होती है।"],
  ["जोकर चुनें", "एक पत्ता रैंडम तरीके से वाइल्ड जोकर बनता है। उस नंबर के सारे पत्ते और प्रिंटेड जोकर उस डील में जोकर का काम करते हैं।"],
  ["पत्ता उठाएँ", "अपनी बारी में बंद गड्डी या खुली गड्डी के ऊपर से एक पत्ता उठाइए।"],
  ["पत्ता फेंकें", "एक पत्ता खुली गड्डी पर फेंकिए, ताकि आपके पास हमेशा 13 पत्ते रहें।"],
  ["ग्रुप बनाएँ", "पत्तों को सीक्वेंस और सेट में जमाइए। सबसे पहले प्योर सीक्वेंस बनाइए, क्योंकि उसके बिना डिक्लेयर नहीं होता।"],
  ["डिक्लेयर करें", "जब हर पत्ता सही ग्रुप में हो, 14वाँ पत्ता फेंककर डिक्लेयर कीजिए। आपका हाथ जाँचा जाता है और डील का स्कोर बनता है।"],
];

const points: [string, string][] = [
  ["इक्का, बादशाह, बेगम, गुलाम", "10-10 पॉइंट"],
  ["नंबर वाले पत्ते (2 से 10)", "जितना नंबर, उतने पॉइंट"],
  ["जोकर (वाइल्ड और प्रिंटेड)", "0 पॉइंट"],
  ["डील जीतने वाला", "0 पॉइंट"],
  ["फर्स्ट ड्रॉप (पहला पत्ता उठाने से पहले)", "20 पॉइंट"],
  ["मिडल ड्रॉप (पहले पत्ते के बाद)", "40 पॉइंट"],
  ["गलत शो / एक डील में ज़्यादा से ज़्यादा", "80 पॉइंट"],
];

const th = "p-3 text-left text-xs text-amber-300 font-semibold";

export default function RummyKaiseKhele() {
  return (
    <article className="max-w-4xl mx-auto py-6 text-slate-300 font-sans leading-relaxed space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            inLanguage: "hi-IN",
            mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }),
        }}
      />

      <header className="space-y-5 border-b border-slate-800 pb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
          नियम • हिंदी गाइड • Updated {updatedMonth(SLUG)}
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          Rummy Kaise Khele? 13 Card Rummy के नियम आसान हिंदी में
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          रमी भारत का सबसे लोकप्रिय ताश का खेल है। 13 card rummy में आप पत्ते उठाते और फेंकते हुए अपने हाथ को सीक्वेंस और सेट में
          जमाते हैं, और जो सबसे पहले सही हाथ डिक्लेयर करे, वही डील जीतता है। इस गाइड में हर नियम पत्तों की तस्वीरों के साथ है।
        </p>
        <p className="text-sm">
          Read in English:{" "}
          <Link href="/blog/how-to-play-rummy" hrefLang="en-IN" className="text-amber-400 underline">
            How to play rummy: 13 card rummy rules
          </Link>
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">13 card rummy एक नज़र में</h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[440px]">
            <tbody className="divide-y divide-slate-800">
              {glance.map(([k, v]) => (
                <tr key={k}>
                  <th scope="row" className="p-3 text-left font-semibold text-white w-2/5 bg-slate-900/60">{k}</th>
                  <td className="p-3">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">सीक्वेंस और सेट, पत्तों की तस्वीरों के साथ</h2>
        <p>
          जीतने वाले हाथ का हर पत्ता किसी <strong className="text-white">सीक्वेंस</strong> (एक ही सूट के लगातार पत्ते) या{" "}
          <strong className="text-white">सेट</strong> (एक ही नंबर के पत्ते) में होता है:
        </p>
        <RummyHandsVisual lang="hi" />
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">रमी कैसे खेलें: कदम-दर-कदम</h2>
        <ol className="grid gap-3 sm:grid-cols-2">
          {steps.map(([t, d], i) => (
            <li key={t} className="relative bg-slate-900/70 border border-slate-800 rounded-xl p-4 pl-14">
              <span className="absolute left-4 top-4 w-7 h-7 rounded-full bg-amber-400 text-slate-950 font-black text-sm flex items-center justify-center">
                {i + 1}
              </span>
              <strong className="block text-white">{t}</strong>
              <span className="text-sm">{d}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">रमी के ज़रूरी नियम (Rummy Rules in Hindi)</h2>
        <ul className="space-y-2 list-disc pl-6">
          <li><strong className="text-white">प्योर सीक्वेंस:</strong> एक ही सूट के 3 या ज़्यादा लगातार पत्ते, बिना जोकर, जैसे 5♥ 6♥ 7♥। कम से कम एक ज़रूरी है।</li>
          <li><strong className="text-white">इम्प्योर सीक्वेंस:</strong> एक ही सूट के लगातार पत्ते, जहाँ गायब पत्ते की जगह जोकर हो, जैसे 8♠ 9♠ जोकर J♠।</li>
          <li><strong className="text-white">सेट:</strong> एक ही नंबर के 3 या 4 पत्ते, अलग-अलग सूट के, जैसे Q♣ Q♦ Q♥। जोकर से भी सेट पूरा हो सकता है।</li>
          <li><strong className="text-white">सही हाथ:</strong> कम से कम 2 सीक्वेंस, जिनमें 1 प्योर हो, और बाकी हर पत्ता किसी सीक्वेंस या सेट में।</li>
          <li><strong className="text-white">इक्का:</strong> छोटा (A-2-3) या बड़ा (Q-K-A) दोनों हो सकता है, पर K-A-2 सही नहीं है।</li>
          <li><strong className="text-white">जोकर:</strong> वाइल्ड जोकर और प्रिंटेड जोकर किसी भी पत्ते की जगह ले सकते हैं, सिर्फ़ प्योर सीक्वेंस में नहीं।</li>
          <li><strong className="text-white">ड्रॉप:</strong> आप डील बीच में छोड़ सकते हैं। फर्स्ट ड्रॉप 20 पॉइंट और मिडल ड्रॉप 40 पॉइंट का होता है।</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">रमी में पॉइंट्स कैसे गिनें</h2>
        <p>किसी के डिक्लेयर करने पर बाकी खिलाड़ी अपने उन पत्तों के पॉइंट जोड़ते हैं जो किसी सही ग्रुप में नहीं हैं। कम पॉइंट बेहतर:</p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[400px]">
            <thead className="bg-slate-900/80">
              <tr><th className={th}>पत्ता या स्थिति</th><th className={th}>पॉइंट</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {points.map(([k, v]) => (
                <tr key={k}><td className="p-3 text-white">{k}</td><td className="p-3">{v}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Points, Pool और Deals रमी</h2>
        <ul className="space-y-2 list-disc pl-6">
          <li><strong className="text-white">Points Rummy:</strong> एक ही तेज़ डील; जीतने वाला बाकी खिलाड़ियों से पॉइंट लेता है।</li>
          <li><strong className="text-white">Pool Rummy:</strong> कई डील चलती हैं, जब तक कोई पॉइंट लिमिट (अक्सर 101 या 201) तक न पहुँचे। आखिर में बचा खिलाड़ी जीतता है।</li>
          <li><strong className="text-white">Deals Rummy:</strong> तय गिनती की डील खेली जाती हैं, आखिर में सबसे ज़्यादा चिप्स वाला जीतता है।</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">रमी जीतने के 6 आसान टिप्स</h2>
        <ol className="space-y-2 list-decimal pl-6">
          <li><strong className="text-white">पहले प्योर सीक्वेंस बनाइए।</strong> इसके बिना कोई हाथ डिक्लेयर नहीं होता।</li>
          <li><strong className="text-white">बीच के पत्ते रखिए।</strong> 5, 6 और 7 ज़्यादा सीक्वेंस में फिट होते हैं।</li>
          <li><strong className="text-white">बेकार बड़े पत्ते जल्दी फेंकिए।</strong> किसी और के डिक्लेयर पर हर बड़ा पत्ता 10 पॉइंट का होता है।</li>
          <li><strong className="text-white">खुली गड्डी पर नज़र रखिए।</strong> सामने वाला क्या उठा रहा है, उसे वो पत्ते मत दीजिए।</li>
          <li><strong className="text-white">जोकर सोच-समझकर लगाइए,</strong> इम्प्योर सीक्वेंस और सेट के लिए।</li>
          <li><strong className="text-white">डिक्लेयर से पहले जाँचिए।</strong> गलत शो पूरे 80 पॉइंट का होता है।</li>
        </ol>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">और पढ़ें</h2>
        <p>
          सीखने का सबसे आसान तरीका practice टेबल है। हमारे{" "}
          <Link href="/games/rummy-circle" className="text-amber-400 underline">Rummy Circle</Link> और{" "}
          <Link href="/games/junglee-rummy" className="text-amber-400 underline">Junglee Rummy</Link> रिव्यू पढ़ें। तेज़ 3 पत्तों
          वाला खेल पसंद है? <Link href="/blog/teen-patti-master-kaise-khele" className="text-amber-400 underline">Teen Patti kaise khele</Link>{" "}
          और <Link href="/blog/teen-patti-kaise-jeete" className="text-amber-400 underline">Teen Patti kaise jeete</Link> देखें। पैसे से
          ऑनलाइन खेलने का कानून हमारी <Link href="/blog/is-teen-patti-master-legal-hindi" className="text-amber-400 underline">PROGA 2025 हिंदी गाइड</Link> में है।
        </p>
      </section>

      <section className="space-y-4">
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
    </article>
  );
}
