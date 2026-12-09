import React from "react";
import Link from "next/link";
import DeeperSections from "./deeperSections";
import PlayingCard from "@/app/components/PlayingCard";

const faqs = [
  {
    q: "Teen Patti में AK47 क्या होता है?",
    a: "AK47 Teen Patti का एक variation है जिसमें हर Ace, King, 4 और 7 joker होता है। Joker किसी भी पत्ते की जगह ले सकता है, इसलिए आप उससे अपना सबसे अच्छा हाथ पूरा करते हैं। बाकी सब, यानी hand ranking और betting, classic Teen Patti जैसा ही चलता है।",
  },
  {
    q: "AK47 Teen Patti में कौन से पत्ते joker होते हैं?",
    a: "चारों Ace, चारों King, चारों 4 और चारों 7। यानी 52 पत्तों की सामान्य deck में कुल 16 wild card।",
  },
  {
    q: "क्या AK47 में hand ranking अलग होती है?",
    a: "नहीं। AK47 में classic order ही चलता है: Trail, Pure Sequence, Sequence, Colour, Pair, High Card। Wild card बस ये हाथ बनाने में मदद करते हैं, इसीलिए Trail और sequence यहाँ काफ़ी ज़्यादा बार बनते हैं।",
  },
  {
    q: "क्या joker से बना Trail असली Trail से जीतता है?",
    a: "यह ऐप पर निर्भर करता है। कुछ tables दोनों को बराबर मानती हैं और कुछ असली Trail को ऊपर रखती हैं। खेलने से पहले table की rules screen खोलें और देख लें कि आपकी table यह और tie-break कैसे तय करती है।",
  },
  {
    q: "क्या AK47 Teen Patti में Pair अच्छा हाथ है?",
    a: "AK47 में Pair बस औसत हाथ है। 16 wild card होने से बाकी खिलाड़ियों के Trail और sequence classic Teen Patti से कहीं ज़्यादा बनते हैं, इसलिए जो बड़ा Pair सामान्य खेल में मज़बूत लगता है, वह यहाँ बीच का हाथ है।",
  },
];

const wildRanks: { rank: string; suit: "♠" | "♥" | "♦" | "♣"; name: string }[] = [
  { rank: "A", suit: "♠", name: "सभी Ace" },
  { rank: "K", suit: "♥", name: "सभी King" },
  { rank: "4", suit: "♦", name: "सभी 4" },
  { rank: "7", suit: "♣", name: "सभी 7" },
];

const examples: {
  id: string;
  cards: [string, "♠" | "♥" | "♦" | "♣"][];
  result: string;
  how: string;
}[] = [
  {
    id: "trail-nines",
    cards: [["A", "♠"], ["9", "♥"], ["9", "♣"]],
    result: "9 का Trail",
    how: "Ace wild है, तो वह तीसरा 9 बन जाता है। दो 9 और एक joker मिलकर Trail बनाते हैं, जो सबसे ऊँचा हाथ है।",
  },
  {
    id: "sequence-567",
    cards: [["7", "♦"], ["5", "♣"], ["6", "♥"]],
    result: "Sequence",
    how: "7 joker है, पर यहाँ वह सीधे 7 (या 4) बनकर 5 और 6 के साथ run पूरा कर देता है। Sequence, Pair से ऊपर है, इसलिए यही बेहतर चुनाव है। अगर 5 और 6 एक ही suit के होते, तो joker भी वही suit लेकर Pure Sequence बना देता।",
  },
  {
    id: "trail-jacks",
    cards: [["K", "♣"], ["4", "♦"], ["J", "♠"]],
    result: "Jack का Trail",
    how: "King और 4 दोनों wild हैं। दो joker तीसरे पत्ते की नकल कर लेते हैं, इसलिए इनके साथ जो भी पत्ता हो, उसी नंबर का Trail बन जाता है।",
  },
  {
    id: "colour-hearts",
    cards: [["Q", "♥"], ["8", "♥"], ["A", "♣"]],
    result: "Colour",
    how: "Ace wild है। Q और 8 के बीच फ़ासला ज़्यादा है, sequence नहीं बनता, इसलिए joker heart बनता है और Colour बन जाता है, जो यहाँ बन सकने वाले Pair से ऊपर है।",
  },
];

const ranking = ["Trail", "Pure Sequence", "Sequence", "Colour", "Pair", "High Card"];

