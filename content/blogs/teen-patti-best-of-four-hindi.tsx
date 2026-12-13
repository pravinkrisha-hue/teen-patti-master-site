import React from "react";
import Link from "next/link";
import DeeperSections from "./deeperSections";
import PlayingCard from "@/app/components/PlayingCard";

const faqs = [
  {
    q: "Teen Patti Best of Four क्या है?",
    a: "Best of Four, जिसे 4 Card Teen Patti भी कहते हैं, एक ऐसा variation है जिसमें हर खिलाड़ी को तीन की जगह चार पत्ते मिलते हैं। आप इनमें से सबसे अच्छे तीन पत्तों से खेलते हैं और चौथा पत्ता गिना नहीं जाता।",
  },
  {
    q: "चार पत्तों से तीन पत्तों के कितने हाथ बन सकते हैं?",
    a: "ठीक चार। अपने चारों पत्तों में से एक-एक करके हर पत्ता हटाइए, तो तीन पत्तों की चार अलग जोड़ियाँ बनती हैं। दाँव लगाने से पहले चारों देख लें।",
  },
  {
    q: "क्या 4 Card Teen Patti में hand ranking अलग होती है?",
    a: "नहीं। Classic order ही चलता है: Trail, Pure Sequence, Sequence, Colour, Pair, High Card। बदलती है तो बस यह बात कि आपको कितने पत्ते मिलते हैं।",
  },
  {
    q: "क्या Blind, Seen, Side Show और Show वैसे ही चलते हैं?",
    a: "हाँ। Betting, Blind या Seen खेलना, Side Show माँगना और Show करना, सब classic Teen Patti जैसा ही है।",
  },
  {
    q: "क्या Best of Four में हाथ ज़्यादा मज़बूत होते हैं?",
    a: "हाँ। सभी 270,725 चार-पत्ती हाथ गिनने पर 54.3% Pair या बेहतर बनाते हैं (classic में 25.6%), 10.73% Sequence (classic में 3.26%) और 0.93% Trail (classic में 0.24%)।",
  },
];

const steps = [
  ["पहले Trail और Pure Sequence देखें", "जाँचें कि कहीं आपके कोई तीन पत्ते एक ही नंबर के तो नहीं, या एक ही suit में लगातार क्रम में तो नहीं।"],
  ["फिर Sequence और Colour देखें", "किसी भी suit में लगातार तीन पत्ते ढूँढें, फिर एक ही suit के तीन पत्ते।"],
  ["आख़िर में Pair या High Card चुनें", "ऊपर का कुछ न बने तो अपना सबसे अच्छा Pair रखें, या अपने तीन सबसे बड़े पत्ते।"],
];

type C = [string, "♠" | "♥" | "♦" | "♣"];

const examples: { id: string; title: string; cards: C[]; combos: string[]; best: string }[] = [
  {
    id: "ex-sequence",
    title: "छिपा हुआ Sequence",
    cards: [["7", "♠"], ["8", "♥"], ["9", "♣"], ["9", "♦"]],
    combos: [
      "8-9-9: 9 का Pair",
      "7-9-9: 9 का Pair",
      "7♠ 8♥ 9♦: Sequence",
      "7♠ 8♥ 9♣: Sequence",
    ],
    best: "7-8-9 से खेलें। 9 का Pair पहले नज़र में आता है, पर Sequence, Pair से ऊपर है।",
  },
  {
    id: "ex-colour",
    title: "King के Pair से ऊपर Colour",
    cards: [["K", "♥"], ["9", "♥"], ["4", "♥"], ["K", "♣"]],
    combos: [
      "9♥ 4♥ K♣: High Card (King)",
      "K♥ 4♥ K♣: King का Pair",
      "K♥ 9♥ K♣: King का Pair",
      "K♥ 9♥ 4♥: Colour",
    ],
    best: "K♥ 9♥ 4♥ से खेलें। Colour की ranking Pair से ऊपर है, चाहे वह King का Pair ही क्यों न हो।",
  },
  {
    id: "ex-pure",
    title: "सादे Sequence से ऊपर Pure Sequence",
    cards: [["10", "♦"], ["J", "♦"], ["Q", "♦"], ["Q", "♠"]],
    combos: [
      "J♦ Q♦ Q♠: Queen का Pair",
      "10♦ Q♦ Q♠: Queen का Pair",
      "10♦ J♦ Q♠: Sequence",
      "10♦ J♦ Q♦: Pure Sequence",
    ],
    best: "10♦ J♦ Q♦ से खेलें। तीनों पत्ते एक ही suit के हैं, इसलिए यह Pure Sequence है, जो सिर्फ़ Trail से नीचे आता है।",
  },
  {
    id: "ex-high",
    title: "कोई combination नहीं, तो सबसे बड़े पत्ते रखें",
    cards: [["A", "♣"], ["9", "♦"], ["5", "♥"], ["2", "♠"]],
    combos: [
      "9-5-2: High Card (9)",
      "A-5-2: High Card (Ace)",
      "A-9-2: High Card (Ace)",
      "A-9-5: High Card (Ace)",
    ],
    best: "A-9-5 से खेलें। जब न Pair हो, न Sequence, न Colour, तो सबसे छोटा पत्ता छोड़ दें और तीन सबसे बड़े पत्ते रखें।",
  },
];

