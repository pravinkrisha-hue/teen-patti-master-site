import React from "react";
import Image from "next/image";
import Link from "next/link";

const comparison = [
  { feature: "खेल का तरीका", tp: "3 पत्तों वाला तेज़ showdown खेल", rummy: "13 पत्तों से sequence और set बनाना" },
  { feature: "मुख्य हुनर", tp: "Bluff, table position और सामने वाले को पढ़ना", rummy: "Probability, फेंके गए पत्तों पर नज़र और पत्ते सजाना" },
  { feature: "एक round का औसत समय", tp: "45 से 90 सेकंड", rummy: "3 से 7 मिनट" },
  { feature: "उतार-चढ़ाव", tp: "मध्यम से ज़्यादा (pot तेज़ी से बढ़ता है)", rummy: "कम से मध्यम (points का तय पैमाना)" },
  { feature: "Pack / Drop करने पर", tp: "उस समय तक लगाया Blind या Chaal का दाँव", rummy: "तय drop points (जैसे शुरू में 20, बीच में 40)" },
  { feature: "Withdrawal का तरीका", tp: "UPI और IMPS से सीधे", rummy: "बैंक transfer और NEFT" },
  { feature: "Internet", tp: "हल्का data sync, धीमे network पर भी आराम से", rummy: "पूरे round में लगातार sync" },
  { feature: "लोकप्रिय variations", tp: "Muflis, AK47, Royal, Hukam, Pot Blind", rummy: "Points Rummy, Deals Rummy, Pool 101/201" },
];

const tpStrategy = [
  { title: "Blind का फ़ायदा उठाएँ", text: "Blind खेलने पर आपका खर्च कम रहता है, जबकि पत्ते देख चुके (Seen) खिलाड़ियों को दोगुना लगाना पड़ता है।" },
  { title: "Side Show सोच-समझकर", text: "अपने बगल वाले खिलाड़ी से Side Show माँगकर कम खर्च में एक प्रतियोगी को table से हटा सकते हैं।" },
  { title: "Bluff कभी-कभार", text: "Bluff थोड़ा ही करें। अगर आप सिर्फ़ बहुत बड़े हाथ पर raise करेंगे, तो आपका खेल आसानी से पढ़ा जाएगा।" },
  { title: "समय पर Pack", text: "कमज़ोर pair या बिखरे बड़े पत्ते हों और सामने से भारी raise आए, तो बिना झिझक Pack करें।" },
];

const rummyStrategy = [
  "सबसे पहले Pure Sequence बनाने पर ध्यान दें",
  "खुले में फेंके गए पत्तों पर नज़र रखें",
  "हाथ कमज़ोर हो तो जल्दी drop करके points बचाएँ",
  "Joker का इस्तेमाल सोच-समझकर करें",
];

const variants = [
  { name: "Muflis (Lowball)", text: "Ranking उल्टी हो जाती है। सबसे छोटा हाथ (जैसे 5-3-2) तीन Ace के Trail को भी हरा देता है।" },
  { name: "AK47", text: "हर Ace, King, 4 और 7 joker (wild) होता है, इसलिए pot जल्दी बड़ा होता है।" },
  { name: "Hukam", text: "Table पर खुला एक joker पत्ता तय करता है कि उस नंबर के सभी पत्ते हर खिलाड़ी के लिए wild होंगे।" },
  { name: "Royal", text: "सिर्फ़ बड़े पत्ते (10, J, Q, K, A) ही खेल में रहते हैं।" },
];

