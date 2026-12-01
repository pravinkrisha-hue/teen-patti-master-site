import React from "react";
import Link from "next/link";
import DeeperSections from "./deeperSections";
import PlayingCard from "@/app/components/PlayingCard";

type Suit = "♠" | "♥" | "♦" | "♣";

const faqs = [
  {
    q: "999 Teen Patti क्या है?",
    a: "999 Teen Patti एक variation है जिसमें हर खिलाड़ी अपने तीन पत्तों को इस तरह जमाता है कि 999 के सबसे करीब वाला 3 अंकों का नंबर बने। Show पर जिसका नंबर 999 के सबसे पास हो, वही जीतता है। Betting, Blind और Seen खेल classic Teen Patti जैसा ही रहता है।",
  },
  {
    q: "999 variation में पत्तों की value क्या होती है?",
    a: "Ace की value 1 है, 2 से 9 तक के पत्तों की value उनके नंबर जितनी है, और 10, J, Q और K की value 0 है। Suit का कोई रोल नहीं होता।",
  },
  {
    q: "999 Teen Patti में सबसे अच्छा हाथ कौन सा है?",
    a: "सबसे अच्छा हाथ किसी भी suit का 9-9-9 है, क्योंकि इससे ठीक 999 बनता है। सबसे छोटा नंबर 000 है, जैसे Q-J-10 या 10, J, Q और K में से कोई भी तीन पत्ते।",
  },
  {
    q: "Teen Patti 999 kaise khele?",
    a: "अपने तीनों पत्ते देखें और हर पत्ते को एक अंक में बदलें (A = 1, 2 से 9 = पत्ते का नंबर, 10/J/Q/K = 0)। फिर सबसे बड़ा अंक पहले, उससे छोटा दूसरे और सबसे छोटा आख़िर में रखें। यही नंबर आपका हाथ है। Show पर सबसे बड़ा नंबर जीतता है।",
  },
  {
    q: "क्या 999 Teen Patti में Trail अपने-आप जीत जाता है?",
    a: "नहीं। यहाँ सिर्फ़ नंबर गिना जाता है। 8 का Trail 888 बनाता है, इसलिए वह A-K-9 से हार जाता है, जो 910 बनाता है। 9 का Trail अब भी सबसे अच्छा हाथ है, क्योंकि उससे 999 बनता है।",
  },
];

const values = [
  ["A (Ace)", "1"],
  ["2, 3, 4, 5, 6, 7, 8, 9", "पत्ते के नंबर जितनी (2 = 2 … 9 = 9)"],
  ["10, J, Q, K", "0"],
];

const showdown: { cards: [string, Suit][]; num: string; note: string }[] = [
  { cards: [["9", "♠"], ["9", "♥"], ["9", "♦"]], num: "999", note: "सबसे अच्छा हाथ" },
  { cards: [["9", "♣"], ["8", "♥"], ["K", "♠"]], num: "980", note: "पहले 9, फिर 8, फिर K यानी 0" },
  { cards: [["9", "♥"], ["7", "♦"], ["7", "♣"]], num: "977", note: "दो 7 होने पर भी पहला अंक 9 ही बड़ा फ़र्क डालता है" },
  { cards: [["9", "♠"], ["A", "♥"], ["K", "♣"]], num: "910", note: "A-K-9 को 9-A-K की तरह जमाया" },
  { cards: [["8", "♠"], ["8", "♥"], ["8", "♦"]], num: "888", note: "Trail है, पर यहाँ सिर्फ़ 888" },
  { cards: [["Q", "♥"], ["J", "♠"], ["10", "♦"]], num: "000", note: "सबसे छोटा हाथ" },
];

function Hand({ cards }: { cards: [string, Suit][] }) {
  return (
    <span className="inline-flex gap-1.5">
      {cards.map(([r, s], i) => (
        <PlayingCard key={`${r}${s}${i}`} rank={r} suit={s} small />
      ))}
    </span>
  );
}

