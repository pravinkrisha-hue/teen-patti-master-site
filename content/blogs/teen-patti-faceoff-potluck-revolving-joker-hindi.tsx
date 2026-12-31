import React from "react";
import Link from "next/link";

const faqs = [
  {
    q: "क्या Faceoff, Potluck और Revolving Joker classic Teen Patti के नियम हैं?",
    a: "नहीं। Classic game में 52 पत्तों की deck होती है जिसमें joker नहीं होते, और हर खिलाड़ी को 3 पत्ते मिलते हैं। ये तीनों Octro variations पत्तों या wild cards के काम करने का तरीका बदलते हैं, इसलिए इनका खेल classic game से अलग चलता है।",
  },
  {
    q: "Faceoff में कौन से पत्ते इस्तेमाल होते हैं?",
    a: "Faceoff में सिर्फ़ 10, J, Q, K और A पत्ते इस्तेमाल होते हैं। हर खिलाड़ी को इसी समूह में से पत्ते मिलते हैं, और सबसे अच्छा 3 पत्तों का hand जीतता है।",
  },
  {
    q: "Potluck में pack का क्या मतलब है?",
    a: "Pack का मतलब है fold करना, यानी आप hand छोड़ देते हैं। Potluck में आप pack कर सकते हैं, Blind खेल सकते हैं या Seen खेल सकते हैं, और आप Blind हैं या Seen, इसी के हिसाब से सिर्फ़ एक bet value ली जाती है।",
  },
  {
    q: "क्या Revolving Joker में joker पत्ते हमेशा एक जैसे रहते हैं?",
    a: "नहीं। Dealer शुरू में joker पत्ते खोलता है, जैसे A, 2 और 9। Game के दौरान dealer नए joker निकाल सकता है, जैसे 3, 7 और J, इसलिए खेल आगे बढ़ने पर wild cards बदलते रहते हैं।",
  },
  {
    q: "क्या ये variations हर app में एक जैसे चलते हैं?",
    a: "ज़रूरी नहीं। नियम हर app में अलग हो सकते हैं, और यह गाइड Octro के आधिकारिक rules page को आधार बनाती है। बैठने से पहले table की rules screen खोलकर देख लें कि उस table पर क्या लागू है।",
  },
];

const comparison: [string, string, string, string][] = [
  [
    "Faceoff",
    "सिर्फ़ 10, J, Q, K और A पत्ते इस्तेमाल होते हैं",
    "Table की rules screen देखें",
    "सबसे अच्छा 3 पत्तों का hand",
  ],
  [
    "Potluck",
    "Blind या Seen स्थिति के हिसाब से एक bet value ली जाती है",
    "Pack, Blind या Seen",
    "सबसे अच्छा hand",
  ],
  [
    "Revolving Joker",
    "Dealer joker पत्ते खोलता है और खेल के दौरान नए निकालता है",
    "Table की rules screen देखें",
    "Table की rules screen देखें",
  ],
];

const th = "p-3 text-left text-xs text-amber-300 font-semibold";

