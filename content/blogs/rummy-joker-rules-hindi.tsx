import React from "react";
import Link from "next/link";
import PlayingCard, { type Card } from "@/app/components/PlayingCard";

const faqs = [
  {
    q: "Wild joker क्या है?",
    a: "Wild joker, हर deal की शुरुआत में random तरीके से निकाले गए पत्ते का rank है। उस deal में उस rank के सारे पत्ते wild होते हैं, चारों suit में।",
  },
  {
    q: "Wild joker और printed joker में क्या फ़र्क है?",
    a: "Wild joker एक rank है जो deal के लिए wild बनता है। Printed joker deck में छपा हुआ joker card है। दोनों impure sequence और set में काम आते हैं, पर pure sequence पूरा नहीं कर सकते।",
  },
  {
    q: "क्या joker से pure sequence बन सकती है?",
    a: "नहीं, joker से pure sequence पूरी नहीं होती। Wild rank का पत्ता pure sequence में तभी रहता है जब वह अपनी ही जगह पर natural card हो, जैसे wild rank 5 होने पर 4♥ 5♥ 6♥।",
  },
  {
    q: "Joker के कितने points होते हैं?",
    a: "हर joker 0 points का होता है, चाहे wild हो या printed। बाकी ungrouped पत्ते अपने points से गिने जाते हैं, और deal जीतने वाले के 0 points होते हैं।",
  },
  {
    q: "क्या joker set में लग सकता है?",
    a: "हाँ। Q♣ Q♦ और एक joker मिलकर set बना सकते हैं, जहाँ joker तीसरे suit के Queen की जगह है। Table की rules screen पर कोई extra नियम हो तो वह भी देख लें।",
  },
];

const jokerTypes: [string, string, string][] = [
  ["Wild joker", "Deal की शुरुआत में चुना गया rank। उस rank के सारे पत्ते wild होते हैं।", "Impure sequence और set में। Pure sequence पूरा करने में नहीं।"],
  ["Printed joker", "Deck में छपा हुआ joker card।", "Impure sequence और set में। Pure sequence पूरा करने में नहीं।"],
];

const groups: { cards: Card[]; group: string; valid: boolean; why: string }[] = [
  { cards: [["8", "♠"], ["9", "♠"], ["", "J"], ["J", "♠"]], group: "Impure sequence", valid: true, why: "Joker, 10♠ की जगह है" },
  { cards: [["Q", "♣"], ["Q", "♦"], ["", "J"]], group: "Set", valid: true, why: "Joker, तीसरे suit के Queen की जगह है" },
  { cards: [["4", "♥"], ["5", "♥"], ["6", "♥"]], group: "Pure sequence (wild rank 5)", valid: true, why: "5♥ wild है, पर अपनी ही जगह पर natural card है, इसलिए run pure रहता है" },
  { cards: [["5", "♥"], ["6", "♥"], ["", "J"]], group: "Pure sequence", valid: false, why: "Joker, 4♥ या 7♥ की जगह लेता है, इसलिए run impure है, pure नहीं" },
  { cards: [["5", "♥"], ["6", "♠"], ["", "J"]], group: "अलग suit", valid: false, why: "दोनों natural पत्ते अलग suit के हैं, इसलिए एक joker से run नहीं बनता" },
];

const tips = [
  "पहले pure sequence natural पत्तों से बनाएँ। Joker उसे पूरा नहीं कर सकता।",
  "Joker को impure sequence और set के लिए बचाकर रखें, जैसे 8♠ 9♠ joker J♠।",
  "Wild rank के पत्ते देखें। 4♥ 5♥ 6♥ में 5♥ अपनी जगह पर फिट है, तो उस run में joker बचाया जा सकता है।",
  "Table की rules screen देखें कि उसमें कितने printed joker हैं, क्योंकि हर app में नियम थोड़े अलग हो सकते हैं।",
  "Declare से पहले जाँच लें: एक pure sequence हो और हर पत्ता किसी valid group में हो।",
];

const th = "p-3 text-left text-xs text-amber-300 font-semibold";

const CardRow = ({ cards, id }: { cards: Card[]; id: string }) => (
  <span className="inline-flex flex-wrap gap-1.5">
    {cards.map(([rank, suit], i) => (
      <PlayingCard key={`${id}-${i}`} rank={rank} suit={suit} small />
    ))}
  </span>
);

