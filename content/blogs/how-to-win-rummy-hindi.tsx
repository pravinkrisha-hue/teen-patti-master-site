import React from "react";
import Link from "next/link";
import PlayingCard from "@/app/components/PlayingCard";

const faqs = [
  {
    q: "क्या हर बार Rummy जीतना मुमकिन है?",
    a: "हर डील में पत्ते बदलते हैं, इसलिए कोई भी खिलाड़ी हर डील नहीं जीतता। पर सबसे पहले Pure Sequence बनाकर, बड़े पत्ते जल्दी फेंककर, खुली गड्डी पर नज़र रखकर और बहुत कमज़ोर हाथ को शुरू में ही drop करके आप ज़्यादा बार जीत सकते हैं।",
  },
  {
    q: "13 card rummy की सबसे अच्छी strategy क्या है?",
    a: "पहले Pure Sequence बनाइए, 5, 6 और 7 जैसे बीच के पत्ते रखिए, बेकार Ace और face cards जल्दी फेंकिए, joker को impure sequence और set के लिए बचाइए, और ध्यान रखिए कि कौन से पत्ते खुली गड्डी में जा चुके हैं।",
  },
  {
    q: "Rummy jeetne ka tarika kya hai?",
    a: "सबसे पहले Pure Sequence बनाइए, बड़े बेकार पत्ते (A, K, Q, J) जल्दी discard कीजिए, खुली गड्डी पर नज़र रखिए और joker को impure sequence या set में लगाइए। Declare करने से पहले हर group एक बार जाँच लीजिए।",
  },
  {
    q: "Rummy में drop कब करना चाहिए?",
    a: "बिल्कुल शुरुआत में, जब हाथ बहुत कमज़ोर हो, जैसे कोई near-sequence नहीं, कोई joker नहीं और कई बिखरे हुए बड़े पत्ते। First drop सिर्फ़ 20 points का होता है, जबकि बाद में पूरी हार 80 points तक की हो सकती है।",
  },
  {
    q: "Rummy में सबसे पहले कौन से पत्ते फेंकें?",
    a: "वे बड़े पत्ते जो किसी group या near-sequence में नहीं हैं, जैसे अकेला King या Queen। किसी और के declare करने पर ये 10-10 points के होते हैं, और बीच के पत्तों से कम sequences में फिट होते हैं।",
  },
  {
    q: "क्या Pure Sequence में joker लगा सकते हैं?",
    a: "नहीं। Pure Sequence में joker नहीं लगता। Joker को impure sequence और set पूरा करने में लगाइए, खासकर वहाँ जहाँ असली पत्ता मिलना मुश्किल हो।",
  },
];

type Tip = { t: string; d: string };

const tipGroups: { title: string; tips: Tip[] }[] = [
  {
    title: "शुरुआत में",
    tips: [
      { t: "पत्तों को सूट के हिसाब से जमाइए।", d: "पान, हुकुम, ईंट और चिड़ी अलग-अलग रखिए, फिर pairs और near-sequences पास-पास लगाइए, ताकि एक नज़र में सारे विकल्प दिख जाएँ।" },
      { t: "जल्दी तय कीजिए कि खेलना है या drop करना है।", d: "अगर हाथ बहुत कमज़ोर है, न कोई near-sequence और न कोई joker, तो first drop सिर्फ़ 20 points का है, जबकि बाद में 80 तक लग सकते हैं।" },
      { t: "Pure Sequence को पहला लक्ष्य बनाइए।", d: "इसके बिना declare नहीं होता, इसलिए पत्ते उठाते समय उस सूट पर ध्यान दीजिए जो लगातार तीन पत्तों के सबसे करीब है।" },
      { t: "बेकार बड़े पत्ते निकालिए।", d: "अकेला Ace, King, Queen या Jack किसी और के declare करने पर 10 points का होता है। जब ये किसी group में फिट न हों, तो इन्हें जल्दी फेंक दीजिए।" },
    ],
  },
  {
    title: "खेल के दौरान",
    tips: [
      { t: "बीच के पत्ते रखिए।", d: "लगभग 4 से 9 तक के पत्ते Ace या King से ज़्यादा sequences में फिट होते हैं। 6♦ से 4-5-6, 5-6-7 या 6-7-8 बन सकता है; K♦ सिर्फ़ J-Q-K या Q-K-A में फिट होता है।" },
      { t: "खुली गड्डी और सामने वालों के उठाए पत्ते देखिए।", d: "अगर कोई खिलाड़ी खुली गड्डी से 8♣ उठाता है, तो शायद वह चिड़ी या आठ जमा कर रहा है। उसे ऐसा पत्ता मत दीजिए जो उसके काम आए।" },
      { t: "याद रखिए कौन से पत्ते जा चुके हैं।", d: "अगर दो गड्डियों वाले खेल में दोनों 7♠ पहले ही खुली गड्डी में जा चुके हैं, तो 7♠ का इंतज़ार छोड़िए और वह group किसी और तरीके से बनाइए।" },
      { t: "Joker वहाँ लगाइए जहाँ सबसे ज़्यादा काम आए।", d: "Joker को impure sequence और set में लगाइए, वहाँ नहीं जहाँ असली पत्ता आसानी से मिल जाए। Pure Sequence में तो कभी नहीं।" },
      { t: "ज़रूरी पत्ते के लिए fishing आज़माइए।", d: "जो पत्ता चाहिए, उसके पास का कोई पत्ता फेंकने से सामने वाले को लगता है कि वह इलाका safe है, और हो सकता है वह वही पड़ोसी पत्ता फेंक दे जिसका आपको इंतज़ार है।" },
    ],
  },
  {
    title: "Declare करने से पहले",
    tips: [
      { t: "हर group जाँचिए।", d: "पक्का कीजिए कि कम से कम दो sequences हैं, जिनमें एक pure है, और बाकी हर पत्ता किसी सही sequence या set में है।" },
      { t: "Joker और Ace जाँचिए।", d: "देखिए कि Pure Sequence में कोई joker न हो और कोई sequence घूमकर न बना हो, जैसे K-A-2।" },
      { t: "आराम से declare कीजिए।", d: "Wrong show पूरे 80 points का होता है, इसलिए आखिरी बारी में बटन दबाने की जल्दी मत कीजिए, एक पल रुककर देख लीजिए।" },
    ],
  },
];

