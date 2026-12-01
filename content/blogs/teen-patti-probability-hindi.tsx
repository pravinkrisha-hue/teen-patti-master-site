import React from "react";
import Image from "next/image";
import Link from "next/link";
import DeeperSections from "./deeperSections";

// 52 पत्तों में से 3 पत्ते = 22,100 हाथ
const hands = [
  { name: "Trail (एक जैसे तीन पत्ते)", ways: 52, how: "13 नंबर × हर नंबर के 3 suit चुनने के 4 तरीके", pct: "0.24%", odds: "425 में 1" },
  { name: "Pure Sequence", ways: 48, how: "12 sequence × 4 suit", pct: "0.22%", odds: "460 में 1" },
  { name: "Sequence", ways: 720, how: "12 sequence × 64 suit combinations, उनमें से 48 pure sequence घटाकर", pct: "3.26%", odds: "31 में 1" },
  { name: "Colour", ways: 1096, how: "4 suit × 3 नंबर चुनने के 286 तरीके, उनमें से 48 pure sequence घटाकर", pct: "4.96%", odds: "20 में 1" },
  { name: "Pair", ways: 3744, how: "13 नंबर × 6 suit जोड़ियाँ × तीसरे पत्ते के 48 विकल्प", pct: "16.94%", odds: "6 में 1" },
  { name: "High Card", ways: 16440, how: "बाकी सारे हाथ", pct: "74.39%", odds: "4 में 3" },
];

const faqs = [
  {
    q: "Teen Patti में कुल कितने हाथ बन सकते हैं?",
    a: "22,100। 52 पत्तों की deck में से 3 पत्ते चुनने के इतने ही तरीके हैं (52 × 51 × 50 ÷ 6)।",
  },
  {
    q: "Teen Patti में Trail आने की probability कितनी है?",
    a: "22,100 में से 52, यानी लगभग 0.24%। मोटे तौर पर हर 425 हाथ में एक बार। कोई खास Trail, जैसे A-A-A, इससे भी बहुत कम आता है: 22,100 में से 4, यानी लगभग 5,525 हाथ में एक बार।",
  },
  {
    q: "क्या Pure Sequence, Trail से ज़्यादा rare है?",
    a: "हाँ, थोड़ा सा: Pure Sequence के 48 तरीके हैं और Trail के 52। फिर भी पारंपरिक नियमों में Trail को ही ऊपर रखा जाता है।",
  },
  {
    q: "Pair या उससे बड़ा हाथ कितनी बार आता है?",
    a: "लगभग 25.6% बार, यानी मोटे तौर पर हर चार में से एक हाथ। चार में से तीन हाथ सिर्फ़ High Card होते हैं।",
  },
];