export default function Ak47TeenPattiHindi() {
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
          AK47 नियम • हिंदी गाइड
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          AK47 Teen Patti Kaise Khele? Joker पत्ते, उदाहरण और हाथ की ताकत आसान हिंदी में
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          AK47 Teen Patti के सबसे पसंदीदा variations में से एक है, और एक बार पता चल जाए कि कौन से पत्ते wild हैं, तो इसे
          सीखना बहुत आसान है। इस गाइड में चारों joker नंबर, वे आपका हाथ कैसे पूरा करते हैं, और classic खेल के मुकाबले हाथ
          की ताकत कैसे बदलती है, सब कुछ आसान भाषा में समझाया गया है।
        </p>
        <p className="text-sm">
          Read in English:{" "}
          <Link href="/blog/ak47-teen-patti" hrefLang="en-IN" className="text-amber-400 underline">
            AK47 Teen Patti rules
          </Link>
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">छोटा जवाब</h2>
        <p>
          <strong className="text-white">AK47 Teen Patti</strong> में हर{" "}
          <strong className="text-white">Ace, King, 4 और 7</strong> joker होता है, जो किसी भी पत्ते की जगह ले सकता है, यानी
          deck में 16 wild card। Hand ranking, betting, Side Show और Show सब classic Teen Patti जैसे ही चलते हैं, बस Trail{" "}
          <strong className="text-white">लगभग हर 4 में से 1 हाथ (26.15%)</strong> में बनता है, जबकि classic में 425 में से 1 बार।
          इसलिए बड़ा Pair यहाँ सिर्फ़ औसत हाथ है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">AK47 Teen Patti क्या है?</h2>
        <p>
          AK47, Teen Patti का wild card वाला version है। हर खिलाड़ी को अब भी तीन पत्ते मिलते हैं और वह classic ranking के
          हिसाब से सबसे अच्छा हाथ बनाने की कोशिश करता है। फ़र्क बस इतना है कि चार पूरे नंबर joker होते हैं। नाम भी इन्हीं
          नंबरों से आया है: <strong className="text-white">A</strong>ce, <strong className="text-white">K</strong>ing,{" "}
          <strong className="text-white">4</strong> और <strong className="text-white">7</strong>।
        </p>
        <p>
          अगर आप variations में नए हैं, तो हमारी{" "}
          <Link href="/blog/teen-patti-variations-hindi" className="text-amber-400 underline">Teen Patti variations हिंदी गाइड</Link>{" "}
          में AK47, Muflis, Joker और बाकी लोकप्रिय formats की तुलना एक साथ मिलेगी।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">AK47 में कौन से पत्ते wild होते हैं?</h2>
        <p>
          हर joker नंबर के चारों suit wild होते हैं। चार नंबर, हर नंबर के चार पत्ते, यानी 52 पत्तों की सामान्य deck में कुल{" "}
          <strong className="text-white">16 wild card</strong>।
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {wildRanks.map((w) => (
            <div key={w.rank} className="bg-slate-900/70 border border-slate-800 rounded-xl p-4 flex flex-col items-center gap-2">
              <PlayingCard rank={w.rank} suit={w.suit} />
              <span className="text-white font-semibold">{w.name}</span>
              <span className="text-xs text-slate-400">4 joker</span>
            </div>
          ))}
        </div>
        <p className="text-sm text-slate-400">
          Joker कोई भी नंबर और कोई भी suit बन सकता है, इसलिए वह वही रूप लेता है जिससे आपका हाथ सबसे मज़बूत बने।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Joker आपका हाथ कैसे पूरा करते हैं: 4 उदाहरण</h2>
        <p>
          नियम सीधा है: पहले अपने बिना-joker वाले पत्ते देखें, फिर हर joker से सबसे ऊँचा हाथ बनाएँ जो बन सकता है। असल खेल में
          यह ऐसे काम करता है।
        </p>
        <div className="space-y-3">
          {examples.map((e) => (
            <div key={e.id} className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 space-y-2">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex gap-1.5">
                  {e.cards.map(([r, s]) => (
                    <PlayingCard key={`${e.id}-${r}${s}`} rank={r} suit={s} small />
                  ))}
                </span>
                <span className="text-amber-400 font-bold">= {e.result}</span>
              </div>
              <p className="text-sm">{e.how}</p>
            </div>
          ))}
        </div>
        <p>
          Pattern पर ध्यान दें: दो joker हों तो हमेशा Trail बनता है, और एक joker Pair को Trail में या लगभग बने run को
          sequence में बदल देता है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Classic के मुकाबले हाथ की ताकत कैसे बदलती है</h2>
        <p>AK47 में ऊपर से नीचे तक classic ranking ही चलती है:</p>
        <ol className="flex flex-wrap gap-2">
          {ranking.map((h, i) => (
            <li key={h} className="bg-slate-900/70 border border-slate-800 rounded-xl px-4 py-2">
              <span className="text-amber-400 font-bold mr-2">{i + 1}.</span>
              <span className="text-white font-semibold">{h}</span>
            </li>
          ))}
        </ol>
        <p>
          बदलता यह है कि कौन सा हाथ कितनी बार आता है। 16 wild card होने से{" "}
          <strong className="text-white">Trail और sequence सामान्य खेल से कहीं ज़्यादा बार बनते हैं</strong>। इससे table का
          औसत हाथ ऊपर खिसक जाता है। जो हाथ classic में कई राउंड जिताता है, जैसे बड़ा Pair, वह AK47 में बस औसत हाथ है।
        </p>
        <p>
          हर sequence का सही order और classic tie-break नियम देखने के लिए हमारी{" "}
          <Link href="/blog/teen-patti-sequence-list" className="text-amber-400 underline">Teen Patti sequence list</Link> पढ़ें।
        </p>
        <p>
          कुछ बारीकियों में ऐप्स अलग हो सकते हैं, जैसे tie-break, या joker से बना Trail असली Trail से जीतता है या नहीं।
          पहला हाथ खेलने से पहले table की rules screen खोल लें, ताकि पता रहे कि आपकी table ये बातें कैसे तय करती है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">AK47 में betting classic जैसी ही है</h2>
        <p>
          Betting में कुछ नहीं बदलता। आप <strong className="text-white">Blind</strong> या{" "}
          <strong className="text-white">Seen (Chaal)</strong> खेल सकते हैं,{" "}
          <strong className="text-white">Side Show</strong> माँग सकते हैं और{" "}
          <strong className="text-white">Show</strong> बुला सकते हैं, बिल्कुल classic खेल की तरह। अगर आपको राउंड का सामान्य
          flow पहले से पता है, तो AK47 शुरू करने के लिए बस joker वाला नियम सीखना है।
        </p>
        <p>
          Betting का flow नया है? हमारी{" "}
          <Link href="/blog/teen-patti-master-kaise-khele" className="text-amber-400 underline">Teen Patti Master kaise khele गाइड</Link>{" "}
          में Blind, Seen, Side Show और Show step by step समझाए गए हैं।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">AK47 tables के लिए काम की टिप्स</h2>
        <ul className="space-y-3 list-disc pl-6">
          <li>
            <strong className="text-white">पहले अपने joker गिनें।</strong> सबसे पहले देखें कि हाथ में कोई A, K, 4 या 7 है या
            नहीं। दो joker का मतलब है Trail पक्का।
          </li>
          <li>
            <strong className="text-white">सबसे ऊँचे हाथ का लक्ष्य रखें।</strong> ऊपर के उदाहरणों की तरह हर joker से सबसे
            ऊँचा हाथ बनाएँ: sequence से पहले Trail, और Colour या Pair से पहले sequence।
          </li>
          <li>
            <strong className="text-white">&quot;मज़बूत&quot; का मतलब नए सिरे से समझें।</strong> यहाँ Trail और sequence आम
            हैं, इसलिए उन्हें ठोस हाथ मानें और Pair को बीच का हाथ।
          </li>
          <li>
            <strong className="text-white">Rules screen पढ़ें।</strong> आपकी table joker वाले Trail और tie कैसे तय करती है,
            यह एक नज़र देख लेने से हर Show पर आप पूरे भरोसे से फ़ैसला ले पाते हैं।
          </li>
          <li>
            <strong className="text-white">पहले free tables पर practice करें।</strong> कुछ ही राउंड में wild card जल्दी
            पढ़ने की आदत पड़ जाती है।
          </li>
        </ul>
        <p>
          आगे दूसरे formats आज़माने हैं? पढ़ें{" "}
          <Link href="/blog/muflis-teen-patti-hindi" className="text-amber-400 underline">Muflis Teen Patti</Link>, जिसमें सबसे
          छोटा हाथ जीतता है, या{" "}
          <Link href="/blog/joker-teen-patti-hindi" className="text-amber-400 underline">Joker Teen Patti</Link>।
        </p>
      </section>

      <DeeperSections slug="ak47-teen-patti-hindi" />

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
