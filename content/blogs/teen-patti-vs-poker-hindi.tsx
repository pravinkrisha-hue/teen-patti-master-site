import Sources from "@/content/Sources";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import DeeperSections from "./deeperSections";

const rows = [
  { point: "हर खिलाड़ी के पत्ते", tp: "3, सब अपने हाथ में (private)", poker: "Texas Hold'em: 2 private + table पर 5 shared पत्ते" },
  { point: "सबसे बड़ा हाथ", tp: "Trail (तीन एक जैसे पत्ते), A-A-A सबसे ऊपर", poker: "Royal flush" },
  { point: "Sequence बनाम Colour", tp: "Sequence, Colour से बड़ा", poker: "Flush, straight से बड़ा" },
  { point: "बिना पत्ते देखे दाँव", tp: "हाँ, Blind खेल का अहम हिस्सा है", poker: "नहीं" },
  { point: "खेल के बीच हाथ मिलाना", tp: "दो खिलाड़ियों के बीच Side Show", poker: "नहीं" },
  { point: "एक हाथ कितनी देर", tp: "छोटा, अक्सर एक मिनट से कम", poker: "लंबा, कई betting rounds" },
  { point: "मुख्य हुनर", tp: "सामने वाले को पढ़ना, सही timing, अनुशासन", poker: "गणित, position, सामने वाले को पढ़ना" },
];

const faqs = [
  {
    q: "क्या Teen Patti और Poker एक ही खेल है?",
    a: "नहीं। दोनों में दाँव लगता है और हाथों की ranking होती है, पर Teen Patti में तीन private पत्ते, Blind betting और Side Show होते हैं, और यहाँ sequence को colour से ऊपर रखा जाता है। Texas Hold'em जैसे poker खेलों में पाँच पत्तों का हाथ बनता है, जिसमें कुछ पत्ते table पर सबके साझा होते हैं।",
  },
  {
    q: "Teen Patti में sequence, colour से बड़ा क्यों है, जबकि poker में उल्टा है?",
    a: "क्योंकि तीन पत्तों में sequence, colour से कम बनता है: 22,100 संभावित हाथों में sequence 720 तरीकों से बनता है और colour 1,096 तरीकों से। पाँच पत्तों में मामला उल्टा है, इसलिए poker में flush ऊपर है। दोनों खेलों में नियम एक ही है: जो हाथ कम बनता है, वह बड़ा माना जाता है।",
  },
  {
    q: "कौन सा खेल सीखना आसान है?",
    a: "Teen Patti। तीन पत्ते, छह तरह के हाथ और छोटे rounds की वजह से यह जल्दी समझ आ जाता है। Poker में हाथों के प्रकार ज़्यादा हैं, shared पत्ते हैं और कई betting rounds हैं, इसलिए उसे अच्छे से सीखने में ज़्यादा समय लगता है।",
  },
  {
    q: "क्या Teen Patti को Indian poker कहते हैं?",
    a: "इसे अक्सर ऐसा कहा जाता है, पर इसका सबसे करीबी रिश्तेदार आज का poker नहीं, बल्कि ब्रिटेन का खेल Three Card Brag है।",
  },
];

