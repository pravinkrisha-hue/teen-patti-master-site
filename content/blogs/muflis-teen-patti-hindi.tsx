import React from "react";
import Link from "next/link";
import DeeperSections from "./deeperSections";
import PlayingCard from "@/app/components/PlayingCard";

const faqs = [
  {
    q: "Teen Patti में Muflis क्या होता है?",
    a: "Muflis, जिसे Lowball भी कहते हैं, Teen Patti का ऐसा variation है जिसमें hand ranking उल्टी हो जाती है और सबसे छोटा हाथ pot जीतता है। Betting, Blind और Seen खेल, Side Show और Show सब classic Teen Patti जैसे ही चलते हैं।",
  },
  {
    q: "Muflis Teen Patti में सबसे अच्छा हाथ कौन सा है?",
    a: "Muflis का सबसे अच्छा हाथ आम तौर पर अलग-अलग suit का 2-3-5 होता है। ये सबसे छोटे पत्ते हैं जिनसे न sequence बनता है, न colour, न pair।",
  },
  {
    q: "Muflis में Trail अच्छा है या खराब?",
    a: "Muflis में Trail सबसे खराब hand type है। Classic Teen Patti में यही सबसे बड़ा हाथ होता है, पर Muflis पूरी ranking को उल्टा कर देता है।",
  },
  {
    q: "क्या Muflis में K-2-3, K-K-9 से जीतता है?",
    a: "हाँ। K-2-3 में कोई pair नहीं है, इसलिए यह high card हाथ है, जबकि K-K-9 एक Pair है। Muflis में high card हाथ Pair से नीचे गिना जाता है, इसलिए K-2-3 जीतता है।",
  },
  {
    q: "क्या Muflis में A-2-3 sequence माना जाता है?",
    a: "यह ऐप पर निर्भर करता है। कुछ ऐप Muflis में A-2-3 को sequence मानते हैं और कुछ नहीं, और tie-break के नियम भी अलग हो सकते हैं। खेलने से पहले अपनी table की rules screen खोलकर देख लें कि वहाँ क्या setting है।",
  },
];

const ranking = [
  { pos: 1, hand: "High Card", note: "Muflis का सबसे अच्छा hand type। न pair, न sequence, न colour; जितने छोटे पत्ते, उतना बेहतर", count: 16440 },
  { pos: 2, hand: "Pair", note: "एक ही नंबर के दो पत्ते", count: 3744 },
  { pos: 3, hand: "Colour", note: "एक ही suit के तीन पत्ते, पर क्रम में नहीं", count: 1096 },
  { pos: 4, hand: "Sequence", note: "क्रम में तीन पत्ते, अलग-अलग suit", count: 720 },
  { pos: 5, hand: "Pure Sequence", note: "क्रम में तीन पत्ते, सभी एक ही suit के", count: 48 },
  { pos: 6, hand: "Trail", note: "एक ही नंबर के तीन पत्ते। Muflis का सबसे खराब hand type", count: 52 },
];