export default function NineNineNineTeenPattiHindi() {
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
          999 नियम • हिंदी गाइड
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          999 Teen Patti Kaise Khele? पत्तों की value, नियम और उदाहरण आसान हिंदी में
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          999 Teen Patti में आम hand ranking को एक तरफ़ रख दीजिए, यहाँ असली खेल नंबरों का है। आपके तीन पत्ते मिलकर 3 अंकों का
          एक नंबर बनाते हैं, और जिसका नंबर 999 के सबसे करीब हो, वही जीतता है। इस गाइड में पत्तों की value, तीन आसान steps में
          अपना नंबर बनाने का तरीका और असली उदाहरण हाथों वाली showdown table है।
        </p>
        <p className="text-sm">
          Read in English:{" "}
          <Link href="/blog/999-teen-patti" hrefLang="en-IN" className="text-amber-400 underline">
            999 Teen Patti variation rules
          </Link>
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">छोटा जवाब</h2>
        <p>
          999 Teen Patti में आप अपने तीन पत्तों को जमाकर 999 के सबसे करीब वाला 3 अंकों का नंबर बनाते हैं।{" "}
          <strong className="text-white">Ace = 1, 2 से 9 = पत्ते का नंबर, और 10, J, Q, K = 0</strong>, और suit से कोई फ़र्क
          नहीं पड़ता। सबसे बड़ा अंक सबसे पहले रखें: सबसे बड़ा नंबर जीतता है, और 9-9-9 सबसे अच्छा हाथ है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">999 Teen Patti क्या है?</h2>
        <p>
          999 लोकप्रिय{" "}
          <Link href="/blog/teen-patti-variations-hindi" className="text-amber-400 underline">Teen Patti variations</Link> में
          से एक है। हर खिलाड़ी को अब भी तीन पत्ते ही मिलते हैं, पर Show पर कोई Trail, Sequence या Colour की तुलना नहीं करता।
          इसकी जगह हर खिलाड़ी अपने पत्तों को अंकों की तरह पढ़ता है और 3 अंकों का नंबर बनाता है। जिसका नंबर 999 के सबसे करीब
          हो, pot उसी का।
        </p>
        <p>
          कोई भी नंबर 999 से ऊपर नहीं जा सकता, इसलिए &quot;999 के सबसे करीब&quot; का सीधा मतलब है सबसे बड़ा नंबर जो आप बना सकें।
          सबसे अच्छा हाथ है <strong className="text-white">किसी भी suit का 9-9-9</strong>।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">999 variation में पत्तों की value</h2>
        <p>हर पत्ता एक अंक बन जाता है। Suit का यहाँ कोई काम नहीं।</p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-sm min-w-[420px]">
            <thead className="bg-slate-900 text-amber-300">
              <tr><th className="p-3">पत्ता</th><th className="p-3">Value (अंक)</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {values.map(([c, v]) => (
                <tr key={c}><td className="p-3 font-semibold text-white">{c}</td><td className="p-3">{v}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">3 steps में अपना हाथ कैसे पढ़ें</h2>
        <ol className="space-y-3 list-decimal pl-6">
          <li><strong className="text-white">हर पत्ते को अंक में बदलें</strong>, ऊपर वाली table की मदद से। A-K-9 से 1, 0 और 9 मिलते हैं।</li>
          <li><strong className="text-white">अंकों को बड़े से छोटे के क्रम में रखें।</strong> पहले 9, फिर 1, फिर 0।</li>
          <li><strong className="text-white">इन्हें एक नंबर की तरह पढ़ें।</strong> 9-A-K बन गया 910। यही आपका हाथ है।</li>
        </ol>
        <p className="flex flex-wrap items-center gap-3">
          <Hand cards={[["9", "♠"], ["A", "♥"], ["K", "♣"]]} />
          <span>= <strong className="text-white">910</strong></span>
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">उदाहरण और showdown table</h2>
        <p>
          नीचे छह हाथ सबसे अच्छे से सबसे कमज़ोर के क्रम में दिए गए हैं। हर नंबर ऊपर के तीन steps से ही बना है।
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-sm min-w-[520px]">
            <thead className="bg-slate-900 text-amber-300">
              <tr><th className="p-3">Rank</th><th className="p-3">हाथ</th><th className="p-3">नंबर</th><th className="p-3">नोट</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {showdown.map((h, i) => (
                <tr key={h.num}>
                  <td className="p-3 font-semibold text-white">{i + 1}</td>
                  <td className="p-3"><Hand cards={h.cards} /></td>
                  <td className="p-3 font-bold text-amber-300">{h.num}</td>
                  <td className="p-3">{h.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          तीन खिलाड़ियों का एक छोटा Show देखिए: एक के पास A-A-A (111) है, दूसरे के पास 8-8-8 (888) और तीसरे के पास A-K-9
          (910)। जीत A-K-9 की होती है, क्योंकि 910 ही 999 के सबसे करीब है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">999 classic hand ranking से कैसे अलग है</h2>
        <p>
          Classic Teen Patti में 8 का Trail सबसे ऊपर वाले हाथों में गिना जाता है। 999 में वही तीन 8 सिर्फ़ 888 बनाते हैं और
          साधारण दिखने वाले A-K-9 से हार जाते हैं। तस्वीर वाले पत्तों का मतलब भी बदल जाता है: K, Q और J की value 0 है, इसलिए
          Q-J-10 से 000 बनता है, जो सबसे छोटा हाथ है।
        </p>
        <p>
          सामान्य hand order से तुलना करनी हो तो हमारी{" "}
          <Link href="/blog/teen-patti-sequence-list" className="text-amber-400 underline">Teen Patti sequence list</Link> देखें।
          Ranking में दूसरे twist के लिए{" "}
          <Link href="/blog/muflis-teen-patti-hindi" className="text-amber-400 underline">Muflis Teen Patti</Link> पढ़ें, जहाँ
          सबसे छोटा हाथ जीतता है, और{" "}
          <Link href="/blog/ak47-teen-patti-hindi" className="text-amber-400 underline">AK47 Teen Patti</Link>, जहाँ कुछ पत्ते
          joker बन जाते हैं।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Betting classic Teen Patti जैसी ही है</h2>
        <p>
          बदलता सिर्फ़ हाथों की तुलना का तरीका है। Boot amount, Blind और Seen खेल, Chaal और Show सब classic नियमों से ही चलते
          हैं। हर चाल का तरीका हमारी{" "}
          <Link href="/blog/teen-patti-master-kaise-khele" className="text-amber-400 underline">Teen Patti Master kaise khele गाइड</Link>{" "}
          में समझाया गया है।
        </p>
        <p>
          Tie किस तरह तय होगा, ऐसी छोटी बारीकियाँ अलग-अलग ऐप में थोड़ी अलग हो सकती हैं। खेलने से पहले अपनी table की rules
          screen खोलकर पूरा setup देख लें।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">999 खेलने के टिप्स</h2>
        <ul className="space-y-2 list-disc pl-6">
          <li><strong className="text-white">सबसे पहले अपना पहला अंक देखें।</strong> हाथ में एक 9 होते ही आपका नंबर सीधे 900 के ऊपर पहुँच जाता है।</li>
          <li><strong className="text-white">पुरानी ranking भूल जाइए।</strong> हाथ को उसके नंबर से परखें, इससे नहीं कि वह Trail है या Sequence।</li>
          <li><strong className="text-white">याद रखें कि तस्वीर वाले पत्ते और 10 शून्य हैं।</strong> ये सिर्फ़ आख़िरी अंकों के तौर पर काम आते हैं।</li>
          <li><strong className="text-white">पहले free tables पर practice करें</strong>, जब तक अपना नंबर पढ़ना आदत न बन जाए।</li>
        </ul>
      </section>

      <DeeperSections slug="999-teen-patti-hindi" />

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