export default function TeenPattiProbabilityHindi() {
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
          Probability • हिंदी गाइड
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          Teen Patti Probability: हर हाथ के chances और odds आसान हिंदी में
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          Sequence, Colour को क्यों हराता है? Trail सच में कितना rare है? और कितनी बार हाथ में कुछ भी नहीं आता? Teen Patti
          एक ही 52 पत्तों की deck और हर खिलाड़ी को तीन पत्तों से खेला जाता है, इसलिए इन सब सवालों का एकदम सटीक जवाब निकलता है।
          नीचे हर हाथ के नंबर हैं, उन्हें कैसे गिना जाता है, और table पर उनका क्या मतलब है।
        </p>
        <p className="text-sm">
          Read in English:{" "}
          <Link href="/blog/teen-patti-probability" hrefLang="en-IN" className="text-amber-400 underline">
            Teen Patti probability and odds
          </Link>
        </p>
        <div className="flex justify-center">
          <Image
            src="/teen-patti-master-gold.webp"
            alt="Teen Patti probability: हर हाथ के chances और odds"
            width={512}
            height={512}
            sizes="(max-width: 560px) 100vw, 512px"
            className="w-full max-w-[512px] h-auto rounded-2xl border border-slate-800 shadow-xl"
            priority
          />
        </div>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">छोटा जवाब</h2>
        <p>
          Teen Patti में कुल <strong className="text-white">22,100</strong> हाथ बन सकते हैं, और उनमें से चार में से तीन सिर्फ़{" "}
          <strong className="text-white">High Card</strong> होते हैं। Pair या उससे बड़ा हाथ लगभग{" "}
          <strong className="text-white">हर चार में एक बार</strong>, Sequence या उससे बड़ा लगभग{" "}
          <strong className="text-white">27 में एक बार</strong>, और Trail सिर्फ़ लगभग{" "}
          <strong className="text-white">425 हाथ में एक बार</strong> आता है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">हर हाथ की probability और odds</h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900 text-slate-400">
              <tr>
                <th className="p-3">हाथ</th>
                <th className="p-3">कितने तरीके</th>
                <th className="p-3">कैसे गिना</th>
                <th className="p-3">Probability</th>
                <th className="p-3">Odds</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {hands.map((h) => (
                <tr key={h.name}>
                  <td className="p-3 text-white font-semibold">{h.name}</td>
                  <td className="p-3">{h.ways.toLocaleString("en-IN")}</td>
                  <td className="p-3">{h.how}</td>
                  <td className="p-3 whitespace-nowrap">{h.pct}</td>
                  <td className="p-3 whitespace-nowrap">{h.odds}</td>
                </tr>
              ))}
              <tr className="bg-slate-900/60">
                <td className="p-3 text-white font-semibold">कुल</td>
                <td className="p-3">22,100</td>
                <td className="p-3">52 × 51 × 50 ÷ 6</td>
                <td className="p-3">100%</td>
                <td className="p-3"></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">गिनती कैसे होती है</h2>
        <ul className="space-y-3 list-disc pl-6">
          <li>
            <strong className="text-white">कुल हाथ:</strong> 52 में से 3 पत्ते चुनें और क्रम की परवाह न करें, तो 52 × 51 × 50 ÷
            (3 × 2 × 1) = 22,100।
          </li>
          <li>
            <strong className="text-white">Trail:</strong> एक नंबर चुनें (13 विकल्प) और उसके 4 में से 3 suit (4 तरीके), यानी 52 हाथ।
          </li>
          <li>
            <strong className="text-white">Sequence:</strong> तीन पत्तों के कुल 12 run हैं (A-K-Q से लेकर 4-3-2 तक, साथ में A-2-3)।
            हर पत्ता 4 में से किसी भी suit का हो सकता है, तो 12 × 64 = 768। इनमें से 48 में तीनों suit एक जैसे होते हैं, वे Pure
            Sequence हैं; बाकी 720 सामान्य Sequence हैं।
          </li>
          <li>
            <strong className="text-white">Colour:</strong> एक suit चुनें (4) और उसके 13 में से कोई भी 3 नंबर (286 तरीके), तो
            1,144। इनमें से 48 Pure Sequence हटा दें, बचते हैं 1,096।
          </li>
          <li>
            <strong className="text-white">Pair:</strong> pair का नंबर चुनें (13), उसके दो suit (6 तरीके) और किसी दूसरे नंबर का
            कोई भी पत्ता (48), यानी 3,744।
          </li>
          <li>
            <strong className="text-white">High Card:</strong> जो बचा, वह सब: 16,440।
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Hand ranking इसी क्रम में क्यों है</h2>
        <p>
          जो हाथ जितना rare, वह उतना ऊपर। Sequence (720 तरीके) Colour (1,096) से rare है, इसलिए Sequence जीतता है। Five-card
          poker में यह उल्टा होता है, जैसा हमारी{" "}
          <Link href="/blog/teen-patti-vs-poker-hindi" className="text-amber-400 underline">Teen Patti vs Poker हिंदी गाइड</Link>{" "}
          में बताया गया है। बस सबसे ऊपर एक अपवाद है: Pure Sequence (48 तरीके) असल में Trail (52 तरीके) से थोड़ा ज़्यादा rare है,
          फिर भी परंपरा के हिसाब से Trail को ही सबसे बड़ा हाथ माना जाता है। पूरा क्रम हमारी{" "}
          <Link href="/blog/teen-patti-sequence-list" className="text-amber-400 underline">Teen Patti sequence list</Link> में देखें।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Table पर काम आने वाले कुछ नंबर</h2>
        <ul className="space-y-2 list-disc pl-6">
          <li><strong className="text-white">Pair या उससे बड़ा:</strong> 5,660 हाथ, लगभग 25.6%, यानी मोटे तौर पर चार में एक।</li>
          <li><strong className="text-white">Sequence या उससे बड़ा:</strong> 820 हाथ, लगभग 3.7%, यानी मोटे तौर पर 27 में एक।</li>
          <li><strong className="text-white">कोई खास Trail (जैसे A-A-A):</strong> 4 हाथ, लगभग 5,525 में एक बार।</li>
          <li><strong className="text-white">A-K-Q Pure Sequence:</strong> यह भी 4 हाथ, लगभग 5,525 में एक बार।</li>
        </ul>
        <p>
          Table पर जितने ज़्यादा खिलाड़ी, उतनी तेज़ी से यह chance बढ़ता है कि <em>किसी एक</em> के पास Pair या उससे बड़ा हाथ हो।
          मोटे अंदाज़े से (हर हाथ को अलग मानकर, जो समझने के लिए काफ़ी है), दो विरोधियों के साथ यह लगभग 45%, तीन के साथ लगभग
          59% और चार के साथ लगभग 69% होता है। इसीलिए छोटा Pair आमने-सामने के खेल में मज़बूत है, पर भरी table पर बस औसत।
        </p>
        <p>
          अपने हाथ की ताकत तुरंत जाँचनी हो तो हमारा{" "}
          <Link href="/tools/teen-patti-calculator" className="text-amber-400 underline">Teen Patti calculator</Link> इस्तेमाल करें।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Maths क्या बताता है और क्या नहीं</h2>
        <p>
          Probability यह बताती है कि आपका हाथ दूसरों के मुकाबले कितना मज़बूत होने की संभावना रखता है। यह नहीं बताती कि अगला
          पत्ता क्या आएगा: हर deal अपने आप में अलग होती है, इसलिए लगातार कमज़ोर हाथ आने के बाद अच्छा हाथ &quot;आना तय&quot;
          नहीं हो जाता, और कोई trick या ऐप पत्ते पहले से नहीं बता सकता। इन नंबरों से तय करें कि कब Pack करना है और कब टिके
          रहना है। तरीका हमारी{" "}
          <Link href="/blog/teen-patti-kaise-jeete" className="text-amber-400 underline">Teen Patti kaise jeete</Link> गाइड में है,
          और बाकी सब जानकारी हमारे{" "}
          <Link href="/hi" className="text-amber-400 underline">Teen Patti Master हिंदी गाइड</Link> पेज पर।
        </p>
      </section>

      <DeeperSections slug="teen-patti-probability-hindi" />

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

      <p className="text-xs text-slate-400">
        18+ के लिए। अपना बजट तय करके खेलें। हमारा{" "}
        <Link href="/responsible-gaming" className="text-amber-400 underline">Responsible Gaming</Link> पेज पढ़ें।
      </p>
    </article>
  );
}