export default function RummyJokerRulesHindi() {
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
          Rummy joker नियम • हिंदी गाइड
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          Rummy Mein Joker Ke Niyam: Wild Joker, Printed Joker aur Sahi Groups Aasan Hindi Mein
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          Joker, 13 card rummy का सबसे लचीला पत्ता है, लेकिन उसके इस्तेमाल के साफ़ नियम हैं। इस गाइड में आप समझेंगे कि दो तरह
          के joker कौन से हैं, हर deal में wild joker कैसे चुना जाता है, joker कहाँ लग सकता है और कहाँ नहीं, और joker के
          points कैसे गिने जाते हैं। हर table में पत्तों की तस्वीरों के साथ group जाँचा गया है।
        </p>
        <p className="text-sm">
          Read in English:{" "}
          <Link href="/blog/rummy-joker-rules" hrefLang="en-IN" className="text-amber-400 underline">
            Rummy joker rules: wild vs printed joker
          </Link>
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">छोटा जवाब</h2>
        <p>
          13 card rummy में दो तरह के joker होते हैं। <strong className="text-white">Wild joker</strong> हर deal की शुरुआत में
          चुना गया एक rank है, और उस rank के सारे पत्ते wild बन जाते हैं। <strong className="text-white">Printed joker</strong>{" "}
          deck में छपा हुआ joker card है। दोनों impure sequence या set में किसी खाली पत्ते की जगह ले सकते हैं, लेकिन{" "}
          <strong className="text-white">कोई भी pure sequence पूरा नहीं कर सकता</strong>। हर joker 0 points का होता है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Wild joker और printed joker में फ़र्क</h2>
        <p>
          Rummy में दो तरह के joker चलते हैं, और दोनों wild की तरह काम करते हैं। फ़र्क सिर्फ़ इतना है कि वे आते कहाँ से हैं।
          अगर 13 card rummy नया है, तो पहले{" "}
          <Link href="/blog/rummy-kaise-khele" className="text-amber-400 underline">Rummy kaise khele? 13 card rummy के नियम</Link>{" "}
          पढ़ लें।
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[560px]">
            <thead className="bg-slate-900/80">
              <tr><th className={th}>प्रकार</th><th className={th}>यह क्या है</th><th className={th}>कहाँ इस्तेमाल होता है</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {jokerTypes.map(([t, w, u]) => (
                <tr key={t}>
                  <td className="p-3 font-semibold text-white">{t}</td>
                  <td className="p-3">{w}</td>
                  <td className="p-3">{u}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Group बनाते समय दोनों एक जैसे ही काम आते हैं। कितने printed joker deck में हैं, यह हर app में अलग हो सकता है, इसलिए
          table की rules screen देख लें।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Wild joker कैसे चुना जाता है</h2>
        <p>
          हर deal की शुरुआत में एक पत्ता random तरीके से निकाला जाता है और सीधा (face up) रखा जाता है। उसका rank उस deal का
          wild joker बन जाता है। Suit मायने नहीं रखता, इसलिए उस rank के चारों suit के पत्ते wild होते हैं।
        </p>
        <p>
          मान लीजिए खुला पत्ता 9♣ है। तो इस deal में हर 9 wild है: 9♠, 9♥, 9♦ और 9♣। अगला deal शुरू होने पर नया पत्ता
          निकाला जाता है।
        </p>
        <CardRow id="wild-draw" cards={[["9", "♣"]]} />
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Joker कहाँ लगता है और कहाँ नहीं</h2>
        <p>
          Joker impure sequence में या set में किसी भी पत्ते की जगह ले सकता है। Pure sequence को joker से पूरा नहीं किया जा
          सकता। नीचे की table में आम मामले दिए गए हैं, जिन्हें declare के समय की तरह जाँचा गया है:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[680px]">
            <thead className="bg-slate-900/80">
              <tr><th className={th}>पत्ते</th><th className={th}>Group</th><th className={th}>Valid?</th><th className={th}>कारण</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {groups.map((g, i) => (
                <tr key={`g-${i}`}>
                  <td className="p-3"><CardRow id={`g-${i}`} cards={g.cards} /></td>
                  <td className="p-3 text-white">{g.group}</td>
                  <td className={`p-3 font-bold ${g.valid ? "text-emerald-400" : "text-rose-400"}`}>{g.valid ? "हाँ" : "नहीं"}</td>
                  <td className="p-3">{g.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          एक बात याद रखें: joker वहीं लगता है जहाँ कोई खाली जगह भरनी हो, pure sequence को छोड़कर। अगर natural पत्ते पहले से pure
          sequence बना रहे हैं, तो वहाँ joker की ज़रूरत ही नहीं है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Wild joker जो अपना ही natural card है</h2>
        <p>
          Wild joker को किसी run में उसके अपने natural card की तरह भी इस्तेमाल किया जा सकता है। अगर wild rank 5 है, तो
          4♥ 5♥ 6♥ अब भी pure sequence है, क्योंकि 5♥ अपनी जगह पर बैठा है। वह किसी खाली जगह को भरने वाला joker नहीं है, इसलिए
          run pure रहता है।
        </p>
        <CardRow id="natural-wild" cards={[["4", "♥"], ["5", "♥"], ["6", "♥"]]} />
        <p>
          उल्टी स्थिति पर भी ध्यान रखें। 4♥ 5♥ 6♥ के बाद अगर joker को 7♥ की जगह रखा जाए, तो वह खाली जगह भर रहा है और run
          impure हो जाता है। फ़र्क इसी में है कि wild पत्ता अपनी जगह पर है या किसी और की जगह भर रहा है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Joker के 0 points</h2>
        <p>
          Joker, चाहे wild हो या printed, 0 points का होता है। बाकी ungrouped पत्ते सामान्य points से गिने जाते हैं: A, K, Q और
          J 10-10 points के, और नंबर वाले पत्ते अपने नंबर जितने। Deal जीतने वाले के 0 points होते हैं।
        </p>
        <p>
          हाथ में बचा joker score में कुछ नहीं जोड़ता, लेकिन declare करने के लिए उसे भी किसी group में होना चाहिए, क्योंकि valid
          declare में 13 के 13 पत्ते sequence और set में होते हैं। Points का पूरा हिसाब हमारी{" "}
          <Link href="/blog/rummy-points-calculation-hindi" className="text-amber-400 underline">rummy points का हिसाब (हिंदी गाइड)</Link>{" "}
          में है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Joker इस्तेमाल करने की tips</h2>
        <ol className="space-y-2 list-decimal pl-6">
          {tips.map((t, i) => (
            <li key={`tip-${i}`}>{t}</li>
          ))}
        </ol>
        <p>
          Sequence के पूरे नियम के लिए हमारी{" "}
          <Link href="/blog/pure-sequence-rummy-hindi" className="text-amber-400 underline">pure sequence की हिंदी गाइड</Link>{" "}
          पढ़ें, और strategy के लिए{" "}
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
