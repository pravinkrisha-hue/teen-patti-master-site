import React from "react";
import Link from "next/link";

const faqs = [
  {
    q: "Points rummy क्या है?",
    a: "Points rummy, 13 card rummy का एक deal वाला format है। जीतने वाले के 0 points होते हैं, और वह बाकी खिलाड़ियों के बचे हुए points को table की point value से गुणा करके लेता है।",
  },
  {
    q: "Points rummy में जीतने वाला पैसे कैसे लेता है?",
    a: "हारने वालों के points का जोड़ लिया जाता है, फिर उसे point value से गुणा किया जाता है। उदाहरण: 30 और 25 points, ₹2 प्रति point पर, यानी 55 × ₹2 = ₹110।",
  },
  {
    q: "क्या एक deal में points की कोई सीमा है?",
    a: "हाँ। किसी भी खिलाड़ी के एक deal में 80 points से ज़्यादा नहीं गिने जाते, और wrong show भी 80 points का होता है। इसलिए एक खिलाड़ी एक deal में ज़्यादा से ज़्यादा 80 गुणा point value दे सकता है।",
  },
  {
    q: "First drop और middle drop में क्या फ़र्क है?",
    a: "First drop पहला पत्ता उठाने से पहले छोड़ने पर लगता है और 20 points का है। Middle drop पहला पत्ता उठाने के बाद छोड़ने पर लगता है और 40 points का है।",
  },
  {
    q: "क्या points rummy और pool rummy एक ही हैं?",
    a: "नहीं। Points rummy एक deal के बाद तय हो जाता है। Pool rummy में कई deals चलती हैं, हर खिलाड़ी का total जुड़ता है, और limit (अक्सर 101 या 201) से नीचे बचा आखिरी खिलाड़ी pool जीतता है।",
  },
  {
    q: "Rummy में इक्का 5, 10 या 15 points का होता है?",
    a: "13 card Indian rummy में, points rummy समेत, बिना group वाला इक्का 10 points का होता है, ठीक बादशाह, बेगम और गुलाम की तरह। इक्के के 5 या 15 points Rummy 500 जैसे दूसरे card games के नियम हैं, जिनमें scoring अलग होती है।",
  },
];

const scoring: [string, string][] = [
  ["Ace, King, Queen, Jack (बिना group के)", "10-10 points"],
  ["नंबर वाले पत्ते 2 से 10 (बिना group के)", "जितना नंबर, उतने points"],
  ["Joker (wild और printed)", "0 points"],
  ["Deal जीतने वाला", "0 points"],
  ["First drop (पत्ता उठाने से पहले)", "20 points"],
  ["Middle drop (पत्ता उठाने के बाद)", "40 points"],
  ["Wrong show", "80 points"],
  ["एक deal में maximum", "80 points"],
];

const example: [string, string, string, string][] = [
  ["A", "सही hand declare किया", "0", "जीतता है, B और C से लेता है"],
  ["B", "खेला, बचे पत्ते", "18", "₹18 देता है"],
  ["C", "खेला, बचे पत्ते", "92, पर 80 माने गए", "₹80 देता है"],
];

const formats: [string, string, string][] = [
  ["Points Rummy", "एक deal", "जीतने वाला बाकी खिलाड़ियों के points × point value लेता है"],
  ["Pool Rummy", "कई deals, जब तक खिलाड़ी limit (अक्सर 101 या 201) तक न पहुँचें", "आखिर में limit से नीचे बचा खिलाड़ी pool जीतता है"],
  ["Deals Rummy", "तय संख्या में deals (अक्सर 2 या 3)", "आखिरी deal के बाद सबसे ज़्यादा chips वाला जीतता है"],
];

const th = "p-3 text-left text-xs text-amber-300 font-semibold";