export default function TeenPattiBestOfFourHindi() {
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
          4 Card नियम • हिंदी गाइड
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          4 Card Teen Patti (Best of Four) Kaise Khele? नियम और उदाहरण आसान हिंदी में
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          Best of Four में आपको एक पत्ता extra मिलता है, और यही एक पत्ता हाथ पढ़ने का तरीका बदल देता है। यहाँ 4 Card Teen
          Patti के नियम हैं, अपने सबसे अच्छे तीन पत्ते चुनने का आसान 3-step तरीका है, और ऐसे उदाहरण हैं जिन्हें आप ख़ुद जाँच
          सकते हैं।
        </p>
        <p className="text-sm">
          Read in English:{" "}
          <Link href="/blog/teen-patti-best-of-four" hrefLang="en-IN" className="text-amber-400 underline">
            Teen Patti Best of Four rules
          </Link>
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">छोटा जवाब</h2>
        <p>
          Teen Patti Best of Four में हर खिलाड़ी को <strong className="text-white">चार पत्ते मिलते हैं और वह सबसे अच्छे तीन से
          खेलता है</strong>; चौथा पत्ता गिना नहीं जाता। Hand ranking, Blind और Seen, Side Show और Show सब classic Teen Patti जैसे
          ही हैं। असली हुनर सही तीन पत्ते चुनना है, इसलिए दाँव लगाने से पहले चारों संभव जोड़ियाँ देख लें। चार पत्तों के साथ{" "}
          <strong className="text-white">54.3% हाथ Pair या बेहतर</strong> बनते हैं, जबकि classic में 25.6%, और Trail लगभग 108
          हाथों में एक बार (0.93%) आता है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">4 Card Teen Patti क्या है?</h2>
        <p>
          4 Card Teen Patti लोकप्रिय{" "}
          <Link href="/blog/teen-patti-variations-hindi" className="text-amber-400 underline">Teen Patti variations</Link> में से
          एक है। Dealer हर खिलाड़ी को तीन की जगह चार पत्ते देता है। हाथों की तुलना के समय हर खिलाड़ी सिर्फ़ अपने सबसे अच्छे तीन
          पत्ते इस्तेमाल करता है, और बचा हुआ पत्ता किसी काम का नहीं होता।
        </p>
        <p>
          बाकी सब जाना-पहचाना है। हाथों की ranking classic order में ही चलती है:{" "}
          <strong className="text-white">Trail, Pure Sequence, Sequence, Colour, Pair, High Card</strong>। एक बार दोहराना हो तो
          हमारी <Link href="/blog/teen-patti-sequence-list" className="text-amber-400 underline">Teen Patti sequence list</Link>{" "}
          में हर हाथ और हर sequence क्रम से दिया गया है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">3 steps में अपने best तीन पत्ते कैसे चुनें</h2>
        <p>
          चार पत्तों से ठीक चार तीन-पत्ती हाथ बनते हैं: हर पत्ते को एक बार हटाकर देखिए। Ranking में ऊपर से नीचे की ओर चलें, ताकि
          आपके पत्तों में छिपा कोई मज़बूत हाथ छूट न जाए।
        </p>
        <ol className="space-y-3 list-decimal pl-6">
          {steps.map(([t, d]) => (
            <li key={t}>
              <strong className="text-white">{t}।</strong> {d}
            </li>
          ))}
        </ol>
        <p>
          सबसे आम चूक यह है कि Pair दिखते ही रुक जाना। उसके ठीक बगल में Sequence या Colour भी हो सकता है, जैसा नीचे के उदाहरण
          दिखाते हैं।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">हल किए हुए उदाहरण</h2>
        <div className="space-y-4">
          {examples.map((ex) => (
            <div key={ex.id} className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 space-y-3">
              <h3 className="text-lg font-semibold text-white">{ex.title}</h3>
              <span className="inline-flex gap-1.5">
                {ex.cards.map(([r, s]) => (
                  <PlayingCard key={`${ex.id}-${r}${s}`} rank={r} suit={s} small />
                ))}
              </span>
              <ul className="list-disc pl-6 text-sm space-y-1">
                {ex.combos.map((c) => (
                  <li key={`${ex.id}-${c}`}>{c}</li>
                ))}
              </ul>
              <p>
                <strong className="text-amber-300">Best तीन:</strong> {ex.best}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Classic के मुकाबले हाथ की ताकत कैसे बदलती है</h2>
        <p>
          Extra पत्ते से हर खिलाड़ी को अच्छा हाथ बनाने के ज़्यादा रास्ते मिलते हैं, इसलिए classic Teen Patti के मुकाबले हाथ औसतन
          ज़्यादा मज़बूत होते हैं। जो हाथ तीन पत्तों के खेल में बड़ा लगता है, वह यहाँ table के बीच के स्तर के करीब हो सकता है।
        </p>
        <p>
          असल खेल में इसका मतलब है अपने हाथ को इस हिसाब से परखना कि बाकी खिलाड़ियों के पास क्या होने की संभावना है। Table पर सबके
          पास यही extra चुनाव है, इसलिए Sequence, Colour या उससे ऊपर का हाथ अकेले Pair से ज़्यादा वज़न रखता है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Betting classic जैसी ही चलती है</h2>
        <p>
          आप Blind या Seen खेल सकते हैं, raise कर सकते हैं, Side Show माँग सकते हैं या Show कर सकते हैं, बिल्कुल सामान्य खेल की
          तरह। फ़र्क सिर्फ़ उस सोच में है जो पत्ते देखने के बाद करनी होती है। Betting का पूरा flow step by step हमारी{" "}
          <Link href="/blog/teen-patti-master-kaise-khele" className="text-amber-400 underline">Teen Patti Master kaise khele गाइड</Link>{" "}
          में समझाया गया है।
        </p>
        <p>
          Tie-break जैसी छोटी बारीकियाँ ऐप के हिसाब से अलग हो सकती हैं, इसलिए पहला हाथ खेलने से पहले table की rules screen एक
          बार खोलकर देख लें।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Best of Four अच्छे से खेलने के टिप्स</h2>
        <ul className="space-y-2 list-disc pl-6">
          <li><strong className="text-white">हर बार चारों जोड़ियाँ जाँचें,</strong> तब भी जब कोई एक साफ़ दिख रही हो।</li>
          <li><strong className="text-white">Ranking के क्रम में पढ़ें:</strong> Trail, Pure Sequence, Sequence, Colour, Pair, High Card।</li>
          <li><strong className="text-white">छिपे हुए run ढूँढें।</strong> Pair के बगल में अक्सर Sequence होता है, जैसा 7-8-9-9 वाले उदाहरण में।</li>
          <li><strong className="text-white">पहले free tables पर practice करें,</strong> जब तक best तीन पत्ते चुनना जल्दी और आसान न लगने लगे।</li>
          <li>
            <strong className="text-white">दूसरे formats भी आज़माएँ,</strong> जैसे{" "}
            <Link href="/blog/muflis-teen-patti-hindi" className="text-amber-400 underline">Muflis Teen Patti</Link>, जिसमें सबसे छोटा हाथ जीतता है।
          </li>
        </ul>
        <p>
          और tips चाहिए तो हमारी{" "}
          <Link href="/blog/teen-patti-kaise-jeete" className="text-amber-400 underline">Teen Patti kaise jeete</Link> गाइड पढ़ें।
        </p>
      </section>

      <DeeperSections slug="teen-patti-best-of-four-hindi" />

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
