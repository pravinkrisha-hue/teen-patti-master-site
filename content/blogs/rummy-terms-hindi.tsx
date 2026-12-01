import React from "react";
import Link from "next/link";

const faqs = [
  {
    q: "Set, sequence से अलग कैसे है?",
    a: "Sequence एक ही suit के लगातार पत्ते होते हैं, जैसे 5♥ 6♥ 7♥। Set एक ही rank के पत्ते होते हैं जो अलग-अलग suit के हों, जैसे Q♣ Q♦ Q♥। 13 card rummy में ये दोनों valid groups हैं, और declare करने के लिए कम से कम दो sequence चाहिए, जिनमें एक pure हो।",
  },
  {
    q: "क्या joker से pure sequence बन सकती है?",
    a: "नहीं। Joker impure sequence या set को पूरा कर सकता है, लेकिन pure sequence को कभी पूरा नहीं कर सकता। Pure sequence सिर्फ़ असली पत्तों से बननी चाहिए।",
  },
  {
    q: "First drop और middle drop में क्या फ़र्क है?",
    a: "समय का फ़र्क है। First drop पहला पत्ता उठाने से पहले होता है और 20 points लगते हैं। Middle drop पत्ता उठाने के बाद होता है और 40 points लगते हैं। 201 pool में ये 25 और 50 points होते हैं।",
  },
  {
    q: "Wrong show क्या है?",
    a: "ऐसा declare जो नियम पर खरा न उतरे, जैसे pure sequence के बिना declare करना। इसमें उस deal के पूरे 80 points लगते हैं, इसलिए declare करने से पहले हर group जाँच लें।",
  },
  {
    q: "Closed deck और open deck में क्या फ़र्क है?",
    a: "Closed deck उल्टे रखे बाकी पत्तों का ढेर है। Open deck, जिसे discard pile भी कहते हैं, सीधे रखे फेंके गए पत्तों का ढेर है। अपनी बारी में आप दोनों में से किसी से भी पत्ता उठा सकते हैं।",
  },
];

const cardsAndGroups: [string, string][] = [
  ["Sequence", "एक ही suit के लगातार तीन या ज़्यादा पत्ते, जैसे 5♥ 6♥ 7♥। Ace छोटा (A-2-3) या बड़ा (Q-K-A) हो सकता है, पर sequence घूमकर नहीं जा सकती, इसलिए K-A-2 valid नहीं है।"],
  ["Pure sequence", "वो sequence जिसमें कोई joker न हो। Declare करने के लिए कम से कम एक pure sequence ज़रूरी है।"],
  ["Impure sequence", "वो sequence जिसमें कोई joker किसी गायब पत्ते की जगह खड़ा हो, जैसे 8♠ 9♠ joker J♠।"],
  ["Set", "एक ही rank के तीन या चार पत्ते, पर अलग-अलग suit के, जैसे Q♣ Q♦ Q♥। Joker set को पूरा कर सकता है।"],
  ["Meld", "Valid group के लिए एक आम शब्द, यानी sequence या set जो आप अपने हाथ में बनाते हैं।"],
  ["Wild joker", "Deal की शुरुआत में एक पत्ता अपने आप चुनकर सबके सामने रखा जाता है। उस rank के सारे पत्ते उस deal में wild होते हैं।"],
  ["Printed joker", "Deck में छपे joker पत्ते। ये भी wild होते हैं, पर pure sequence पूरी करने में इस्तेमाल नहीं हो सकते।"],
];

const pilesAndTurns: [string, string][] = [
  ["Closed deck", "बाँटे न गए बाकी पत्ते, जो उल्टे रखे होते हैं। अपनी बारी में आप इसमें से पत्ता उठा सकते हैं।"],
  ["Open deck (discard pile)", "सीधे रखे फेंके गए पत्तों का ढेर। अपनी बारी में आप इसके ऊपर वाला पत्ता उठा सकते हैं।"],
  ["Draw", "अपनी बारी में closed deck से या open deck के ऊपर से एक पत्ता उठाना।"],
  ["Discard", "एक पत्ता सीधा open deck पर रखना। इसके बाद आपके हाथ में फिर से 13 पत्ते होते हैं।"],
];

const endingDeal: [string, string][] = [
  ["Deal", "एक round, यानी पत्ते बाँटने से लेकर हाथ के score तक। Points rummy में एक deal होती है, जबकि pool और deals rummy में कई।"],
  ["Declare", "बताना कि आपके सारे पत्ते valid groups में फिट हैं। फिर हाथ जाँचा जाता है और deal का score लगता है।"],
  ["Wrong show", "ऐसा declare जो valid न हो, जैसे pure sequence के बिना declare करना। इसमें पूरे 80 points लगते हैं।"],
  ["Drop", "Deal पूरी खेलने के बजाय बीच में छोड़ देना और drop के points देना।"],
  ["First drop", "पहला पत्ता उठाने से पहले deal छोड़ना। इसमें 20 points लगते हैं, 201 pool में 25।"],
  ["Middle drop", "पत्ता उठाने के बाद deal छोड़ना। इसमें 40 points लगते हैं, 201 pool में 50।"],
  ["Points", "Declare होने पर बिना group वाले पत्तों की गिनती। A, K, Q और J 10-10 points के, नंबर वाले पत्ते अपने नंबर जितने, और joker 0। जीतने वाले के 0 points होते हैं और एक deal में ज़्यादा से ज़्यादा 80 लगते हैं।"],
  ["Pool", "Pool rummy में कई deals चलती हैं और points जुड़ते रहते हैं। 101 या 201 points पर खिलाड़ी बाहर होता है, और आखिर में बचा खिलाड़ी pool जीतता है।"],
];

