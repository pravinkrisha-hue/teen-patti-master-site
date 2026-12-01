import React from "react";
import Link from "next/link";
import PlayingCard, { type Card } from "@/app/components/PlayingCard";

const faqs = [
  {
    q: "Rummy में pure sequence क्या है?",
    a: "Pure sequence एक ही suit के 3 या ज़्यादा लगातार पत्ते होते हैं, बिना joker के, जैसे 5♥ 6♥ 7♥ या 9♠ 10♠ J♠ Q♠। 13 card rummy में हर सही declare के लिए कम से कम एक pure sequence ज़रूरी है।",
  },
  {
    q: "Pure और impure sequence में क्या फ़र्क है?",
    a: "दोनों एक ही suit के लगातार पत्ते होते हैं। Pure sequence में सिर्फ़ असली पत्ते होते हैं, जबकि impure sequence में किसी गायब पत्ते की जगह wild joker या printed joker लगा होता है, जैसे 8♠ 9♠ joker J♠।",
  },
  {
    q: "क्या joker pure sequence का हिस्सा बन सकता है?",
    a: "हाँ, जब joker अपने असली पत्ते की तरह लगा हो। अगर उस deal का wild joker 5 है, तो 4♥ 5♥ 6♥ फिर भी pure sequence है, क्योंकि 5♥ अपनी ही जगह पर है।",
  },
  {
    q: "बिना pure sequence के declare करने पर क्या होता है?",
    a: "बिना pure sequence के declare करना wrong show है, और उस deal के पूरे 80 points लगते हैं। Declare से पहले देख लें कि आपका एक sequence pure है।",
  },
  {
    q: "क्या K-A-2 sequence माना जाता है?",
    a: "नहीं। Ace छोटा (A-2-3) या बड़ा (Q-K-A) दोनों हो सकता है, पर sequence घूमकर K-A-2 नहीं बन सकता।",
  },
];

const examples: { cards: Card[]; type: string; valid: boolean; why: string }[] = [
  { cards: [["5", "♥"], ["6", "♥"], ["7", "♥"]], type: "Pure sequence", valid: true, why: "लगातार 3 पत्ते, एक suit, कोई joker नहीं" },
  { cards: [["9", "♠"], ["10", "♠"], ["J", "♠"], ["Q", "♠"]], type: "Pure sequence", valid: true, why: "लगातार 4 पत्ते, एक suit, कोई joker नहीं" },
  { cards: [["Q", "♥"], ["K", "♥"], ["A", "♥"]], type: "Pure sequence (बड़ा Ace)", valid: true, why: "Ace, King के ऊपर आ सकता है" },
  { cards: [["8", "♠"], ["9", "♠"], ["", "J"], ["J", "♠"]], type: "Impure sequence", valid: true, why: "Joker ने 10♠ की जगह ली है" },
  { cards: [["7", "♣"], ["7", "♦"], ["7", "♥"]], type: "Set", valid: true, why: "एक ही नंबर, अलग-अलग suit" },
  { cards: [["5", "♥"], ["6", "♠"], ["7", "♥"]], type: "मिले-जुले suit", valid: false, why: "Sequence एक ही suit का होना चाहिए" },
  { cards: [["K", "♦"], ["A", "♦"], ["2", "♦"]], type: "घूमता हुआ (wrap-around)", valid: false, why: "Sequence K-A-2 नहीं बन सकता" },
  { cards: [["3", "♣"], ["4", "♣"], ["6", "♣"]], type: "बीच में gap, joker नहीं", valid: false, why: "5♣ गायब है और उसकी जगह कुछ नहीं" },
];

const winningHand: { label: string; cards: Card[]; note: string }[] = [
  { label: "Pure sequence", cards: [["4", "♥"], ["5", "♥"], ["6", "♥"], ["7", "♥"]], note: "4 पत्ते, कोई joker नहीं" },
  { label: "Impure sequence", cards: [["9", "♠"], ["", "J"], ["J", "♠"]], note: "3 पत्ते, 10♠ की जगह joker" },
  { label: "Set", cards: [["8", "♣"], ["8", "♦"], ["8", "♠"]], note: "3 पत्ते, तीन अलग suit" },
  { label: "Set", cards: [["Q", "♣"], ["Q", "♦"], ["Q", "♥"]], note: "3 पत्ते, तीन अलग suit" },
];

const th = "p-3 text-left text-xs text-amber-300 font-semibold";

function CardRow({ cards, id }: { cards: Card[]; id: string }) {
  return (
    <span className="inline-flex gap-1.5">
      {cards.map(([rank, suit], i) => (
        <PlayingCard key={`${id}-${i}`} rank={rank} suit={suit} small />
      ))}
    </span>
  );
}

