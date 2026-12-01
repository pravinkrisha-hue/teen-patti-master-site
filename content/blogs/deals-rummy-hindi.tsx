import React from "react";
import Link from "next/link";

const faqs = [
  {
    q: "Deals rummy क्या है?",
    a: "Deals rummy, 13 card rummy का वह format है जो तय संख्या के deals में खेला जाता है, आम तौर पर 2 या 3। शुरू में हर खिलाड़ी के बराबर chips होते हैं। हर deal के बाद हारने वाले अपने points की chips deal जीतने वाले को देते हैं, और आखिरी deal के बाद जिसके पास सबसे ज़्यादा chips हों, वही जीतता है।",
  },
  {
    q: "Deals कितने खेले जाते हैं?",
    a: "Deals की संख्या game शुरू होने से पहले तय होती है। 2 या 3 deals आम हैं, पर सही संख्या table पर निर्भर करती है, इसलिए join करने से पहले rules screen देख लें।",
  },
  {
    q: "Chips कैसे दिए जाते हैं?",
    a: "हारने वाला हर खिलाड़ी अपने points की chips deal जीतने वाले को देता है, और जीतने वाले को कुछ नहीं देना होता। Points की कीमत table तय करता है। इस गाइड में हर हिसाब आसान रखने के लिए 1 point = 1 chip लिया गया है।",
  },
  {
    q: "क्या पहली deal जीतने वाला game भी जीतता है?",
    a: "ज़रूरी नहीं। जीत का फ़ैसला आखिरी deal के बाद के chips से होता है। जो खिलाड़ी शुरुआती deal जीतता है, वह बाद की deals में ज़्यादा chips देकर पीछे भी रह सकता है।",
  },
  {
    q: "Deals rummy और pool rummy में क्या फ़र्क है?",
    a: "Pool rummy में points तब तक जुड़ते हैं जब तक कोई खिलाड़ी 101 या 201 जैसी limit तक न पहुँचे, और आखिर में बचा खिलाड़ी जीतता है। Deals rummy में तय संख्या के deals होते हैं, हर deal के बाद chips चलते हैं, और आखिर में सबसे ज़्यादा chips वाला जीतता है।",
  },
];

const formats: [string, string, string, string][] = [
  ["Points Rummy", "एक तेज़ deal", "Points, जिनकी कीमत table तय करता है", "जीतने वाला बाकी खिलाड़ियों से points लेता है"],
  ["Pool Rummy", "कई deals, limit (अक्सर 101 या 201) तक", "चलता points का total", "आखिर में बचा खिलाड़ी pool जीतता है"],
  ["Deals Rummy", "तय संख्या के deals (अक्सर 2 या 3)", "हर deal के बाद chips", "आखिरी deal के बाद सबसे ज़्यादा chips"],
];

const chips: [string, string, string, string, string][] = [
  ["शुरुआत", "160", "160", "160", "480"],
  ["Deal 1 के points (A declare करता है)", "0", "25", "80", "-"],
  ["Deal 1 के बाद chips", "265 (+105)", "135 (-25)", "80 (-80)", "480"],
  ["Deal 2 के points (B declare करता है)", "55", "0", "45", "-"],
  ["Deal 2 के बाद chips", "210 (-55)", "235 (+100)", "35 (-45)", "480"],
];

const th = "p-3 text-left text-xs text-amber-300 font-semibold";