const th = "p-3 text-left text-xs text-amber-300 font-semibold";

export default function RummyTermsHindi() {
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
          शब्दावली • हिंदी गाइड
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          Rummy Ke Shabd Aur Matlab: 13 card rummy के शब्द आसान हिंदी में
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          Rummy की अपनी भाषा है, और कुछ शब्द तय करते हैं कि deal कैसे खेली जाती है और कैसे गिनी जाती है। इस गाइड में
          13 card rummy की टेबल पर सुनाई देने वाले हर मुख्य शब्द की छोटी, सीधी परिभाषा दी गई है, sequence और set से लेकर
          drop और pool तक। खेल नया है तो पहले{" "}
          <Link href="/blog/rummy-kaise-khele" className="text-amber-400 underline">13 card rummy के नियम</Link> पढ़ें,
          फिर यहाँ लौटकर संदर्भ के लिए देखें।
        </p>
        <p className="text-sm">
          Read in English:{" "}
          <Link href="/blog/rummy-terms" hrefLang="en-IN" className="text-amber-400 underline">
            Rummy Terms Glossary: Sequence, Set, Drop and Declare Explained
          </Link>
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">छोटा जवाब</h2>
        <p>
          Rummy के शब्द तीन चीज़ों की बात करते हैं: आपके पत्तों से बने <strong className="text-white">groups</strong>, वो{" "}
          <strong className="text-white">pile</strong> जहाँ से आप पत्ता उठाते और फेंकते हैं, और <strong className="text-white">deal</strong>{" "}
          कैसे खत्म होती है और उसका score कैसे लगता है। अगर पहले sequence, set, pure sequence और declare समझ लें, तो बाकी
          शब्द अपने आप समझ आने लगते हैं।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">पत्तों के groups</h2>
        <p>हर जीतने वाला हाथ sequence और set से बनता है, और जहाँ नियम इजाज़त दे, वहाँ joker खाली जगह भरता है।</p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[480px]">
            <thead className="bg-slate-900/80">
              <tr><th className={th}>शब्द</th><th className={th}>मतलब</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {cardsAndGroups.map(([t, d]) => (
                <tr key={t}><td className="p-3 font-semibold text-white">{t}</td><td className="p-3">{d}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          हर valid हाथ में pure sequence ज़रूरी है। इसके बारे में पूरी जानकारी के लिए{" "}
          <Link href="/blog/pure-sequence-rummy-hindi" className="text-amber-400 underline">pure sequence की हिंदी गाइड</Link>{" "}
          पढ़ें।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Pile और turn</h2>
        <p>अपनी हर बारी में आप एक पत्ता उठाते हैं और एक पत्ता वापस रखते हैं। नीचे के शब्द बताते हैं कि पत्ते कहाँ से आते और कहाँ जाते हैं।</p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[480px]">
            <thead className="bg-slate-900/80">
              <tr><th className={th}>शब्द</th><th className={th}>मतलब</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {pilesAndTurns.map(([t, d]) => (
                <tr key={t}><td className="p-3 font-semibold text-white">{t}</td><td className="p-3">{d}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Deal खत्म होने और score के शब्द</h2>
        <p>
          ये शब्द बताते हैं कि deal कैसे खत्म होती है, कौन कितने points लेता है और खिलाड़ी table से कब बाहर होता है। Joker
          गिनती में 0 points का होता है, इसलिए हाथ की कीमत उन पत्तों से तय होती है जो group में नहीं हैं।
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[480px]">
            <thead className="bg-slate-900/80">
              <tr><th className={th}>शब्द</th><th className={th}>मतलब</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {endingDeal.map(([t, d]) => (
                <tr key={t}><td className="p-3 font-semibold text-white">{t}</td><td className="p-3">{d}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Points, drop और pool मिलकर scoring बनाते हैं। एक उदाहरण के साथ समझना हो तो{" "}
          <Link href="/blog/rummy-points-calculation-hindi" className="text-amber-400 underline">rummy के points कैसे गिनें</Link>{" "}
          पढ़ें, और pool format के लिए{" "}
          <Link href="/blog/pool-rummy-hindi" className="text-amber-400 underline">pool rummy के नियम (हिंदी गाइड)</Link>।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">एक जगह पर joker के शब्द</h2>
        <p>
          Joker सबसे ज़्यादा उलझन पैदा करते हैं। हर deal की शुरुआत में एक wild joker चुना जाता है, और printed joker हमेशा
          wild होते हैं। दोनों impure sequence और set में दूसरे पत्ते की जगह ले सकते हैं, पर pure sequence पूरी नहीं कर
          सकते। सभी स्थितियों के लिए{" "}
          <Link href="/blog/rummy-joker-rules-hindi" className="text-amber-400 underline">rummy joker के नियम</Link> देखें।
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