export default function PureSequenceRummyHindi() {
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
          Rummy Mein Pure Sequence Kya Hai? नियम, उदाहरण और Pure vs Impure आसान हिंदी में
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          13 card rummy के हर जीतने वाले हाथ में एक pure sequence होना ही चाहिए। इस गाइड में पत्तों की तस्वीरों के साथ समझिए कि
          pure sequence किसे कहते हैं, यह impure sequence से कैसे अलग है, joker और Ace के नियम क्या हैं, और एक पूरा जीतने वाला
          हाथ अपने groups में कैसे बँटता है।
        </p>
        <p className="text-sm">
          Read in English:{" "}
          <Link href="/blog/pure-sequence-rummy" hrefLang="en-IN" className="text-amber-400 underline">
            Pure sequence in rummy: rules and examples
          </Link>
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">छोटा जवाब</h2>
        <p>
          <strong className="text-white">Pure sequence एक ही suit के 3 या ज़्यादा लगातार पत्ते हैं, बिना joker के</strong>, जैसे
          5♥ 6♥ 7♥। 13 card rummy में declare करने के लिए कम से कम 2 sequence चाहिए, और उनमें से कम से कम 1 pure होना
          चाहिए। बाकी पत्ते sequence या set में हो सकते हैं।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Pure sequence क्या होता है?</h2>
        <p>
          Pure sequence एक ही suit के पत्तों की लगातार लाइन है, जो सिर्फ़ असली पत्तों से बनती है। इसमें कम से कम 3 पत्ते होते हैं,
          और यह इससे लंबी भी हो सकती है। ये दोनों pure हैं:
        </p>
        <div className="flex flex-wrap gap-6">
          <CardRow id="pure-a" cards={[["5", "♥"], ["6", "♥"], ["7", "♥"]]} />
          <CardRow id="pure-b" cards={[["9", "♠"], ["10", "♠"], ["J", "♠"], ["Q", "♠"]]} />
        </div>
        <p>
          सीधी बात: एक ही suit के लगातार पत्ते, बिना joker के। Rummy के पूरे नियम जानने हैं तो हमारी{" "}
          <Link href="/blog/rummy-kaise-khele" className="text-amber-400 underline">Rummy kaise khele गाइड</Link> पढ़ें।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Pure vs impure sequence: कौन से group सही, कौन से गलत</h2>
        <p>
          <strong className="text-white">Impure sequence</strong> भी एक ही suit के लगातार पत्ते होते हैं, पर इसमें किसी गायब पत्ते
          की जगह joker (उस deal का wild joker या printed joker) लगा होता है। <strong className="text-white">Set</strong>{" "}
          एक ही नंबर के 3 या 4 पत्ते होते हैं, अलग-अलग suit के। आम groups की जाँच ऐसे होती है:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[620px]">
            <thead className="bg-slate-900/80">
              <tr><th className={th}>पत्ते</th><th className={th}>Group</th><th className={th}>सही?</th><th className={th}>क्यों</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {examples.map((e, i) => (
                <tr key={`ex-${i}`}>
                  <td className="p-3"><CardRow id={`ex-${i}`} cards={e.cards} /></td>
                  <td className="p-3 text-white">{e.type}</td>
                  <td className={`p-3 font-bold ${e.valid ? "text-emerald-400" : "text-rose-400"}`}>{e.valid ? "हाँ" : "नहीं"}</td>
                  <td className="p-3">{e.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Pure sequence ज़रूरी क्यों है</h2>
        <p>
          सही declare का नियम तय है: <strong className="text-white">कम से कम 2 sequence, जिनमें से कम से कम 1 pure</strong>, और
          बाकी हर पत्ता किसी sequence या set में। दो impure sequence और sets काफ़ी नहीं हैं, चाहे बाकी हाथ कितना भी अच्छा दिखे।
        </p>
        <p>
          बिना pure sequence के declare करना <strong className="text-white">wrong show</strong> है, जिसमें उस deal के पूरे 80
          points लगते हैं। जब कोई और पहले declare कर दे, तब भी pure sequence आपके score में मदद करता है: सही groups के पत्ते गिने
          नहीं जाते, जबकि खुले पत्ते जुड़ते हैं (A, K, Q और J 10-10 points के, नंबर वाले पत्ते अपने नंबर जितने, और joker 0 का)।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Joker और pure sequence</h2>
        <p>
          Pure sequence में joker किसी गायब पत्ते की जगह नहीं ले सकता। जैसे ही joker किसी दूसरे पत्ते की जगह लगता है, वह
          sequence impure बन जाता है। एक काम की छूट है: wild joker वाला पत्ता अगर <strong className="text-white">अपने असली पत्ते
          की तरह</strong> लगा हो, तो sequence pure ही रहता है।
        </p>
        <p>मान लीजिए उस deal का wild joker 5 है। तब भी यह sequence pure है, क्योंकि 5♥ अपनी ही जगह पर बैठा है:</p>
        <CardRow id="wild-natural" cards={[["4", "♥"], ["5", "♥"], ["6", "♥"]]} />
        <p>
          लेकिन जब joker किसी खाली जगह को भरे, जैसे 8♠ 9♠ joker J♠, तो उस group को अपना impure sequence मानिए और pure
          sequence अलग से बनाते रहिए।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Sequence में Ace के नियम</h2>
        <p>
          Ace छोटा भी हो सकता है और बड़ा भी। एक ही suit के A-2-3 और Q-K-A दोनों सही sequence हैं, और बिना joker के दोनों pure
          हैं। Sequence घूम नहीं सकता, इसलिए K-A-2 sequence नहीं है।
        </p>
        <div className="flex flex-wrap gap-6">
          <CardRow id="ace-low" cards={[["A", "♣"], ["2", "♣"], ["3", "♣"]]} />
          <CardRow id="ace-high" cards={[["Q", "♦"], ["K", "♦"], ["A", "♦"]]} />
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">उदाहरण: 13 पत्तों का पूरा जीतने वाला हाथ</h2>
        <p>
          यह हाथ declare के लिए तैयार है। इसमें 2 sequence (एक pure, एक impure) और 2 set हैं: 4 + 3 + 3 + 3 = 13 पत्ते।
          खिलाड़ी 14वाँ पत्ता फेंकता है और declare कर देता है।
        </p>
        <div className="space-y-3">
          {winningHand.map((g, i) => (
            <div key={`hand-${i}`} className="flex flex-wrap items-center gap-4 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
              <strong className="text-white w-36">{g.label}</strong>
              <CardRow id={`hand-${i}`} cards={g.cards} />
              <span className="text-sm text-slate-400">{g.note}</span>
            </div>
          ))}
        </div>
        <p>
          इस हाथ से 4♥ से 7♥ वाली लाइन हटा दीजिए, तो बाकी सारे groups ठीक होने पर भी यह declare नहीं हो सकता। इसीलिए pure
          sequence सबसे पहले आता है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Pure sequence जल्दी कैसे बनाएँ</h2>
        <ol className="space-y-2 list-decimal pl-6">
          <li><strong className="text-white">पत्ते मिलते ही suit के हिसाब से जमाइए।</strong> एक suit के दो जुड़े पत्ते देखिए, जैसे 6♠ 7♠, या एक gap वाली जोड़ी, जैसे 6♠ 8♠।</li>
          <li><strong className="text-white">दोनों तरफ़ खुली जोड़ी को चुनिए।</strong> 6♠ 7♠ एक 5♠ या 8♠ से पूरी हो सकती है, यानी इसके पूरा होने के दो रास्ते हैं।</li>
          <li><strong className="text-white">बीच के पत्ते रखिए।</strong> 5, 6 और 7, Ace और King के मुकाबले ज़्यादा sequence में फिट होते हैं।</li>
          <li><strong className="text-white">Joker को impure sequence और sets के लिए बचाइए।</strong> Pure sequence असली पत्तों से बनाइए।</li>
          <li><strong className="text-white">खुली गड्डी पर नज़र रखिए।</strong> जिस पत्ते की आपको ज़रूरत है, वह शायद ऊपर ही पड़ा हो।</li>
          <li><strong className="text-white">Declare से पहले जाँचिए।</strong> पक्का कर लीजिए कि एक group pure है और हर पत्ता अपनी जगह पर है।</li>
        </ol>
        <p>
          और strategy हमारी <Link href="/blog/how-to-win-rummy-hindi" className="text-amber-400 underline">rummy जीतने के टिप्स (हिंदी)</Link>{" "}
          में है। Sequence का यही नियम हर format में चलता है, जिसमें{" "}
          <Link href="/blog/pool-rummy-hindi" className="text-amber-400 underline">Pool Rummy</Link> भी शामिल है। 3 पत्तों वाला तेज़
          खेल भी आज़माना है? <Link href="/blog/teen-patti-master-kaise-khele" className="text-amber-400 underline">Teen Patti kaise khele</Link>{" "}
          पढ़ें। अलग-अलग ऐप्स में छोटी बारीकियाँ अलग हो सकती हैं, इसलिए table की rules screen एक बार देख लें और शुरुआत free tables
          पर practice से करें। सारी हिंदी गाइड एक जगह हमारे <Link href="/hi" className="text-amber-400 underline">हिंदी पेज</Link> पर हैं।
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
