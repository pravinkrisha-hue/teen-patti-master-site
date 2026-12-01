import React from "react";
import Link from "next/link";

const faqs = [
  {
    q: "Pool rummy क्या है?",
    a: "Pool rummy, 13 card rummy का वह format है जो कई deals तक चलता है। हर deal के points आपके total में जुड़ते जाते हैं, और जैसे ही आपका total pool limit (आम तौर पर 101 या 201) तक पहुँचता है, आप game से बाहर हो जाते हैं। आखिर में बचा हुआ खिलाड़ी pool जीतता है।",
  },
  {
    q: "101 pool rummy के नियम क्या हैं?",
    a: "101 pool में 101 या उससे ज़्यादा points होते ही आप बाहर हो जाते हैं। First drop पर 20 points, middle drop पर 40 points लगते हैं, और एक deal में ज़्यादा से ज़्यादा 80 points लगते हैं। Deal जीतने वाले के 0 points होते हैं।",
  },
  {
    q: "101 और 201 pool rummy में क्या फ़र्क है?",
    a: "Pool limit और drop के points बदलते हैं। 201 pool में खिलाड़ी 201 points पर बाहर होता है, first drop 25 और middle drop 50 points का होता है। दोनों में एक deal का maximum 80 points ही रहता है, इसलिए 201 pool का game आम तौर पर ज़्यादा deals तक चलता है।",
  },
  {
    q: "Pool rummy में points कैसे गिने जाते हैं?",
    a: "Deal जीतने वाले के 0 points होते हैं। बाकी हर खिलाड़ी अपने बिना group वाले पत्ते गिनता है: A, K, Q और J 10-10 points के, नंबर वाले पत्ते अपने नंबर जितने और joker 0 का, ज़्यादा से ज़्यादा 80 points तक। Wrong show पर पूरे 80 points लगते हैं।",
  },
  {
    q: "क्या बाहर होने के बाद pool rummy game में दोबारा join कर सकते हैं?",
    a: "कुछ apps rejoin का option या कम खिलाड़ी बचने पर prize split की सुविधा देते हैं। ये extras हर app में अलग होते हैं, इसलिए join करने से पहले table की rules screen खोलकर देख लें कि उस table पर क्या-क्या मिलता है।",
  },
];

const pools: [string, string, string, string, string][] = [
  ["101 pool", "101 points", "20 points", "40 points", "80 points"],
  ["201 pool", "201 points", "25 points", "50 points", "80 points"],
];

const scoring: [string, string][] = [
  ["Deal जीतने वाला", "0 points"],
  ["Ace, King, Queen, Jack (बिना group के)", "10-10 points"],
  ["नंबर वाले पत्ते 2 से 10 (बिना group के)", "जितना नंबर, उतने points"],
  ["Joker (wild और printed)", "0 points"],
  ["Wrong show", "80 points"],
  ["एक deal में ज़्यादा से ज़्यादा", "80 points"],
];

const example: [string, string, string, string, string][] = [
  ["Deal 1", "A declare करता है", "0 (total 0)", "20, first drop (total 20)", "45 (total 45)"],
  ["Deal 2", "B declare करता है", "40, middle drop (total 40)", "0 (total 20)", "30 (total 75)"],
  ["Deal 3", "A declare करता है", "0 (total 40)", "80, wrong show (total 100)", "30 (total 105), बाहर"],
  ["Deal 4", "B declare करता है", "65 (total 105), बाहर", "0 (total 100), जीत", "पहले ही बाहर"],
];

const formats: [string, string, string][] = [
  ["Points Rummy", "एक तेज़ deal", "जीतने वाला बाकी खिलाड़ियों से points लेता है"],
  ["Pool Rummy", "कई deals, जब तक खिलाड़ी limit (अक्सर 101 या 201) तक न पहुँचें", "आखिर में बचा खिलाड़ी pool जीतता है"],
  ["Deals Rummy", "तय संख्या में deals", "आखिर में सबसे ज़्यादा chips वाला जीतता है"],
];

const th = "p-3 text-left text-xs text-amber-300 font-semibold";