const faqs = [
  {
    q: "Teen Patti Master और Rummy में किसमें ज़्यादा strategy है?",
    a: "दोनों में हुनर चाहिए, पर अलग-अलग तरह का। Rummy में फेंके गए पत्तों पर नज़र और sequence का हिसाब काम आता है, जबकि Teen Patti Master में सामने वाले को पढ़ना, table position, Blind का इस्तेमाल और सही समय पर bluff काम आता है।",
  },
  {
    q: "क्या Teen Patti Master 2G या 3G network पर चलता है?",
    a: "हाँ। Teen Patti Master भारी graphics की जगह हल्का data sync करता है, इसलिए धीमे network पर भी आराम से चलता है।",
  },
  {
    q: "Teen Patti Master में withdrawal कैसे होता है?",
    a: "KYC पूरी होने के बाद जीती रकम आपकी UPI ID या IMPS से आपके बैंक account में भेजी जाती है।",
  },
  {
    q: "Muflis mode में सबसे अच्छा हाथ कौन सा है?",
    a: "Muflis में ranking पूरी तरह उल्टी होती है: अलग-अलग suit का 5-3-2 तीन Ace के Trail या Pure Sequence को भी हरा देता है।",
  },
  {
    q: "Rummy में drop करने पर कितने points लगते हैं?",
    a: "Drop के points तय होते हैं, जैसे शुरू में drop करने पर 20 और बीच में drop करने पर 40 points।",
  },
];