export default function DealsRummyHindi() {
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
          Deals Rummy Kaise Khele? Chips, Deals और जीत के नियम आसान हिंदी में
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          Deals rummy, 13 card rummy का वह format है जो तय संख्या के deals में खेला जाता है, आम तौर पर दो या तीन। शुरू में
          सबके बराबर chips होते हैं। हर deal के बाद हारने वाले अपने points की chips जीतने वाले को देते हैं, और आखिरी deal
          के बाद जिसके पास सबसे ज़्यादा chips हों, वही जीतता है। इस गाइड में नियम, chips के चलने का तरीका और तीन
          खिलाड़ियों का पूरा उदाहरण दिया गया है।
        </p>
        <p className="text-sm">
          Read in English:{" "}
          <Link href="/blog/deals-rummy" hrefLang="en-IN" className="text-amber-400 underline">
            Deals rummy rules: chips, deals and the winner
          </Link>
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">छोटा जवाब</h2>
        <p>
          Deals rummy में <strong className="text-white">तय संख्या के deals</strong> खेले जाते हैं और हर खिलाड़ी के शुरू में
          बराबर chips होते हैं। हर deal के बाद हारने वालों के points, chips में deal जीतने वाले को दिए जाते हैं।{" "}
          <strong className="text-white">आखिरी deal के बाद सबसे ज़्यादा chips वाला खिलाड़ी game जीतता है।</strong>
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Deals rummy क्या है?</h2>
        <p>
          Deals rummy में भी वही 13 पत्तों वाले नियम चलते हैं जो भारत के हर rummy format में होते हैं। पत्ते उठाकर और
          फेंककर sequence और set बनाए जाते हैं, और declare के लिए कम से कम दो sequence चाहिए, जिनमें एक pure हो। अगर ये
          basics नए हैं, तो पहले{" "}
          <Link href="/blog/rummy-kaise-khele" className="text-amber-400 underline">13 card rummy के नियम (हिंदी)</Link>{" "}
          पढ़ लें।
        </p>
        <p>
          फ़र्क स्कोरिंग में है। Points rummy एक deal पर तय हो जाता है। Pool rummy में points कई deals तक जुड़ते हैं। Deals
          rummy में deals की संख्या पहले से तय रहती है और हर deal के बाद chips चलते हैं, इसलिए आखिर में chips की गिनती
          ही फ़ैसला करती है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Deals rummy का game कैसे चलता है</h2>
        <ol className="space-y-2 list-decimal pl-6">
          <li><strong className="text-white">Deals की संख्या तय होती है।</strong> Table पहले से बताता है कि game कितने deals का है, आम तौर पर 2 या 3। यह rules screen पर देख लें।</li>
          <li><strong className="text-white">सबके बराबर chips होते हैं।</strong> हर खिलाड़ी के शुरू में एक जैसे chips होते हैं।</li>
          <li><strong className="text-white">एक 13 card deal खेली जाती है।</strong> कोई खिलाड़ी valid hand declare करे, तो deal खत्म होती है।</li>
          <li><strong className="text-white">हारने वालों के points गिने जाते हैं।</strong> Deal जीतने वाले के 0 points होते हैं। बाकी खिलाड़ी अपने बिना group वाले पत्ते गिनते हैं, और एक deal में ज़्यादा से ज़्यादा 80 points लगते हैं।</li>
          <li><strong className="text-white">Points chips में दिए जाते हैं।</strong> हारने वाले अपने points की chips deal जीतने वाले को देते हैं।</li>
          <li><strong className="text-white">आखिरी deal के बाद chips गिने जाते हैं।</strong> जिसके पास सबसे ज़्यादा chips हों, वही जीतता है।</li>
        </ol>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">हर deal के बाद chips कैसे चलते हैं</h2>
        <p>
          Deal जीतने वाले के 0 points होते हैं, इसलिए वह कुछ नहीं देता, सिर्फ़ chips लेता है। हारने वाला हर खिलाड़ी अपने
          points के हिसाब से chips देता है। किसी एक deal में ज़्यादा से ज़्यादा 80 points लग सकते हैं, यही उस deal की
          सीमा है।
        </p>
        <p>
          Chips की कीमत table तय करता है। इस गाइड में 1 point = 1 chip रखा गया है, ताकि हर कदम आसानी से मिलाया जा सके।
          Points गिनने का पूरा तरीका जानने के लिए{" "}
          <Link href="/blog/rummy-points-calculation-hindi" className="text-amber-400 underline">Rummy points का हिसाब (हिंदी गाइड)</Link>{" "}
          पढ़ें।
        </p>
        <p>
          हर deal के बाद सारे chips जोड़कर देखें। इस नियम में chips सिर्फ़ खिलाड़ियों के बीच चलते हैं, इसलिए table पर कुल
          chips पूरे game में वही रहने चाहिए। अगर जोड़ नहीं मिलता, तो points दोबारा गिन लें।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">उदाहरण: 2 deals, 3 खिलाड़ी, हर किसी के 160 chips</h2>
        <p>
          खिलाड़ी A, B और C, तीनों 160 chips से शुरू करते हैं, यानी शुरू में table पर कुल 480 chips हैं। Deal 1 A जीतता है
          और Deal 2 B। नीचे की table में हर deal के points और हर deal के बाद chips दिए गए हैं। आखिरी कॉलम में कुल जोड़ 480
          ही रहना चाहिए।
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[600px]">
            <thead className="bg-slate-900/80">
              <tr>
                <th className={th}>चरण</th>
                <th className={th}>खिलाड़ी A</th>
                <th className={th}>खिलाड़ी B</th>
                <th className={th}>खिलाड़ी C</th>
                <th className={th}>Chips का total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {chips.map(([s, a, b, c, t]) => (
                <tr key={s}>
                  <td className="p-3 font-semibold text-white">{s}</td>
                  <td className="p-3">{a}</td>
                  <td className="p-3">{b}</td>
                  <td className="p-3">{c}</td>
                  <td className="p-3">{t}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="space-y-2 list-disc pl-6">
          <li><strong className="text-white">शुरुआत:</strong> 160 + 160 + 160 = 480 chips।</li>
          <li>
            <strong className="text-white">Deal 1:</strong> A declare करता है। B के 25 points हैं, जो B A को chips में देता है।
            C के 80 points हैं, जो C A को देता है। A के पास 160 + 25 + 80 = 265 हैं। B के पास 160 - 25 = 135 हैं। C के पास
            160 - 80 = 80 हैं। जाँच: 265 + 135 + 80 = 480।
          </li>
          <li>
            <strong className="text-white">Deal 2:</strong> B declare करता है। A के 55 points हैं, जो A B को देता है। C के 45
            points हैं, जो C B को देता है। A के पास 265 - 55 = 210 हैं। B के पास 135 + 55 + 45 = 235 हैं। C के पास 80 - 45 =
            35 हैं। जाँच: 210 + 235 + 35 = 480।
          </li>
          <li><strong className="text-white">नतीजा:</strong> दो deals के बाद game खत्म है। B के पास सबसे ज़्यादा 235 chips हैं, इसलिए B जीतता है।</li>
        </ul>
        <p>
          ध्यान दें कि Deal 1 जीतने वाला A game नहीं जीता। पहली deal के बाद A के पास सबसे ज़्यादा chips थे, पर Deal 2 में
          उसने 55 chips दिए। Deal जीतने से chips मिलते हैं, लेकिन आखिरी गिनती ही तय करती है कि game किसका है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Deals, Points और Pool rummy में फ़र्क</h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[640px]">
            <thead className="bg-slate-900/80">
              <tr>
                <th className={th}>Format</th>
                <th className={th}>कितने deals</th>
                <th className={th}>स्कोर</th>
                <th className={th}>जीत कैसे होती है</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {formats.map(([f, l, s, w]) => (
                <tr key={f}>
                  <td className="p-3 font-semibold text-white">{f}</td>
                  <td className="p-3">{l}</td>
                  <td className="p-3">{s}</td>
                  <td className="p-3">{w}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Points rummy एक तेज़ deal है, इसलिए स्कोर एक ही राउंड में तय हो जाता है। इसके नियम{" "}
          <Link href="/blog/points-rummy-hindi" className="text-amber-400 underline">Points rummy (हिंदी गाइड)</Link>{" "}
          में हैं। Pool rummy में points कई deals में जुड़ते हैं और limit छूने वाला बाहर होता है, इसके लिए{" "}
          <Link href="/blog/pool-rummy-hindi" className="text-amber-400 underline">Pool rummy के नियम (हिंदी गाइड)</Link>{" "}
          पढ़ें। Deals rummy में deals की गिनती तय रहती है और हर deal के बाद chips चलते हैं।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Deals rummy के लिए tips</h2>
        <ol className="space-y-2 list-decimal pl-6">
          <li><strong className="text-white">Chips का हिसाब हर deal के बाद रखें।</strong> सिर्फ़ अपना नहीं, सबका stack देखते रहें।</li>
          <li><strong className="text-white">सबसे पहले pure sequence बनाएँ।</strong> इसके बिना valid declare नहीं होता।</li>
          <li><strong className="text-white">बेकार बड़े पत्ते जल्दी फेंकें।</strong> किसी और के declare करने पर A, K, Q और J 10-10 points के गिने जाते हैं।</li>
          <li><strong className="text-white">Declare से पहले जाँच लें।</strong> Wrong show पर पूरे 80 points लगते हैं।</li>
          <li><strong className="text-white">आखिरी deal पर नज़र रखें।</strong> आखिर में बचे chips गिने जाते हैं, इसलिए सिर्फ़ एक अच्छी deal के भरोसे न रहें।</li>
        </ol>
        <p>
          और strategy के लिए पढ़ें{" "}
          <Link href="/blog/how-to-win-rummy-hindi" className="text-amber-400 underline">rummy कैसे जीतें (हिंदी गाइड)</Link>।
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