const mistakes = [
  "एक perfect पत्ते के इंतज़ार में कई बड़े पत्ते बहुत देर तक पकड़े रखना।",
  "Pure Sequence बनने से पहले set और impure sequence बनाने लगना।",
  "जहाँ असली पत्ता आसानी से मिल सकता था, वहाँ joker लगा देना।",
  "ऐसा पत्ता फेंकना जो खुली गड्डी से उठाने वाले सामने वाले को साफ़ तौर पर चाहिए।",
  "ऐसे पत्ते का इंतज़ार करना जो पहले ही दो बार फेंका जा चुका है।",
  "20 points का first drop लेने के बजाय बहुत कमज़ोर हाथ पूरा खेलना।",
  "हर group जाँचे बिना declare करना, जिससे जीत 80 points के wrong show में बदल जाती है।",
];

const tipStart = tipGroups.map((_, i) => tipGroups.slice(0, i).reduce((sum, g) => sum + g.tips.length, 0));

export default function HowToWinRummyHindi() {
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
          Rummy टिप्स • हिंदी गाइड
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          Rummy Kaise Jeete? 12 आसान टिप्स, 13 Card Rummy के लिए
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          Rummy में जीत अच्छी आदतों से आती है: सही group पहले बनाना, अपने points कम रखना और टेबल को पढ़ना। ये 12 rummy
          टिप्स, पत्तों की तस्वीरों और दो उदाहरणों के साथ, आपकी अगली ही डील से समझदारी से खेलने में मदद करेंगे। नए हैं? पहले
          हमारी{" "}
          <Link href="/blog/rummy-kaise-khele" className="text-amber-400 underline">Rummy kaise khele</Link> गाइड में नियम
          पढ़ लीजिए।
        </p>
        <p className="text-sm">
          Read in English:{" "}
          <Link href="/blog/how-to-win-rummy" hrefLang="en-IN" className="text-amber-400 underline">
            How to win rummy: 12 tips and tricks
          </Link>
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">छोटा जवाब</h2>
        <p>
          Rummy जीतने के लिए <strong className="text-white">सबसे पहले Pure Sequence बनाइए</strong>, बेकार बड़े पत्ते फेंकिए
          (A, K, Q, J 10-10 points के होते हैं), बीच के पत्ते रखिए और देखिए कि सामने वाले खुली गड्डी से क्या उठा रहे हैं।
          Joker सिर्फ़ impure sequence और set में लगाइए, बहुत कमज़ोर हाथ को जल्दी drop कीजिए, और declare से पहले हर group
          जाँच लीजिए।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">शुरुआत Pure Sequence से कीजिए</h2>
        <p>
          हर सही declare के लिए कम से कम दो sequences चाहिए, और उनमें से एक pure होना ज़रूरी है: एक ही सूट के तीन या ज़्यादा
          लगातार पत्ते, बिना joker के। यह रहा एक Pure Sequence:
        </p>
        <span className="inline-flex gap-1.5">
          <PlayingCard rank="5" suit="♥" small />
          <PlayingCard rank="6" suit="♥" small />
          <PlayingCard rank="7" suit="♥" small />
        </span>
        <p>
          यह बन गया, तो हर joker और बाकी हर पत्ता आपके काम आने लगता है, और बचे हुए points कम रहते हैं। हमारी{" "}
          <Link href="/blog/pure-sequence-rummy-hindi" className="text-amber-400 underline">Pure Sequence हिंदी गाइड</Link> में
          और उदाहरण हैं, जिनमें Ace छोटा और Ace बड़ा वाले sequences भी शामिल हैं।
        </p>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Rummy जीतने के 12 टिप्स और ट्रिक्स</h2>
        {tipGroups.map((g, gi) => (
          <div key={g.title} className="space-y-3">
            <h3 className="text-xl font-semibold text-amber-300">{g.title}</h3>
            <ol className="space-y-3">
              {g.tips.map((tip, ti) => (
                <li key={tip.t} className="relative bg-slate-900/70 border border-slate-800 rounded-xl p-4 pl-14">
                  <span className="absolute left-4 top-4 w-7 h-7 rounded-full bg-amber-400 text-slate-950 font-black text-sm flex items-center justify-center">
                    {tipStart[gi] + ti + 1}
                  </span>
                  <strong className="block text-white">{tip.t}</strong>
                  <span className="text-sm">{tip.d}</span>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">उदाहरण 1: कौन सा पत्ता फेंकें?</h2>
        <p>आपने 14वाँ पत्ता उठा लिया है और अब एक फेंकना है। आपका हाथ ऐसा है:</p>
        <div className="flex flex-wrap gap-4">
          <span className="inline-flex gap-1.5">
            <PlayingCard rank="5" suit="♥" small />
            <PlayingCard rank="6" suit="♥" small />
            <PlayingCard rank="7" suit="♥" small />
          </span>
          <span className="inline-flex gap-1.5">
            <PlayingCard rank="9" suit="♠" small />
            <PlayingCard rank="10" suit="♠" small />
            <PlayingCard rank="" suit="J" small />
          </span>
          <span className="inline-flex gap-1.5">
            <PlayingCard rank="3" suit="♣" small />
            <PlayingCard rank="3" suit="♦" small />
            <PlayingCard rank="3" suit="♠" small />
          </span>
          <span className="inline-flex gap-1.5">
            <PlayingCard rank="7" suit="♣" small />
            <PlayingCard rank="8" suit="♣" small />
          </span>
          <span className="inline-flex gap-1.5">
            <PlayingCard rank="6" suit="♦" small />
            <PlayingCard rank="8" suit="♦" small />
          </span>
          <span className="inline-flex gap-1.5">
            <PlayingCard rank="K" suit="♦" small />
          </span>
        </div>
        <p>
          आपके पास पहले से एक Pure Sequence (5♥ 6♥ 7♥), एक impure sequence (9♠ 10♠ और joker, J♠ की जगह) और तीन तिक्कियों
          का set है। अधूरे groups हैं 7♣ 8♣ और 6♦ 8♦, और साथ में एक अकेला K♦।
        </p>
        <p>
          <strong className="text-white">K♦ फेंक दीजिए।</strong> यह किसी group से नहीं जुड़ता, और किसी और के declare करने पर
          10 points का होता है। 7♣ 8♣ को 6♣ या 9♣ चाहिए, और 6♦ 8♦ को सिर्फ़ 7♦, यानी दोनों पूरे होने के करीब हैं। बस एक पत्ता
          और, फिर आप declare के लिए तैयार हैं।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">उदाहरण 2: खुली गड्डी को पढ़ना</h2>
        <p>
          इसी डील में पहले, आपसे पहले वाले खिलाड़ी ने खुली गड्डी से 8♣ उठाया था। अब आपको इन दो बेकार पत्तों में से एक फेंकना
          है:
        </p>
        <span className="inline-flex gap-1.5">
          <PlayingCard rank="9" suit="♣" small />
          <PlayingCard rank="Q" suit="♥" small />
        </span>
        <p>
          <strong className="text-white">Q♥ फेंकिए, 9♣ रखिए।</strong> 8♣ उठाने से लगता है कि वह खिलाड़ी चिड़ी का sequence
          बना रहा है, और 9♣ से वह पूरा हो सकता है। वैसे भी Q♥ के points ज़्यादा हैं, तो उसे फेंकने से आपका score भी कम होता
          है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Rummy की आम गलतियाँ, जिनसे बचें</h2>
        <ul className="space-y-2 list-disc pl-6">
          {mistakes.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Practice से रफ़्तार बढ़ाइए</h2>
        <p>
          ये टिप्स आज़माने की सबसे अच्छी जगह free और practice टेबल हैं। वहाँ घड़ी के दबाव के बिना आप पत्ते जल्दी जमाना,
          near-sequences पहचानना और खुली गड्डी पढ़ना सीखते हैं। कई डील वाले formats, जैसे{" "}
          <Link href="/blog/pool-rummy-hindi" className="text-amber-400 underline">Pool Rummy</Link>, में यही आदतें आपको
          लंबे समय तक खेल में बनाए रखती हैं। Real money में खेलने से पहले अपना बजट और समय तय कर लीजिए; हमारी{" "}
          <Link href="/blog/teen-patti-master-loss-recover" className="text-amber-400 underline">bankroll और limits गाइड</Link>{" "}
          में इसका आसान तरीका है। Teen Patti भी खेलते हैं? तो{" "}
          <Link href="/blog/teen-patti-kaise-jeete" className="text-amber-400 underline">Teen Patti kaise jeete</Link> भी
          पढ़िए।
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