export default function TeenPattiMasterVsRummyHindi() {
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
          तुलना • हिंदी गाइड
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          Teen Patti vs Rummy: कौन सा गेम आपके लिए? नियम, strategy और फ़र्क आसान हिंदी में
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          दिवाली की रात वाले ताश के खेल अब पूरे साल मोबाइल पर चलते हैं। खिलाड़ियों के बीच सबसे ज़्यादा चर्चा दो खेलों की होती
          है: 3 पत्तों वाला Teen Patti, जिसे Teen Patti Master ने लोकप्रिय बनाया, और 13 पत्तों वाली Indian Rummy। इस गाइड में
          दोनों के नियम, strategy, round का समय, variations और withdrawal का तरीका एक साथ समझिए, ताकि आप अपने मिज़ाज का खेल
          चुन सकें।
        </p>
        <p className="text-sm">
          Read in English:{" "}
          <Link href="/blog/teen-patti-master-vs-rummy" hrefLang="en-IN" className="text-amber-400 underline">
            Teen Patti Master vs Rummy guide
          </Link>
        </p>
        <div className="flex justify-center">
          <Image
            src="/teen-paatti-master-rummy.webp"
            alt="Teen Patti Master vs Rummy: दोनों खेलों की तुलना"
            width={1200}
            height={900}
            sizes="(max-width: 560px) 100vw, 540px"
            className="w-full max-w-[540px] h-auto rounded-2xl border border-slate-800 shadow-xl"
            priority
          />
        </div>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">छोटा जवाब</h2>
        <p>
          अगर आपको तेज़ खेल, bluff और Muflis या AK47 जैसे twist पसंद हैं, तो{" "}
          <strong className="text-white">Teen Patti Master</strong> चुनें, जहाँ एक हाथ 45 से 90 सेकंड में पूरा हो जाता है। अगर
          आपको आराम से सोचकर पत्ते सजाना और हिसाब लगाना पसंद है, तो <strong className="text-white">Indian Rummy</strong> चुनें,
          जहाँ एक round 3 से 7 मिनट चलता है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Teen Patti vs Rummy: एक नज़र में तुलना</h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900 text-slate-400">
              <tr>
                <th className="p-3">बात</th>
                <th className="p-3">Teen Patti Master</th>
                <th className="p-3">13 पत्तों वाली Indian Rummy</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {comparison.map((c) => (
                <tr key={c.feature}>
                  <td className="p-3 text-white">{c.feature}</td>
                  <td className="p-3">{c.tp}</td>
                  <td className="p-3">{c.rummy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Teen Patti Master: 3 पत्तों का तेज़ मुकाबला</h2>
        <p>
          Teen Patti Master पुराने तीन पत्ती वाले खेल को सीधे आपकी mobile screen पर लाता है। इसका पूरा ध्यान रफ़्तार और असली
          खिलाड़ियों वाली card tables पर है। हर हाथ की शुरुआत में सभी खिलाड़ी boot की रकम pot में डालते हैं, फिर सबको तीन
          बंद पत्ते मिलते हैं। इसके बाद ये फ़ैसले लेने होते हैं:
        </p>
        <ul className="space-y-2 list-disc pl-6">
          <li>
            <strong className="text-white">Blind:</strong> पत्ते देखे बिना दाँव लगाना। इसकी कीमत Seen दाँव की आधी होती है,
            इसलिए पत्ते देख चुके खिलाड़ियों को टिके रहने के लिए दोगुना लगाना पड़ता है।
          </li>
          <li>
            <strong className="text-white">Seen (Chaal):</strong> पत्ते देखकर खेलना। हाथ की ताकत पता रहती है, पर हर बारी में
            Blind का दोगुना दाँव लगता है।
          </li>
          <li>
            <strong className="text-white">Side Show:</strong> पास बैठे दो Seen खिलाड़ी आपस में पत्ते मिला सकते हैं। कमज़ोर हाथ
            वाला तुरंत बाहर हो जाता है, और आख़िरी Show से पहले table छोटी हो जाती है।
          </li>
        </ul>
        <p>
          हाथों की पूरी ranking हमारी{" "}
          <Link href="/blog/teen-patti-sequence-list" className="text-amber-400 underline">Teen Patti sequence list</Link> में
          देखें।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Indian Rummy: 13 पत्तों का हिसाब वाला खेल</h2>
        <p>
          Rummy में दाँव तीन पत्तों पर नहीं लगता। यहाँ आपको तेरह पत्तों को सही sets और sequences में सजाना होता है:
        </p>
        <ul className="space-y-2 list-disc pl-6">
          <li>
            <strong className="text-white">कम से कम एक Pure Sequence:</strong> एक ही suit के तीन या ज़्यादा लगातार पत्ते, बिना
            joker के (जैसे 4♠ 5♠ 6♠)। यह ज़रूरी है, वरना सभी पत्ते penalty points में गिने जाते हैं।
          </li>
          <li>
            <strong className="text-white">दूसरा Sequence (Pure या Impure):</strong> तीन या ज़्यादा पत्तों का दूसरा sequence,
            जिसमें joker लगा सकते हैं।
          </li>
          <li>
            <strong className="text-white">बाकी Sets और Sequences:</strong> बचे पत्तों से एक ही नंबर के अलग-अलग suit वाले
            तीन या चार पत्तों के set बनाएँ।
          </li>
        </ul>
        <p>
          पत्तों की तस्वीरों, points और tips के साथ पूरे नियम हमारी{" "}
          <Link href="/blog/rummy-kaise-khele" className="text-amber-400 underline">Rummy kaise khele हिंदी गाइड</Link> में हैं।
          Pure Sequence को गहराई से समझने के लिए{" "}
          <Link href="/blog/pure-sequence-rummy-hindi" className="text-amber-400 underline">Pure Sequence Rummy गाइड</Link>{" "}
          पढ़ें।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">जीत की शर्तें: Hand Ranking बनाम Rummy declare</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800">
            <h3 className="font-semibold text-white mb-2">Teen Patti Master ranking (ऊपर से नीचे)</h3>
            <ol className="space-y-1 list-decimal pl-6 text-sm">
              <li>Trail (Trio)</li>
              <li>Pure Sequence</li>
              <li>Sequence (Straight)</li>
              <li>Colour (Flush)</li>
              <li>Pair</li>
              <li>High Card</li>
            </ol>
          </div>
          <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800">
            <h3 className="font-semibold text-white mb-2">13 पत्तों वाली Rummy में declare</h3>
            <ol className="space-y-1 list-decimal pl-6 text-sm">
              <li>ज़रूरी: Pure Sequence (बिना joker)</li>
              <li>ज़रूरी: दूसरा Sequence (Pure या joker के साथ)</li>
              <li>बचे पत्तों को sets या sequences में सजाएँ</li>
              <li>14वाँ पत्ता Finish slot में डालकर declare करें, 0 points</li>
            </ol>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Strategy: दिमागी खेल बनाम पत्तों का हिसाब</h2>
        <p>
          Teen Patti Master में खेल bluff और psychology पर टिका है, जबकि Rummy में गणित और पत्तों के मेल पर।
        </p>
        <h3 className="text-xl font-semibold text-white">Teen Patti Master में काम की बातें</h3>
        <div className="space-y-3">
          {tpStrategy.map((s) => (
            <div key={s.title} className="bg-slate-900/60 p-5 rounded-xl border border-slate-800">
              <h4 className="font-semibold text-white mb-1">{s.title}</h4>
              <p className="text-sm text-slate-400">{s.text}</p>
            </div>
          ))}
        </div>
        <h3 className="text-xl font-semibold text-white">Rummy में काम की बातें</h3>
        <ul className="space-y-2 list-disc pl-6">
          {rummyStrategy.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Teen Patti के लोकप्रिय variations</h2>
        <p>
          Classic के अलावा Teen Patti Master और Teen Patti Gold में ये variations भी खूब खेले जाते हैं:
        </p>
        <ul className="space-y-2 list-disc pl-6">
          {variants.map((v) => (
            <li key={v.name}>
              <strong className="text-white">{v.name}:</strong> {v.text}
            </li>
          ))}
        </ul>
        <p>
          हर variation के नियम विस्तार से हमारी{" "}
          <Link href="/blog/teen-patti-variations-hindi" className="text-amber-400 underline">Teen Patti variations हिंदी गाइड</Link>{" "}
          में पढ़ें।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">खूबियाँ और ध्यान रखने वाली बातें</h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900 text-slate-400">
              <tr>
                <th className="p-3">खेल</th>
                <th className="p-3">खूबियाँ</th>
                <th className="p-3">ध्यान रखें</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              <tr>
                <td className="p-3 text-white">Teen Patti Master</td>
                <td className="p-3">
                  45 से 90 सेकंड में एक हाथ; Muflis, AK47, Royal जैसे variations; धीमे network पर भी कम data; position
                  और bluff का हुनर काम आता है।
                </td>
                <td className="p-3">खेल तेज़ है, इसलिए हर session की सीमा पहले से तय रखें।</td>
              </tr>
              <tr>
                <td className="p-3 text-white">13 पत्तों वाली Rummy</td>
                <td className="p-3">
                  पत्तों पर नज़र और sequence सजाने का हुनर काम आता है; सही समय पर drop से points बचते हैं; puzzle जैसा
                  सोचने वाला खेल।
                </td>
                <td className="p-3">हर round कई मिनट चलता है, इसलिए ध्यान और स्थिर internet रखें।</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">आख़िरी फ़ैसला: Teen Patti या Rummy?</h2>
        <p>
          तेज़ showdown, bluff और नए twist पसंद हों तो <strong className="text-white">Teen Patti Master</strong> आपके लिए है।
          धीरे-धीरे सोचकर पत्ते सजाना और फेंके गए पत्तों से अंदाज़ा लगाना पसंद हो तो{" "}
          <strong className="text-white">Indian Rummy</strong> चुनें। Teen Patti Master की पूरी जानकारी एक जगह चाहिए तो हमारा{" "}
          <Link href="/hi" className="text-amber-400 underline">Teen Patti Master हिंदी गाइड</Link> पेज देखें।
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

      <p className="text-xs text-slate-500">
        18+ के लिए। अपना बजट तय करके खेलें। हमारा{" "}
        <Link href="/responsible-gaming" className="text-amber-400 underline">Responsible Gaming</Link> पेज पढ़ें।
      </p>
    </article>
  );
}
