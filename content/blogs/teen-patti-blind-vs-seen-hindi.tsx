import React from "react";
import Link from "next/link";
import BlindSeenCalculator from "@/app/components/tools/BlindSeenCalculator";
import Sources from "@/content/Sources";

const faqs = [
  {
    q: "Teen Patti में blind और seen में क्या फ़र्क है?",
    a: "Blind का मतलब है तीनों पत्ते देखे बिना bet लगाना। Seen, जिसे chaal भी कहते हैं, का मतलब है पत्ते देखने के बाद bet लगाना। Blind bet, seen खिलाड़ी की bet का आधा खर्च होता है।",
  },
  {
    q: "क्या blind bet, seen bet से सस्ती होती है?",
    a: "हाँ। Blind bet, seen खिलाड़ी की bet का आधा होता है, और seen bet, blind bet का कम से कम दोगुना होता है। शुरुआती deal में हाथ में बने रहने का यह कम खर्च वाला तरीका है।",
  },
  {
    q: "Blind से seen पर कब जाएँ?",
    a: "एक आम तरीका यह है कि कम boot वाली table पर पहले एक या दो round blind खेलें, और pot बड़ा होने से पहले पत्ते देख लें। Seen होने के बाद वही हाथ खेलें जो show जीत सकता हो।",
  },
  {
    q: "क्या पहले round में ही पत्ते देख सकते हैं?",
    a: "हाँ, आप किसी भी समय पत्ते देख सकते हैं। पत्ते देखते ही आपकी bet seen मानी जाती है, इसलिए उस round से आप seen की रकम देते हैं।",
  },
  {
    q: "Teen Patti में chaal का क्या मतलब है?",
    a: "Chaal, seen bet का नाम है, जो आप पत्ते देखने के बाद लगाते हैं। उसी table पर seen की रकम blind की रकम से कम से कम दोगुनी होती है।",
  },
  {
    q: "Teen Patti में blind का नियम क्या है?",
    a: "Blind खिलाड़ी पत्ते देखे बिना मौजूदा stake का 1 से 2 गुना लगाता है। Seen खिलाड़ी 2 से 4 गुना लगाता है। अपनी बारी आने पर आप पत्ते देख सकते हैं, और उसके बाद आप seen माने जाते हैं।",
  },
  {
    q: "क्या seen खिलाड़ी, blind खिलाड़ी से show माँग सकता है?",
    a: "Classic नियम में नहीं। दो खिलाड़ी बचे हों और एक blind हो, तो seen खिलाड़ी सिर्फ bet लगा सकता है या pack कर सकता है। Blind खिलाड़ी मौजूदा stake देकर show माँग सकता है।",
  },
  {
    q: "Teen Patti में कितनी बार blind खेल सकते हैं?",
    a: "Classic नियम में कोई सीमा नहीं है। कुछ tables पर blind की गिनती तय होती है, जैसे तीन बार, और फिर पत्ते देखने होते हैं। Rules screen देखें या पहले तय कर लें।",
  },
  {
    q: "मेरे blind पत्ते अच्छे होने का chance कितना है?",
    a: "तीन बिना देखे पत्ते 25.61% बार Pair या बेहतर होते हैं (लगभग 4 में 1), 8.67% बार Colour या बेहतर और 3.71% बार Sequence या बेहतर (लगभग 27 में 1)। बाकी 74.39% High Card हाथ होते हैं।",
  },
];

const compare: [string, string, string][] = [
  ["कब खेलते हैं", "पत्ते देखने से पहले", "पत्ते देखने के बाद"],
  ["bet का खर्च", "Seen खिलाड़ी की bet का आधा", "Blind bet का कम से कम दोगुना"],
  ["सामने वाले क्या जानते हैं", "आपका हाथ पढ़ नहीं सकते", "उन्हें पता है कि आप पत्ते देख सकते हैं"],
  ["मुख्य फ़ायदा", "शुरुआती rounds में कम खर्च", "pot बढ़ने से पहले कमज़ोर हाथ छोड़ सकते हैं"],
  ["कब बेहतर", "कम boot वाली table पर पहले एक-दो round", "जब हाथ show जीत सकता हो"],
];