export default function PointsRummyHindi() {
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
          Rummy नियम • हिंदी गाइड
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          Points Rummy Kaise Khele? One Deal, Point Value और जीत का हिसाब आसान हिंदी में
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          Points rummy, 13 card rummy का सबसे तेज़ तरीका है। इसमें सिर्फ़ एक deal होती है, table हर point की कीमत रुपये में
          तय करता है, और जीतने वाला बाकी खिलाड़ियों से पैसे लेता है। इस गाइड में deal कैसे खेली जाती है, points, drop और
          wrong show कैसे गिने जाते हैं, और पैसे का हिसाब कैसे लगता है, यह सब समझाया गया है। साथ में 3 खिलाड़ियों और ₹1 प्रति
          point का पूरा उदाहरण भी है।
        </p>
        <p className="text-sm">
          Read in English:{" "}
          <Link href="/blog/points-rummy" hrefLang="en-IN" className="text-amber-400 underline">
            Points rummy rules: one deal, point value and collection
          </Link>
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">छोटा जवाब</h2>
        <p>
          Points rummy में एक ही deal होती है। जीतने वाले के 0 points होते हैं और वह बाकी खिलाड़ियों के points का जोड़{" "}
          <strong className="text-white">table की point value से गुणा करके लेता है</strong>। ₹1 प्रति point पर अगर हारने
          वालों के कुल 98 points हैं, तो जीतने वाले को ₹98 मिलते हैं। एक deal में किसी भी खिलाड़ी के points 80 से ऊपर नहीं
          जाते।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Points rummy क्या है?</h2>
        <p>
          Points rummy में वही 13 पत्तों वाले नियम चलते हैं जो भारत के बाकी rummy formats में होते हैं। पत्ता उठाकर और
          फेंककर sequence और set बनाए जाते हैं, declare करने के लिए कम से कम दो sequence चाहिए जिनमें एक pure हो, और joker
          भी उसी तरह काम करता है। फ़र्क अंत में है। Points rummy एक ही deal का खेल है, इसलिए उस deal का नतीजा ही points
          और पैसे तय कर देता है। अगर ये basics नए हैं, तो पहले{" "}
          <Link href="/blog/rummy-kaise-khele" className="text-amber-400 underline">13 card rummy के नियम (हिंदी)</Link>{" "}
          पढ़ लें।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Points rummy की deal कैसे खेली जाती है</h2>
        <ol className="space-y-2 list-decimal pl-6">
          <li><strong className="text-white">सबको 13 पत्ते मिलते हैं</strong> और deal शुरू होती है।</li>
          <li><strong className="text-white">खिलाड़ी पत्ता उठाते और फेंकते हैं</strong>, जब तक कोई एक सही hand declare न करे।</li>
          <li><strong className="text-white">बाकी खिलाड़ी वो पत्ते गिनते हैं</strong> जो किसी valid group में नहीं हैं।</li>
          <li><strong className="text-white">Table की point value</strong> उन points को रुपयों में बदल देती है।</li>
          <li><strong className="text-white">जीतने वाला हर उस खिलाड़ी से लेता है</strong> जिसके points उस deal में लगे।</li>
        </ol>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">जीतने वाला पैसे कैसे लेता है</h2>
        <p>जीतने वाला हारने वालों के points को point value से गुणा करके लेता है:</p>
        <p className="font-semibold text-white">
          जीतने वाले का हिसाब = (बाकी खिलाड़ियों के points का जोड़) × point value
        </p>
        <p>
          हर हारने वाला अपने points को उसी point value से गुणा करके देता है। जीतने वाले के 0 points होते हैं, इसलिए उसके अपने
          हाथ का कोई हिस्सा जोड़ में नहीं जाता। Point value table तय करती है, इसलिए join करने से पहले table की rules screen
          देख लें कि एक point की कीमत कितनी है।
        </p>
        <p>
          एक deal में कोई भी खिलाड़ी 80 points से ज़्यादा नहीं गिना जाता। ₹1 प्रति point पर किसी एक खिलाड़ी से एक deal में
          ज़्यादा से ज़्यादा ₹80 लगते हैं।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Points, drop और wrong show</h2>
        <p>जब कोई खिलाड़ी declare करता है, तो बाकी table के points ऐसे गिने जाते हैं:</p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[420px]">
            <thead className="bg-slate-900/80">
              <tr><th className={th}>पत्ता या स्थिति</th><th className={th}>Points</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {scoring.map(([k, v]) => (
                <tr key={k}><td className="p-3 text-white">{k}</td><td className="p-3">{v}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          <strong className="text-white">First drop</strong> में deal पहला पत्ता उठाने से पहले छोड़ी जाती है, और{" "}
          <strong className="text-white">middle drop</strong> में पहला पत्ता उठाने के बाद। दोनों में हाथ के points की जगह उस
          deal का तय drop cost लगता है। Wrong show का मतलब है ऐसा declare जो नियमों पर खरा न उतरे, और इस पर 80 points लगते हैं।
        </p>
        <h3 className="text-xl font-semibold text-white">Drop कब मदद कर सकता है</h3>
        <p>
          कमज़ोर शुरुआती हाथ, जिसमें जुड़े हुए पत्ते कम हों, बड़ा नुकसान बन सकता है। First drop 20 points का है और middle
          drop 40 points का, जबकि पूरे हाथ पर एक deal में 80 points तक लग सकते हैं। अगर पत्ते एक साथ नहीं आ रहे, तो जल्दी
          drop करें। अगर valid declaration का साफ़ रास्ता दिख रहा है, तो खेलते रहें।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">उदाहरण: 3 खिलाड़ी, ₹1 प्रति point</h2>
        <p>
          खिलाड़ी A, B और C एक ऐसी table पर हैं जहाँ हर point ₹1 का है। A एक सही hand declare करता है, इसलिए deal खत्म होती है।
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[520px]">
            <thead className="bg-slate-900/80">
              <tr>
                <th className={th}>खिलाड़ी</th>
                <th className={th}>Deal का नतीजा</th>
                <th className={th}>Points</th>
                <th className={th}>रकम</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {example.map(([p, r, pts, amt]) => (
                <tr key={p}>
                  <td className="p-3 font-semibold text-white">{p}</td>
                  <td className="p-3">{r}</td>
                  <td className="p-3">{pts}</td>
                  <td className="p-3">{amt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="space-y-2 list-disc pl-6">
          <li>
            <strong className="text-white">B:</strong> B के बचे पत्तों का जोड़ 18 points है, जैसे King (10) और 8 (8)। ₹1 प्रति
            point पर B ₹18 देता है।
          </li>
          <li>
            <strong className="text-white">C:</strong> C के बचे पत्तों का जोड़ 92 points है, पर एक deal में कोई भी score 80 से
            ऊपर नहीं जाता। इसलिए C के 80 माने जाते हैं और C ₹80 देता है।
          </li>
          <li>
            <strong className="text-white">A:</strong> A को बाकी खिलाड़ियों के points का जोड़ मिलता है, 18 + 80 = 98 points,
            जो ₹1 से गुणा होकर ₹98 बनते हैं।
          </li>
        </ul>
        <p>
          अगर C ने middle drop किया होता? तो C पूरे हाथ के points की जगह 40 points का drop cost देता। तब A को 18 + 40 = 58
          points मिलते, यानी ₹58। यह उदाहरण ऊपर बताए नियमों पर आधारित है, इसलिए अगर आपके app में drop या wrong show अलग तरह
          से गिना जाता है, तो table की rules screen देख लें।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Pool और Deals rummy से फ़र्क</h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[520px]">
            <thead className="bg-slate-900/80">
              <tr><th className={th}>Format</th><th className={th}>कितना लंबा</th><th className={th}>जीत कैसे होती है</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {formats.map(([f, l, w]) => (
                <tr key={f}><td className="p-3 font-semibold text-white">{f}</td><td className="p-3">{l}</td><td className="p-3">{w}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Points rummy एक deal के बाद खत्म होता है, इसलिए कोई running total नहीं चलता। Pool rummy में points deal दर deal
          जुड़ते हैं और 101 या 201 पर खिलाड़ी बाहर होता है। Deals rummy में सबको शुरू में बराबर chips मिलते हैं, और हर deal
          के बाद हारने वालों के points deal जीतने वाले को chips में दिए जाते हैं। लंबे format के लिए{" "}
          <Link href="/blog/pool-rummy-hindi" className="text-amber-400 underline">Pool rummy के नियम (हिंदी गाइड)</Link>{" "}
          पढ़ें, और chips वाले format के लिए{" "}
          <Link href="/blog/deals-rummy-hindi" className="text-amber-400 underline">Deals rummy की हिंदी गाइड</Link>।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Points rummy के लिए tips</h2>
        <ol className="space-y-2 list-decimal pl-6">
          <li><strong className="text-white">Point value पहले जाँचें।</strong> एक ही hand ₹1 और ₹5 प्रति point पर बहुत अलग रकम बनाता है।</li>
          <li><strong className="text-white">सबसे पहले pure sequence बनाएँ।</strong> इसके बिना valid declare नहीं होता।</li>
          <li><strong className="text-white">बेकार बड़े पत्ते जल्दी फेंकें।</strong> किसी और के declare करने पर बचा हर A, K, Q या J 10 points का गिना जाता है।</li>
          <li><strong className="text-white">Declare से पहले हर group जाँच लें।</strong> Wrong show पर 80 points लगते हैं।</li>
          <li>
            <strong className="text-white">पत्तों के points समझें।</strong> हमारी{" "}
            <Link href="/blog/rummy-points-calculation-hindi" className="text-amber-400 underline">rummy points calculation की हिंदी गाइड</Link>{" "}
            दिखाती है कि हर पत्ता कैसे गिना जाता है।
          </li>
        </ol>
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