export default function MuflisTeenPattiHindi() {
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
          Muflis नियम • हिंदी गाइड
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          Muflis Teen Patti Kya Hai? नियम आसान हिंदी में: यहाँ सबसे छोटा हाथ जीतता है
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          Muflis, जिसे Lowball भी कहते हैं, Teen Patti का वह variation है जो पूरे खेल को उल्टा कर देता है। अगर आपने
          &quot;muflis kya hai&quot; search किया है, तो जवाब सीधा है: यहाँ सबसे छोटा हाथ जीतता है। नीचे उल्टी ranking, सबसे अच्छे
          और सबसे खराब हाथ, Show के कुछ उदाहरण और classic से Muflis पर आने के काम के टिप्स दिए गए हैं।
        </p>
        <p className="text-sm">
          Read in English:{" "}
          <Link href="/blog/muflis-teen-patti" hrefLang="en-IN" className="text-amber-400 underline">
            Muflis Teen Patti rules
          </Link>
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">छोटा जवाब</h2>
        <p>
          <strong className="text-white">Muflis Teen Patti</strong> में hand ranking उल्टी होती है, इसलिए{" "}
          <strong className="text-white">सबसे छोटा हाथ जीतता है</strong> और Trail सबसे खराब हाथ बन जाता है। Muflis का सबसे अच्छा
          हाथ आम तौर पर <strong className="text-white">अलग-अलग suit का 2-3-5</strong> होता है। Betting, Blind और Seen खेल, Side
          Show और Show बिल्कुल classic Teen Patti जैसे ही चलते हैं।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Muflis Teen Patti क्या है?</h2>
        <p>
          Muflis उसी deck से खेला जाता है, हर खिलाड़ी को वही तीन पत्ते मिलते हैं और table पर खेल भी normal Teen Patti की तरह
          आगे बढ़ता है। बड़ा बदलाव सिर्फ़ एक है: आखिर में हाथों की तुलना कैसे होती है। सब कुछ उल्टा है। जो हाथ classic खेल में
          हारता, वही Muflis में pot ले जाता है।
        </p>
        <p>
          यानी जिन पत्तों की आप आम तौर पर उम्मीद करते हैं, यहाँ उन्हीं से बचना है। Classic में मज़बूत बड़े पत्ते यहाँ कमज़ोर हैं,
          और Pair भी आपके ख़िलाफ़ जाता है। आपको चाहिए एक सादा, छोटा हाथ जिसमें कुछ भी मेल न खाए।
        </p>
        <p>
          Muflis कई लोकप्रिय formats में से एक है। बाकी formats पर एक नज़र डालने के लिए हमारी{" "}
          <Link href="/blog/teen-patti-variations-hindi" className="text-amber-400 underline">Teen Patti variations हिंदी गाइड</Link>{" "}
          देखें।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Muflis में ranking कैसे उल्टी होती है</h2>
        <p>
          Classic order सबसे बड़े से सबसे छोटे तक यह है: Trail, Pure Sequence, Sequence, Colour, Pair, High Card (पूरी जानकारी
          हमारी <Link href="/blog/teen-patti-sequence-list" className="text-amber-400 underline">Teen Patti sequence list</Link> में
          है)। Muflis बस इसी list को नीचे से ऊपर पढ़ता है।
        </p>
        <h3 className="text-xl font-semibold text-white">Muflis ranking: सबसे छोटा (सबसे अच्छा) से सबसे बड़ा (सबसे खराब)</h3>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-sm min-w-[480px]">
            <thead className="bg-slate-900 text-amber-300">
              <tr><th className="p-3">#</th><th className="p-3">हाथ</th><th className="p-3">Muflis में इसका मतलब</th><th className="p-3 text-right">22,100 में से</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {ranking.map((r) => (
                <tr key={r.pos}>
                  <td className="p-3 text-amber-400 font-bold">{r.pos}</td>
                  <td className="p-3 font-semibold text-white">{r.hand}</td>
                  <td className="p-3">{r.note}</td>
                  <td className="p-3 text-right tabular-nums whitespace-nowrap">{r.count.toLocaleString("en-IN")} ({((100 * r.count) / 22100).toFixed(2)}%)</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-slate-400">
          छोटी बारीकियों में ऐप्स के बीच फ़र्क हो सकता है, जैसे tie-break और यह कि Muflis में A-2-3 sequence गिना जाए या नहीं।
          आपकी table की rules screen पर सही setting दिख जाती है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Muflis के सबसे अच्छे और सबसे खराब हाथ</h2>
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-white">सबसे अच्छा हाथ: अलग-अलग suit का 2-3-5</h3>
            <p className="mb-2">
              ये सबसे छोटे पत्ते हैं जिनसे फिर भी न sequence बनता है, न colour, न pair। 2-3-4 होता तो sequence बन जाता, जो
              Muflis में कमज़ोर हाथ है, इसलिए 5 ही इस हाथ को साफ़ रखता है।
            </p>
            <span className="inline-flex gap-1.5">
              <PlayingCard rank="2" suit="♠" small />
              <PlayingCard rank="3" suit="♥" small />
              <PlayingCard rank="5" suit="♣" small />
            </span>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">सबसे खराब hand type: Trail</h3>
            <p className="mb-2">
              एक ही नंबर के तीन पत्ते classic Teen Patti में सबसे बड़ा हाथ होते हैं और Muflis में सबसे खराब।
            </p>
            <span className="inline-flex gap-1.5">
              <PlayingCard rank="7" suit="♠" small />
              <PlayingCard rank="7" suit="♥" small />
              <PlayingCard rank="7" suit="♦" small />
            </span>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">उदाहरण: Show में कौन जीतता है?</h2>
        <div className="space-y-5">
          <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 space-y-3">
            <h3 className="font-semibold text-white">उदाहरण 1: K-2-3 vs K-K-9</h3>
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex gap-1.5">
                <PlayingCard rank="K" suit="♦" small />
                <PlayingCard rank="2" suit="♣" small />
                <PlayingCard rank="3" suit="♠" small />
              </span>
              <span className="text-slate-400">vs</span>
              <span className="inline-flex gap-1.5">
                <PlayingCard rank="K" suit="♠" small />
                <PlayingCard rank="K" suit="♥" small />
                <PlayingCard rank="9" suit="♣" small />
              </span>
            </div>
            <p>
              <strong className="text-white">K-2-3 जीतता है।</strong> इसमें कोई pair नहीं है, इसलिए यह high card हाथ है। K-K-9
              एक Pair है, जो उल्टे order में high card से ऊपर आता है। Classic खेल में यही Pair जीत जाता।
            </p>
          </div>
          <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 space-y-3">
            <h3 className="font-semibold text-white">उदाहरण 2: 2-3-5 vs एक Pair</h3>
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex gap-1.5">
                <PlayingCard rank="2" suit="♥" small />
                <PlayingCard rank="3" suit="♣" small />
                <PlayingCard rank="5" suit="♦" small />
              </span>
              <span className="text-slate-400">vs</span>
              <span className="inline-flex gap-1.5">
                <PlayingCard rank="4" suit="♠" small />
                <PlayingCard rank="4" suit="♦" small />
                <PlayingCard rank="2" suit="♣" small />
              </span>
            </div>
            <p>
              <strong className="text-white">2-3-5 जीतता है।</strong> दूसरे खिलाड़ी के पत्ते छोटे होने के बावजूद उसके पास Pair
              है, और Muflis में Pair होना नुकसान है।
            </p>
          </div>
          <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 space-y-3">
            <h3 className="font-semibold text-white">उदाहरण 3: Colour vs Trail</h3>
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex gap-1.5">
                <PlayingCard rank="3" suit="♥" small />
                <PlayingCard rank="8" suit="♥" small />
                <PlayingCard rank="Q" suit="♥" small />
              </span>
              <span className="text-slate-400">vs</span>
              <span className="inline-flex gap-1.5">
                <PlayingCard rank="A" suit="♠" small />
                <PlayingCard rank="A" suit="♥" small />
                <PlayingCard rank="A" suit="♦" small />
              </span>
            </div>
            <p>
              <strong className="text-white">Colour जीतता है।</strong> Muflis ranking में Trail सबसे नीचे है, इसलिए कोई भी
              Colour उसे हरा देता है।
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Muflis में betting कैसे चलती है</h2>
        <p>
          Betting बिल्कुल classic Teen Patti जैसी है। आप Blind या Seen खेल सकते हैं, Side Show माँग सकते हैं और हमेशा की तरह
          Show कर सकते हैं। बदलती है सिर्फ़ आखिर में हाथों की तुलना। अगर आप table का flow पहले से जानते हैं, तो सीधे Muflis table
          पर बैठ सकते हैं। खेल में नए हैं? हमारी{" "}
          <Link href="/blog/teen-patti-master-kaise-khele" className="text-amber-400 underline">Teen Patti Master kaise khele गाइड</Link>{" "}
          हर step समझाती है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Classic से Muflis पर आने के टिप्स</h2>
        <ul className="space-y-3 list-disc pl-6">
          <li>
            <strong className="text-white">अपना हाथ नीचे से ऊपर पढ़ें।</strong> पहले देखें कि Pair, Colour, Sequence या Trail
            तो नहीं है। इनमें से कुछ भी न हो, तो आपके पास Muflis का सबसे अच्छा hand type है।
          </li>
          <li>
            <strong className="text-white">छोटे पत्तों से दोस्ती करें।</strong> छोटे, बेमेल पत्ते यहाँ आपके साथी हैं। Classic में
            जिन बड़े पत्तों और Pair का आप स्वागत करते, वे यहाँ कमज़ोर हैं।
          </li>
          <li>
            <strong className="text-white">Rules screen देखें।</strong> पहले हाथ से पहले देख लें कि आपकी table tie-break और
            A-2-3 को कैसे गिनती है।
          </li>
          <li>
            <strong className="text-white">पहले free tables पर practice करें।</strong> कुछ आराम से खेले गए rounds के बाद उल्टी
            ranking अपने आप सहज लगने लगती है।
          </li>
        </ul>
        <p>
          नए formats आज़माना पसंद है? हमारी{" "}
          <Link href="/blog/ak47-teen-patti-hindi" className="text-amber-400 underline">AK47 Teen Patti</Link> और{" "}
          <Link href="/blog/joker-teen-patti-hindi" className="text-amber-400 underline">Joker Teen Patti</Link> की हिंदी
          गाइड पढ़ें।
        </p>
      </section>

      <DeeperSections slug="muflis-teen-patti-hindi" />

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