export default function TeenPattiVsPokerHindi() {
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
          Teen Patti vs Poker: क्या फ़र्क है? पत्ते, ranking और betting की आसान हिंदी तुलना
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          Teen Patti को अक्सर &quot;Indian poker&quot; कहा जाता है, और पहली नज़र में दोनों एक जैसे लगते भी हैं: पत्ते, chips, दाँव
          और bluff। पर दोनों को खेलकर देखिए, तो अनुभव बिल्कुल अलग निकलता है। नीचे वे फ़र्क हैं जो सच में मायने रखते हैं: पत्तों
          की गिनती, hand ranking, betting का तरीका और वह हुनर जो हर खेल में काम आता है।
        </p>
        <p className="text-sm">
          Read in English:{" "}
          <Link href="/blog/teen-patti-vs-poker" hrefLang="en-IN" className="text-amber-400 underline">
            Teen Patti vs Poker: the real differences explained
          </Link>
        </p>
        <div className="flex justify-center">
          <Image
            src="/teen-patti-master-online.webp"
            alt="Teen Patti vs Poker की तुलना"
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
          Teen Patti में <strong className="text-white">तीन private पत्ते</strong>, छोटे rounds,{" "}
          <strong className="text-white">Blind</strong> betting और <strong className="text-white">Side Show</strong> होते हैं।
          Texas Hold&apos;em जैसे poker खेलों में private और shared पत्तों से <strong className="text-white">पाँच पत्तों का हाथ</strong>{" "}
          बनता है और कई betting rounds चलते हैं। तीन पत्तों का गणित अलग है, इसलिए Teen Patti में{" "}
          <strong className="text-white">sequence, colour से ऊपर</strong> है, जो poker का ठीक उल्टा है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Teen Patti vs Poker: एक नज़र में तुलना</h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900 text-slate-400">
              <tr>
                <th className="p-3"></th>
                <th className="p-3">Teen Patti</th>
                <th className="p-3">Poker (Texas Hold&apos;em)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {rows.map((r) => (
                <tr key={r.point}>
                  <td className="p-3 text-white font-semibold">{r.point}</td>
                  <td className="p-3">{r.tp}</td>
                  <td className="p-3">{r.poker}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">1. तीन पत्ते बनाम पाँच</h2>
        <p>
          Teen Patti में हर खिलाड़ी को तीन पत्ते मिलते हैं, और वही तीन पत्ते पूरा हाथ हैं। न कुछ साझा होता है, न नया पत्ता उठाया
          जाता है। Texas Hold&apos;em में आपको दो private पत्ते मिलते हैं और table पर खुले पाँच shared (&quot;community&quot;) पत्तों
          के साथ मिलाकर सबसे अच्छा पाँच पत्तों का हाथ बनाना होता है। यही एक फ़र्क बाकी सब बदल देता है: मज़बूत हाथ कितनी बार आते
          हैं, एक round कितनी देर चलता है और दूसरों के पत्तों का अंदाज़ा आप कितना लगा सकते हैं।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">2. Hand ranking: Teen Patti में sequence, colour से बड़ा क्यों</h2>
        <p>
          दोनों खेलों का उसूल एक ही है: जो हाथ कम बनता है, वह ऊपर है। फ़र्क बस गिनती का है। 52 पत्तों की deck से तीन पत्तों के
          कुल 22,100 हाथ बन सकते हैं। Sequence (लगातार तीन पत्ते) 720 तरीकों से बनता है, जबकि colour (एक ही suit के तीन पत्ते)
          1,096 तरीकों से। Sequence कम बनता है, इसलिए वह ऊपर है। पाँच पत्तों वाले poker में उल्टा होता है: वहाँ flush, straight से
          कम बनता है, इसलिए flush जीतता है।
        </p>
        <p>
          Teen Patti का order, सबसे बड़े से शुरू: Trail, Pure Sequence, Sequence, Colour, Pair, High Card। हर हाथ के उदाहरण हमारी{" "}
          <Link href="/blog/teen-patti-sequence-list" className="text-amber-400 underline">Teen Patti sequence list</Link> में हैं, और
          पूरा गणित{" "}
          <Link href="/blog/teen-patti-probability-hindi" className="text-amber-400 underline">Teen Patti probability हिंदी गाइड</Link>{" "}
          में।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">3. Blind betting और Side Show</h2>
        <p>
          दो चीज़ें Teen Patti में हैं, पर आम poker में नहीं। <strong className="text-white">Blind</strong> में आप अपने पत्ते देखे
          बिना दाँव लगाते हैं, और वह भी पत्ते देख चुके (Seen) खिलाड़ी के आधे stake पर। इससे पहले पत्ते से ही दबाव और bluff शुरू हो
          जाता है। <strong className="text-white">Side Show</strong> में एक Seen खिलाड़ी अपने से पहले वाले Seen खिलाड़ी से चुपचाप हाथ
          मिलाने को कह सकता है; जिसका हाथ कमज़ोर हो, वह बाहर। Poker में इन दोनों जैसा कुछ नहीं है: वहाँ सब अपने पत्ते देखते हैं
          और हाथ सिर्फ़ आख़िर में showdown पर मिलाए जाते हैं।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">4. रफ़्तार और खेल का मिज़ाज</h2>
        <p>
          Teen Patti का हाथ तेज़ चलता है: पत्ते बँटे, Chaal के कुछ rounds, फिर Pack या Show, और खेल ख़त्म, अक्सर एक मिनट से भी कम
          में। Hold&apos;em में shared पत्ते खुलते-खुलते चार betting rounds होते हैं, इसलिए एक हाथ लंबा चलता है और फ़ैसले भी ज़्यादा
          लेने पड़ते हैं। Teen Patti मिलनसार और फुर्तीला खेल है, यही वजह है कि दिवाली पर परिवार के साथ सबसे पहले यही खेला जाता है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">5. किस खेल में कौन सा हुनर काम आता है</h2>
        <ul className="space-y-2 list-disc pl-6">
          <li>
            <strong className="text-white">Teen Patti:</strong> कब Pack करना है यह समझना, Blind का समझदारी से इस्तेमाल, दूसरों के दाँव
            से उनका अंदाज़ा लगाना और अपने stake पर अनुशासन। ये सब हमारी{" "}
            <Link href="/blog/teen-patti-kaise-jeete" className="text-amber-400 underline">Teen Patti kaise jeete</Link> गाइड में है।
          </li>
          <li>
            <strong className="text-white">Poker:</strong> कई rounds (streets) में pot odds और probability, table पर position, hand
            ranges और कई हाथों तक सामने वाले को पढ़ना।
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Teen Patti आया कहाँ से</h2>
        <p>
          Teen Patti का सबसे करीबी रिश्तेदार आज का poker नहीं, बल्कि ब्रिटेन का खेल Three Card Brag है, जिसमें वही तीन पत्तों वाले
          हाथ और ranking का वही order चलता है। पूरी कहानी हमारी{" "}
          <Link href="/blog/teen-patti-history-hindi" className="text-amber-400 underline">Teen Patti का इतिहास हिंदी गाइड</Link> में
          पढ़ें। Teen Patti Master की बाकी जानकारी एक जगह चाहिए तो हमारा{" "}
          <Link href="/hi" className="text-amber-400 underline">Teen Patti Master हिंदी गाइड</Link> पेज देखें।
        </p>
      </section>

      <DeeperSections slug="teen-patti-vs-poker-hindi" />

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

      <Sources lang="hi" ids={["teenPatti", "brag"]} />

      <p className="text-sm text-slate-400">
        दोनों खेलों का असली मज़ा दोस्तों और परिवार के साथ आता है। भारत में कानूनी स्थिति जानने के लिए{" "}
        <Link href="/blog/is-teen-patti-master-legal-hindi" className="text-amber-400 underline">क्या Teen Patti Master legal है?</Link>{" "}
        पढ़ें।
      </p>

      <p className="text-xs text-slate-400">
        18+ के लिए। अपना बजट तय करके खेलें। हमारा{" "}
        <Link href="/responsible-gaming" className="text-amber-400 underline">Responsible Gaming</Link> पेज पढ़ें।
      </p>
    </article>
  );
}