export default function TeenPattiFaceoffPotluckRevolvingJokerHindi() {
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
          Variations • हिंदी गाइड
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          Teen Patti Faceoff, Potluck aur Revolving Joker: Octro के variations आसान हिंदी में
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          Faceoff, Potluck और Revolving Joker, Octro के app में मिलने वाले Teen Patti के तीन variations हैं। हर variation
          classic तीन पत्तों वाले खेल का एक हिस्सा बदलता है। इस गाइड में Octro के आधिकारिक rules page की बात को आसान भाषा में
          समझाया गया है, और आखिर में एक तुलना वाली table है।
        </p>
        <p className="text-sm">
          Read in English:{" "}
          <Link href="/blog/teen-patti-faceoff-potluck-revolving-joker" hrefLang="en-IN" className="text-amber-400 underline">
            Teen Patti Faceoff, Potluck and Revolving Joker
          </Link>
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">छोटा जवाब</h2>
        <p>
          <strong className="text-white">Faceoff</strong> में सिर्फ़ 10, J, Q, K और A पत्ते होते हैं, और सबसे अच्छा 3 पत्तों
          का hand जीतता है। <strong className="text-white">Potluck</strong> में आप pack कर सकते हैं, Blind या Seen खेल
          सकते हैं, और स्थिति के हिसाब से एक bet value ली जाती है। <strong className="text-white">Revolving Joker</strong> में
          खेल के दौरान wild cards बदलते रहते हैं, क्योंकि dealer नए joker निकालता है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Faceoff: पाँच ranks वाला खेल</h2>
        <p>
          Faceoff में खेल में इस्तेमाल होने वाले पत्ते पाँच ranks तक सीमित हैं: 10, J, Q, K और A। हर खिलाड़ी को इसी समूह
          में से पत्ते मिलते हैं, और सबसे अच्छा 3 पत्तों का hand जीतता है। पत्ते सीमित हैं, इसलिए अपना hand देखने से पहले
          यह याद रखना मदद करता है कि कौन से पत्ते खेल में हैं।
        </p>
        <p>
          Classic hand order और table पर इस्तेमाल होने वाले शब्द समझने हों, तो पहले हमारी{" "}
          <Link href="/blog/teen-patti-terms-hindi" className="text-amber-400 underline">Teen Patti शब्दावली (हिंदी)</Link>{" "}
          पढ़ लें।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Potluck: Pack, Blind या Seen</h2>
        <p>
          Potluck में हर खिलाड़ी के पास तीन विकल्प होते हैं: Pack, Blind खेलना या Seen खेलना। Pack का मतलब है fold करना,
          यानी आप hand छोड़ देते हैं। Blind खेलने का मतलब है पत्ते देखे बिना bet लगाना। Seen खेलने का मतलब है पहले पत्ते
          देखकर bet लगाना।
        </p>
        <p>
          Potluck का असली फ़र्क bet में है। यहाँ सिर्फ़ एक bet value ली जाती है, और कौन सी value लागू होगी, यह इस पर
          निर्भर करता है कि आप Blind हैं या Seen। जीतता वही है जिसका hand सबसे अच्छा हो। इन दोनों स्थितियों को विस्तार से
          समझने के लिए पढ़ें{" "}
          <Link href="/blog/teen-patti-blind-vs-seen-hindi" className="text-amber-400 underline">Blind बनाम Seen (हिंदी)</Link>।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Revolving Joker: बदलते wild cards</h2>
        <p>
          Revolving Joker में joker पत्ते होते हैं, पर उनका समूह तय नहीं रहता। Dealer शुरू में joker पत्ते खोलता है। Octro
          के उदाहरण में A, 2 और 9 joker बन जाते हैं। खेल के दौरान dealer नए joker निकाल सकता है, जैसे 3, 7 और J, इसलिए
          खेल आगे बढ़ने पर wild cards बदलते हैं।
        </p>
        <p>
          इसका मतलब है कि शुरू में जो joker दिखे थे, बाद में वे वही न रहें। हर बार कुछ चलने से पहले table पर दिख रहे
          joker पत्ते दोबारा देख लें।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">तीनों variations की तुलना</h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[560px]">
            <thead className="bg-slate-900/80">
              <tr>
                <th className={th}>Variation</th>
                <th className={th}>क्या बदलता है</th>
                <th className={th}>खिलाड़ी के विकल्प</th>
                <th className={th}>जीत</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {comparison.map(([name, change, options, winner]) => (
                <tr key={name}>
                  <td className="p-3 font-semibold text-white">{name}</td>
                  <td className="p-3">{change}</td>
                  <td className="p-3">{options}</td>
                  <td className="p-3">{winner}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-white">अपने app के नियम जाँचें</h2>
        <p>
          नियम हर app में अलग होते हैं। ऊपर की जानकारी Octro के आधिकारिक rules page से ली गई है, और दूसरे apps इन
          variations को अलग तरह से सेट कर सकते हैं। बैठने से पहले table की rules screen खोलें और देखें कि पत्ते कौन से हैं,
          bet के नियम क्या हैं, joker पत्ते कैसे बदलते हैं और जीत कैसे तय होती है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">आगे क्या पढ़ें</h2>
        <p>
          इन variations को बाकी Teen Patti गाइड के साथ देखना हो, तो{" "}
          <Link href="/blog/teen-patti-variations-hindi" className="text-amber-400 underline">Teen Patti variations (हिंदी)</Link>{" "}
          पढ़ें। Hand की कीमत जाँचने के लिए{" "}
          <Link href="/tools/teen-patti-calculator-hindi" className="text-amber-400 underline">Teen Patti calculator (हिंदी)</Link>{" "}
          भी काम आ सकता है। पाँच पत्तों वाला खेल सीखना हो, तो{" "}
          <Link href="/blog/poker-kaise-khele" className="text-amber-400 underline">Poker rules in Hindi</Link>{" "}
          पढ़ें। पहला hand खेलने से पहले rules screen पढ़ें, और मज़े के लिए खेलें।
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

      <p className="text-xs text-slate-400">
        18+ के लिए। अपना बजट तय करके खेलें। हमारा{" "}
        <Link href="/responsible-gaming" className="text-amber-400 underline">Responsible Gaming</Link> पेज पढ़ें।
      </p>
    </article>
  );
}