const example: [string, string, string, string][] = [
  ["Boot", "₹10 (हर खिलाड़ी deal से पहले देता है)", "Table की stakes तय करता है", "Chaal bet में नहीं गिना जाता"],
  ["Round 1", "Priya blind खेलती है और ₹10 लगाती है", "Seen bet का आधा", "पत्ते अभी छिपे हैं"],
  ["Round 2", "Priya पत्ते देखकर ₹20 लगाती है", "Seen bet, blind का कम से कम दोगुना", "अब वह अपने हाथ को परख सकती है"],
  ["फ़ैसला", "अगर वह round 1 में ही देख लेती, तो वह bet ₹20 होती", "Blind खेलने से उस round में ₹10 बचे", "जल्दी देखने पर खर्च ज़्यादा होता है"],
];

const limits: [string, string, string][] = [
  ["सबसे छोटी bet", "मौजूदा stake का 1 गुना", "मौजूदा stake का 2 गुना"],
  ["सबसे बड़ी bet", "मौजूदा stake का 2 गुना", "मौजूदा stake का 4 गुना"],
  ["अगले खिलाड़ी के लिए stake", "आपकी पूरी bet", "आपकी bet का आधा"],
  ["Show माँगना", "हाँ, stake का 1 गुना देकर", "तभी जब सामने वाला भी seen हो, stake का 2 गुना देकर"],
  ["Side show माँगना", "नहीं", "हाँ, अपने से पहले वाले खिलाड़ी से"],
];

const round: [string, string, string, string][] = [
  ["शुरुआत", "चार खिलाड़ी 10-10 का boot डालते हैं", "10", "40"],
  ["आशा, blind", "10 लगाती है, सबसे छोटी blind bet", "10", "50"],
  ["बाला", "पत्ते देखकर pack करता है", "10", "50"],
  ["चित्रा, seen", "20 से 40 लगा सकती है। 40 लगाती है, stake उसका आधा हो जाता है", "20", "90"],
  ["देव, blind", "20 से 40 लगा सकता है। 20 लगाता है", "20", "110"],
  ["आशा, अब seen", "पत्ते देखती है। 40 से 80 लगा सकती है। 40 लगाती है", "20", "150"],
  ["चित्रा", "Pack करती है। अब दो खिलाड़ी बचे", "20", "150"],
  ["देव, blind", "20 देकर show माँगता है। बड़ा हाथ pot जीतता है", "20", "170"],
];

const th = "p-3 text-left text-xs text-amber-300 font-semibold";