export default function PoolRummyHindi() {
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
          Pool Rummy Kaise Khele? 101 और 201 Pool के नियम आसान हिंदी में
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          Pool rummy, 13 card rummy का लंबा खेल है। एक deal में खत्म होने के बजाय यहाँ deal पर deal चलती है, आपके points
          जुड़ते जाते हैं, और जो खिलाड़ी आखिर तक limit से नीचे रहता है वही जीतता है। इस गाइड में 101 pool और 201 pool rummy के
          नियम, drop के points, scoring और एक पूरा उदाहरण दिया गया है।
        </p>
        <p className="text-sm">
          Read in English:{" "}
          <Link href="/blog/pool-rummy" hrefLang="en-IN" className="text-amber-400 underline">
            Pool rummy rules: 101 pool and 201 pool
          </Link>
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">छोटा जवाब</h2>
        <p>
          Pool rummy में हर deal के points आपके चलते total में जुड़ते हैं, और{" "}
          <strong className="text-white">101 points (101 pool) या 201 points (201 pool) तक पहुँचते ही आप बाहर हो जाते हैं</strong>।
          Deal जीतने वाले के 0 points होते हैं, बाकी खिलाड़ियों के बिना group वाले पत्तों के points (ज़्यादा से ज़्यादा 80) लगते
          हैं। आखिर में बचा खिलाड़ी pool जीतता है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Pool rummy क्या है?</h2>
        <p>
          Pool rummy में वही 13 पत्तों वाले नियम चलते हैं जो भारत के हर rummy format में होते हैं। आप पत्ता उठाकर और फेंककर
          sequence और set बनाते हैं, और declare करने के लिए कम से कम दो sequence चाहिए, जिनमें एक pure हो। Joker भी उसी तरह
          काम करता है। अगर ये basics नए हैं, तो पहले हमारी{" "}
          <Link href="/blog/rummy-kaise-khele" className="text-amber-400 underline">13 card rummy के नियम (हिंदी)</Link> और{" "}
          <Link href="/blog/pure-sequence-rummy-hindi" className="text-amber-400 underline">pure sequence की हिंदी गाइड</Link>{" "}
          पढ़ लें।
        </p>
        <p>
          फ़र्क सिर्फ़ इसमें है कि विजेता कैसे तय होता है। Pool rummy में कम points अच्छे होते हैं। हर हारी हुई deal आपके total
          में points जोड़ती है, और game तब तक चलता है जब तक pool limit से नीचे सिर्फ़ एक खिलाड़ी न बचे।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Pool rummy का game कैसे चलता है</h2>
        <ol className="space-y-2 list-decimal pl-6">
          <li><strong className="text-white">सब 0 points से शुरू करते हैं</strong> और एक normal 13 card rummy deal खेलते हैं।</li>
          <li><strong className="text-white">एक खिलाड़ी सही हाथ declare करता है</strong> और उस deal में उसके 0 points होते हैं।</li>
          <li><strong className="text-white">बाकी खिलाड़ी अपने बिना group वाले पत्ते गिनते हैं</strong> और वो points अपने total में जोड़ते हैं।</li>
          <li><strong className="text-white">जो pool limit तक पहुँच जाए, वो बाहर हो जाता है।</strong> बाकी खिलाड़ी अगली deal खेलते हैं।</li>
          <li><strong className="text-white">आखिर में बचा खिलाड़ी pool जीतता है।</strong></li>
        </ol>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">101 pool और 201 pool rummy में फ़र्क</h2>
        <p>दोनों में scoring एक जैसी है। फ़र्क सिर्फ़ pool limit और drop के points में है:</p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[520px]">
            <thead className="bg-slate-900/80">
              <tr>
                <th className={th}>Format</th>
                <th className={th}>बाहर होने की limit</th>
                <th className={th}>First drop</th>
                <th className={th}>Middle drop</th>
                <th className={th}>एक deal में maximum</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {pools.map(([f, l, d1, d2, m]) => (
                <tr key={f}>
                  <td className="p-3 font-semibold text-white">{f}</td>
                  <td className="p-3">{l}</td>
                  <td className="p-3">{d1}</td>
                  <td className="p-3">{d2}</td>
                  <td className="p-3">{m}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          क्योंकि दोनों में एक deal का maximum 80 ही है, 201 pool का game आम तौर पर ज़्यादा deals तक चलता है और खराब हाथ के
          बाद संभलने का ज़्यादा मौका देता है। 101 pool जल्दी खत्म होता है और छोटे session के लिए बढ़िया है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Pool rummy में scoring और drop</h2>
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
          <strong className="text-white">First drop</strong> का मतलब है पहला पत्ता उठाने से पहले deal छोड़ देना।{" "}
          <strong className="text-white">Middle drop</strong> का मतलब है पत्ता उठाने के बाद deal छोड़ना। दोनों में उस deal के
          तय drop points लगते हैं और आप अगली deal शुरू होने तक बाहर बैठते हैं।
        </p>
        <h3 className="text-xl font-semibold text-white">Drop करना कब सही है</h3>
        <ul className="space-y-2 list-disc pl-6">
          <li><strong className="text-white">कमज़ोर शुरुआती हाथ:</strong> बहुत सारे बड़े पत्ते, pure sequence की कोई उम्मीद नहीं और जुड़े हुए पत्ते कम। 20 (201 pool में 25) का first drop, 80 points से काफ़ी कम है।</li>
          <li><strong className="text-white">जल्दी, देर से नहीं:</strong> first drop, middle drop का आधा है, इसलिए पत्ते देखते ही जल्दी फ़ैसला करें।</li>
          <li><strong className="text-white">अपने total को ध्यान में रखकर:</strong> 101 pool में 85 पर होने पर 20 का first drop आपको 105 पर ले जाएगा, इसलिए game में बने रहने के लिए हाथ खेलना ही एकमात्र रास्ता हो सकता है।</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">उदाहरण: 3 खिलाड़ियों वाला 101 pool game</h2>
        <p>
          खिलाड़ी A, B और C, 0 से शुरू करते हैं। हर खाने में उस deal के points हैं, और bracket में चलता total।
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[640px]">
            <thead className="bg-slate-900/80">
              <tr>
                <th className={th}>Deal</th>
                <th className={th}>नतीजा</th>
                <th className={th}>खिलाड़ी A</th>
                <th className={th}>खिलाड़ी B</th>
                <th className={th}>खिलाड़ी C</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {example.map(([d, r, a, b, c]) => (
                <tr key={d}>
                  <td className="p-3 font-semibold text-white">{d}</td>
                  <td className="p-3">{r}</td>
                  <td className="p-3">{a}</td>
                  <td className="p-3">{b}</td>
                  <td className="p-3">{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="space-y-2 list-disc pl-6">
          <li><strong className="text-white">Deal 3:</strong> C, 105 (75 + 30) पर पहुँचकर बाहर हो जाता है। B, wrong show के बाद 100 पर है, limit से सिर्फ़ एक point नीचे, इसलिए game में बना रहता है।</li>
          <li><strong className="text-white">Deal 4:</strong> B पहले declare करता है। A के 65 points लगते हैं और वो 105 (40 + 65) पर पहुँचकर बाहर हो जाता है।</li>
          <li><strong className="text-white">नतीजा:</strong> B आखिरी बचा खिलाड़ी है और pool जीतता है, जबकि आखिरी deal से पहले B के 100 points थे।</li>
        </ul>
        <p>
          सीख यह है: pool rummy में हर point मायने रखता है, लेकिन असली बात limit से नीचे बने रहना है। एक अच्छी deal पूरा game
          पलट सकती है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Pool, Points और Deals rummy में फ़र्क</h2>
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
          कुछ apps pool में extras भी देते हैं, जैसे बाहर होने के बाद rejoin करना या कम खिलाड़ी बचने पर prize बाँट लेना। ये हर
          app में अलग होते हैं, इसलिए बैठने से पहले table की rules screen देख लें। Rummy और 3 पत्तों वाले games की तुलना जाननी
          है? पढ़ें{" "}
          <Link href="/blog/teen-patti-master-vs-rummy" className="text-amber-400 underline">Teen Patti vs Rummy</Link>।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Pool rummy के लिए tips</h2>
        <ol className="space-y-2 list-decimal pl-6">
          <li><strong className="text-white">सिर्फ़ अपना नहीं, सबका total देखते रहें।</strong> Limit के करीब वाला खिलाड़ी अक्सर ज़्यादा संभलकर खेलता है।</li>
          <li><strong className="text-white">सबसे पहले pure sequence बनाएँ।</strong> इसके बिना valid declare नहीं होता।</li>
          <li><strong className="text-white">बेकार बड़े पत्ते जल्दी फेंकें।</strong> किसी और के declare करने पर A, K, Q और J 10-10 points के गिने जाते हैं।</li>
          <li><strong className="text-white">Declare से पहले जाँच लें।</strong> Wrong show पर पूरे 80 points लगते हैं।</li>
          <li><strong className="text-white">पहले free tables पर practice करें,</strong> ताकि समझ आए कि कब drop करना है और कब खेलते रहना है।</li>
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

      <p className="text-xs text-slate-500">
        18+ के लिए। अपना बजट तय करके खेलें। हमारा{" "}
        <Link href="/responsible-gaming" className="text-amber-400 underline">Responsible Gaming</Link> पेज पढ़ें।
      </p>
    </article>
  );
}