export default function TeenPattiBlindVsSeenHindi() {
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
          Teen Patti strategy • हिंदी गाइड
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          Teen Patti Blind vs Seen (Chaal) क्या है, आसान हिंदी में
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          Teen Patti में आप तीन पत्ते देखने से पहले bet लगा सकते हैं, या देखने के बाद। Blind और seen (chaal) hand खेलने के
          ये दो तरीके हैं, और दोनों की रकम अलग है। इस गाइड में दोनों का मतलब, रकम का फ़र्क, तुलना की table और एक आसान
          betting उदाहरण दिया गया है।
        </p>
        <p className="text-sm">
          Read in English:{" "}
          <Link href="/blog/teen-patti-blind-vs-seen" hrefLang="en-IN" className="text-amber-400 underline">
            Teen Patti Blind vs Seen (Chaal) guide
          </Link>
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">छोटा जवाब</h2>
        <p>
          <strong className="text-white">Blind</strong> का मतलब है पत्ते देखे बिना bet लगाना।{" "}
          <strong className="text-white">Seen (chaal)</strong> का मतलब है पत्ते देखने के बाद bet लगाना। Blind bet, seen
          खिलाड़ी की bet का आधा खर्च होता है, इसलिए शुरुआत में हाथ में बने रहने का यह कम खर्च वाला तरीका है। बिना देखे पत्ते{" "}
          <strong className="text-white">सिर्फ़ 4 में से 1 बार (25.61%) Pair या उससे बेहतर</strong> होते हैं; बाकी 3 बार High Card।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Teen Patti में blind का मतलब क्या है?</h2>
        <p>
          Blind खेलने का मतलब है तीन पत्ते देखे बिना hand में बने रहना। आपके पत्ते उल्टे रहते हैं, और आप table की स्थिति,
          pot और पहले bet कर चुके खिलाड़ियों को देखकर फ़ैसला करते हैं। हर खिलाड़ी को तीन पत्ते मिलते हैं, इसलिए blind
          खिलाड़ी भी उसी hand में रहता है।
        </p>
        <p>
          इसका सबसे बड़ा फ़ायदा खर्च है। Blind bet, seen खिलाड़ी की bet का आधा होता है, जिससे शुरुआती rounds में आपकी रकम
          ज़्यादा देर तक बची रहती है। सामने वाले खिलाड़ी भी आपके हाथ का अंदाज़ा नहीं लगा पाते।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Seen (chaal) का मतलब क्या है?</h2>
        <p>
          Seen खेलने का मतलब है पत्ते देखने के बाद bet लगाना, जिसे chaal भी कहते हैं। पत्ते देखते ही आपकी bet seen मानी
          जाती है, और उसी table पर हर seen bet, blind bet का कम से कम दोगुना होता है।
        </p>
        <p>
          पत्ते देखने से आपको साफ़ तस्वीर मिलती है। आप जानते हैं कि आपके हाथ में क्या है, इसलिए pot बढ़ने से पहले कमज़ोर
          हाथ छोड़ सकते हैं, या ऐसा हाथ आगे खेल सकते हैं जो show जीत सकता हो। Pack करने पर आप hand से बाहर हो जाते हैं,
          और जो रकम आप पहले लगा चुके हैं, वह pot में ही रहती है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">रकम का फ़र्क: blind, seen का आधा</h2>
        <p>
          याद रखने का नियम सीधा है। Blind bet, seen खिलाड़ी की bet का आधा खर्च होता है, और seen bet, blind bet का कम से कम
          दोगुना होता है। अगर आपकी table पर seen bet ₹20 है, तो blind bet ₹10 होगी। यह अनुपात हर boot value पर एक जैसा रहता
          है, यानी boot table की stakes तय करता है, जबकि blind और seen का अनुपात वही रहता है।
        </p>
        <p>
          Boot वह तय रकम है जो हर खिलाड़ी deal से पहले pot में डालता है। यह बाद की chaal bets से अलग है। Table पर boot और
          पहली bet कैसे दिखाई जाती है, यह table की rules screen पर देख लें।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Blind और seen में कितनी bet लगा सकते हैं?</h2>
        <p>
          हर bet <strong className="text-white">मौजूदा stake</strong> से नापी जाती है। यह boot की रकम से शुरू होता है और हर bet के
          साथ बदलता है। Classic नियम की सीमाएँ ये हैं:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[560px]">
            <thead className="bg-slate-900/80">
              <tr><th className={th}>नियम</th><th className={th}>Blind</th><th className={th}>Seen (chaal)</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {limits.map(([p, b, s]) => (
                <tr key={p}><td className="p-3 font-semibold text-white">{p}</td><td className="p-3">{b}</td><td className="p-3">{s}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>तीसरी लाइन याद रखें। Seen खिलाड़ी 40 लगाए तो stake 20 होता है, 40 नहीं। अगला blind खिलाड़ी 20 देकर बना रह सकता है।</p>
        <h3 className="text-lg font-semibold text-white">Blind और seen bet calculator</h3>
        <BlindSeenCalculator lang="hi" />
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Blind और seen की तुलना</h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[560px]">
            <thead className="bg-slate-900/80">
              <tr>
                <th className={th}>बिंदु</th>
                <th className={th}>Blind</th>
                <th className={th}>Seen (chaal)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {compare.map(([p, b, s]) => (
                <tr key={p}>
                  <td className="p-3 font-semibold text-white">{p}</td>
                  <td className="p-3">{b}</td>
                  <td className="p-3">{s}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">₹10 boot के साथ betting का उदाहरण</h2>
        <p>
          मान लीजिए table पर ₹10 का boot है। इस उदाहरण में blind bet ₹10 है और seen bet ₹20 है, जो इस नियम से मेल खाता है
          कि blind, seen का आधा होता है। Priya इस table पर बैठती है और ये दो कदम उठाती है।
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[640px]">
            <thead className="bg-slate-900/80">
              <tr>
                <th className={th}>कदम</th>
                <th className={th}>क्या होता है</th>
                <th className={th}>खर्च</th>
                <th className={th}>नोट</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {example.map(([s, w, c, n]) => (
                <tr key={s}>
                  <td className="p-3 font-semibold text-white">{s}</td>
                  <td className="p-3">{w}</td>
                  <td className="p-3">{c}</td>
                  <td className="p-3">{n}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Round 1 में Priya blind रहती है और ₹10 देती है। Round 2 में वह पत्ते देखती है और seen bet ₹20 देती है। इन दो rounds
          में blind चुनने से उसकी ₹10 की बचत हुई, जो उसे उस round में देनी पड़ती। यह सिर्फ़ एक उदाहरण है। रकम और boot के
          पहली bet से जुड़ने का तरीका अलग-अलग app में बदल सकता है, इसलिए table की rules screen जरूर देखें।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Blind और seen खिलाड़ियों का एक पूरा round</h2>
        <p>Boot से show तक एक hand देखें। रकम chips में है और खिलाड़ी इसी क्रम में बैठे हैं।</p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[560px]">
            <thead className="bg-slate-900/80">
              <tr><th className={th}>खिलाड़ी</th><th className={th}>क्या किया</th><th className={th}>अब stake</th><th className={th}>Pot</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {round.map(([p, w, s, pot], i) => (
                <tr key={i}><td className="p-3 font-semibold text-white">{p}</td><td className="p-3">{w}</td><td className="p-3">{s}</td><td className="p-3">{pot}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>देव ने पत्ते कभी नहीं देखे, इसलिए उसका show सिर्फ 20 में हुआ। आशा seen थी और देव blind, इसलिए आशा खुद show नहीं माँग सकती थी।</p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">आपके blind पत्ते क्या होने की संभावना है?</h2>
        <p>
          Blind खेलने का मतलब है बिना देखे पत्तों पर bet लगाना। सभी 22,100 संभव हाथ गिनकर, पत्ते देखने पर आपको क्या मिलेगा, इसके
          सटीक chances:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-sm min-w-[480px]">
            <caption className="sr-only">तीन बिना देखे पत्ते कम से कम यह हाथ बनाएँ, इसका chance</caption>
            <thead className="bg-slate-900 text-amber-300">
              <tr><th scope="col" className="p-3">आपके पत्ते कम से कम</th><th scope="col" className="p-3 text-right">Chance</th><th scope="col" className="p-3 text-right">लगभग 1 in</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800 tabular-nums">
              <tr><th scope="row" className="p-3 text-white font-semibold">Pair या बेहतर</th><td className="p-3 text-right">25.61%</td><td className="p-3 text-right">4</td></tr>
              <tr><th scope="row" className="p-3 text-white font-semibold">Colour या बेहतर</th><td className="p-3 text-right">8.67%</td><td className="p-3 text-right">12</td></tr>
              <tr><th scope="row" className="p-3 text-white font-semibold">Sequence या बेहतर</th><td className="p-3 text-right">3.71%</td><td className="p-3 text-right">27</td></tr>
              <tr><th scope="row" className="p-3 text-white font-semibold">Pure Sequence या बेहतर</th><td className="p-3 text-right">0.45%</td><td className="p-3 text-right">221</td></tr>
              <tr><th scope="row" className="p-3 text-white font-semibold">Trail</th><td className="p-3 text-right">0.24%</td><td className="p-3 text-right">425</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          यानी blind खिलाड़ी के पास ज़्यादातर High Card हाथ होता है। इसीलिए blind की रकम कम होती है: बिना जानकारी के bet पर आप कम
          देते हैं।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Blind कब सही रहता है?</h2>
        <p>
          Blind खेलना शुरुआती rounds के लिए अच्छा है, खासकर कम boot वाली table पर, जहाँ pot अभी छोटा है। पहले एक या दो round
          blind रहने से आप देख पाते हैं कि बाकी खिलाड़ी कैसे खेल रहे हैं, उसके बाद seen bet में उतरते हैं।
        </p>
        <ul className="space-y-2 list-disc pl-6">
          <li><strong className="text-white">Pot अभी छोटा है:</strong> blind bet से hand में बने रहने का खर्च कम रहता है।</li>
          <li><strong className="text-white">Table को परखना है:</strong> कौन blind खेलता है, कौन जल्दी देखता है और कौन छोड़ देता है, यह देखना उपयोगी है।</li>
          <li><strong className="text-white">कम boot वाली table है:</strong> stakes छोटी हैं, इसलिए धीमी शुरुआत ठीक बैठती है।</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Seen कब सही रहता है?</h2>
        <p>
          Seen खेलना तब ठीक है जब pot बढ़ चुका हो और अब हाथ के फ़ैसले ज़्यादा मायने रखते हों। पत्ते देखने के बाद आप अपने
          हाथ को परख सकते हैं और सही चाल चुन सकते हैं।
        </p>
        <ul className="space-y-2 list-disc pl-6">
          <li><strong className="text-white">Pot बड़ा हो रहा है:</strong> पत्ते देखने से कमज़ोर हाथ को bets बढ़ने से पहले छोड़ा जा सकता है।</li>
          <li><strong className="text-white">Show जीत सकने वाला हाथ है:</strong> seen होने के बाद ऐसे ही हाथ खेलें।</li>
          <li><strong className="text-white">Side show का इस्तेमाल करना है:</strong> दो seen खिलाड़ियों के बीच side show से एक विरोधी हट सकता है। तरीका जानने के लिए पढ़ें{" "}
            <Link href="/blog/teen-patti-side-show-hindi" className="text-amber-400 underline">Teen Patti side show हिंदी गाइड</Link>।</li>
        </ul>
        <p>
          Pack, show और pot limit जैसे और शब्दों का मतलब जानना है? पढ़ें{" "}
          <Link href="/blog/teen-patti-terms-hindi" className="text-amber-400 underline">Teen Patti के शब्द (हिंदी)</Link>।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Blind या seen चुनने के लिए tips</h2>
        <ol className="space-y-2 list-decimal pl-6">
          <li><strong className="text-white">कम boot वाली table पर blind से शुरू करें।</strong> इससे table को परखने का समय मिलता है।</li>
          <li><strong className="text-white">Pot बढ़ने से पहले पत्ते देख लें।</strong> ज़्यादा जानकारी के साथ फ़ैसला लेना आसान होता है।</li>
          <li><strong className="text-white">Pot limit जानें।</strong> जब bets maximum तक पहुँचती हैं, तो बचे सभी खिलाड़ी show करते हैं।</li>
          <li><strong className="text-white">सिर्फ़ पत्ते नहीं, आदतें भी देखें।</strong> नोट करें कि कौन blind खेलता है और कौन सिर्फ़ seen।</li>
        </ol>
        <p>
          और practical ideas के लिए पढ़ें{" "}
          <Link href="/blog/teen-patti-bluffing-tips-hindi" className="text-amber-400 underline">Teen Patti bluffing tips (हिंदी)</Link>।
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

      <Sources lang="hi" ids={["teenPatti"]} />

      <p className="text-xs text-slate-400">
        18+ के लिए। अपना बजट तय करके खेलें। हमारा{" "}
        <Link href="/responsible-gaming" className="text-amber-400 underline">Responsible Gaming</Link> पेज पढ़ें।
      </p>
    </article>
  );
}
