import React from "react";
import Link from "next/link";

const faqs = [
  {
    q: "Teen Patti में boot क्या है?",
    a: "Boot वह तय रकम है जो हर खिलाड़ी deal से पहले pot में डालता है। Table का boot ही stakes तय करता है, और इसी से उस table की pot limit भी तय होती है।",
  },
  {
    q: "Teen Patti में blind और seen में क्या फ़र्क है?",
    a: "Blind का मतलब है अपने पत्ते देखे बिना खेलना। Seen, जिसे chaal भी कहते हैं, का मतलब है पहले पत्ते देखकर खेलना। Seen bet कम से कम blind bet का दोगुना लगता है, यानी blind bet, seen खिलाड़ी के bet का आधा होता है।",
  },
  {
    q: "Teen Patti में pack का मतलब क्या है?",
    a: "Pack करने का मतलब है पत्ते फेंककर हाथ से बाहर होना। आप उस hand से निकल जाते हैं और अब तक लगाई गई chips pot में ही रह जाती हैं।",
  },
  {
    q: "Teen Patti में side show क्या है?",
    a: "Seen खिलाड़ी, अपने ठीक पहले बैठे seen खिलाड़ी से side show माँग सकता है। अगर वो मान जाए, तो दोनों चुपके से पत्ते मिलाते हैं। कमज़ोर हाथ वाला fold कर देता है और मज़बूत हाथ वाला खेल में बना रहता है। दूसरा खिलाड़ी इस माँग को मना भी कर सकता है।",
  },
  {
    q: "Teen Patti में सबसे मज़बूत hand कौन सा है?",
    a: "Trail (एक जैसे तीन पत्ते) सबसे मज़बूत है। ऊपर से नीचे का क्रम है: trail, pure sequence, sequence, colour, pair और high card।",
  },
];

const betting: [string, string][] = [
  ["Boot", "हर खिलाड़ी deal से पहले pot में डालता है वो तय रकम। Table का boot stakes तय करता है।"],
  ["Blind", "अपने पत्ते देखे बिना खेलना। Blind bet, seen खिलाड़ी के bet का आधा लगता है।"],
  ["Seen / Chaal", "पत्ते देखकर खेलना। Seen bet कम से कम blind bet का दोगुना लगता है।"],
  ["Pack", "Fold करना। आप hand से बाहर हो जाते हैं और अब तक लगाई chips pot में रह जाती हैं।"],
  ["Pot", "Table के बीच में जमा सारी chips। जीतने वाला hand pot ले जाता है।"],
  ["Pot limit", "Table का अधिकतम pot, जो boot से तय होता है। Bets इस limit तक पहुँचें तो betting रुक जाती है, बचे सभी खिलाड़ी show करते हैं और सबसे मज़बूत hand जीतता है।"],
  ["Show", "जब सिर्फ़ दो खिलाड़ी बचें, तो कोई एक show माँग सकता है। दोनों पत्ते खोलते हैं और मज़बूत hand pot जीतता है।"],
  ["Side show", "दो seen खिलाड़ियों की निजी तुलना। मान लिए जाने पर कमज़ोर hand fold करता है और मज़बूत hand खेल में रहता है।"],
];

const hands: [string, string, string][] = [
  ["1", "Trail (Trio, Set)", "एक जैसे तीन पत्ते, जैसे तीन Ace।"],
  ["2", "Pure sequence", "एक ही suit के तीन लगातार पत्ते, जैसे clubs के Q, K और A।"],
  ["3", "Sequence", "अलग-अलग suit के तीन लगातार पत्ते।"],
  ["4", "Colour", "एक ही suit के तीन पत्ते, जो sequence में नहीं हैं।"],
  ["5", "Pair", "एक जैसे दो पत्ते और एक और पत्ता।"],
  ["6", "High card", "तीन पत्ते, जिनमें कोई rank, suit या run नहीं मिलता। सबसे बड़ा पत्ता ही गिना जाता है।"],
];

const th = "p-3 text-left text-xs text-amber-300 font-semibold";

export default function TeenPattiTermsHindi() {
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
          Teen Patti शब्द • हिंदी गाइड
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          Teen Patti Ke Shabd Aur Matlab: Boot, Blind, Chaal, Pack, Show और Hand Rankings
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          हर Teen Patti table पर कुछ छोटे शब्द बार-बार आते हैं। इस गाइड में boot और blind से लेकर side show और pot limit तक
          हर शब्द का सीधा मतलब दिया गया है, और आखिर में hand rankings भी, trail से high card तक। खेल की शुरुआत के लिए पहले{" "}
          <Link href="/blog/teen-patti-master-kaise-khele" className="text-amber-400 underline">Teen Patti Master कैसे खेलें</Link>{" "}
          पढ़ सकते हैं।
        </p>
        <p className="text-sm">
          Read in English:{" "}
          <Link href="/blog/teen-patti-terms" hrefLang="en-IN" className="text-amber-400 underline">
            Teen Patti Terms Explained: Boot, Blind, Chaal, Pack, Show and Hand Rankings
          </Link>
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">छोटा जवाब</h2>
        <p>
          Teen Patti के शब्द तीन काम बताते हैं: chips pot में कैसे जाती हैं (<strong className="text-white">boot, blind, seen</strong>),
          खिलाड़ी hand से कैसे निकलता या पत्ते कैसे मिलाता है (<strong className="text-white">pack, show, side show</strong>), और
          hands की रैंकिंग, जो <strong className="text-white">trail</strong> से <strong className="text-white">high card</strong> तक
          जाती है। अगर आपके app की rules screen में कोई शब्द अलग लिखा हो, तो जिस table पर खेल रहे हैं उसी के नियम मानें।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Betting और table के शब्द</h2>
        <p>
          ये शब्द बताते हैं कि chips pot में कैसे आती हैं और कोई खिलाड़ी hand से कैसे बाहर होता है।
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[520px]">
            <thead className="bg-slate-900/80">
              <tr><th className={th}>शब्द</th><th className={th}>मतलब</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {betting.map(([t, d]) => (
                <tr key={t}><td className="p-3 font-semibold text-white whitespace-nowrap">{t}</td><td className="p-3">{d}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Blind और seen वही शब्द हैं जो शुरुआती फ़ैसलों को सबसे ज़्यादा प्रभावित करते हैं। इनके बीच का संतुलन समझने के लिए{" "}
          <Link href="/blog/teen-patti-blind-vs-seen-hindi" className="text-amber-400 underline">blind बनाम seen की हिंदी गाइड</Link>{" "}
          देखें, और side show के नियम{" "}
          <Link href="/blog/teen-patti-side-show-hindi" className="text-amber-400 underline">side show की गाइड</Link> में पढ़ें।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Hand rankings: सबसे ऊपर से सबसे नीचे</h2>
        <p>
          मज़बूत hand हमेशा कमज़ोर hand को हराता है। क्रम है: trail, pure sequence, sequence, colour, pair और high card।
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[520px]">
            <thead className="bg-slate-900/80">
              <tr><th className={th}>क्रम</th><th className={th}>शब्द</th><th className={th}>मतलब</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {hands.map(([r, t, d]) => (
                <tr key={t}>
                  <td className="p-3 font-semibold text-amber-300">{r}</td>
                  <td className="p-3 font-semibold text-white whitespace-nowrap">{t}</td>
                  <td className="p-3">{d}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h3 className="text-xl font-semibold text-white">Sequence का क्रम कैसे चलता है</h3>
        <p>
          सबसे ऊपर का sequence A, K, Q है। उसके बाद A, 2, 3 आता है, फिर K, Q, J, और इसी तरह नीचे 4, 3, 2 तक। K, A, 2
          sequence नहीं है। Pure sequence भी इसी क्रम में बनता है, बस उसके तीनों पत्ते एक ही suit के होते हैं।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">एक hand में शब्द किस क्रम में आते हैं</h2>
        <p>एक आम hand में ये शब्द लगभग इसी क्रम में आते हैं:</p>
        <ol className="space-y-2 list-decimal pl-6">
          <li><strong className="text-white">Boot:</strong> deal से पहले हर खिलाड़ी boot pot में डालता है।</li>
          <li><strong className="text-white">Blind या seen:</strong> हर खिलाड़ी तय करता है कि पत्ते देखे बिना खेलना है या देखकर।</li>
          <li><strong className="text-white">Chaal:</strong> seen खिलाड़ी seen bet लगाता है।</li>
          <li><strong className="text-white">Side show या pack:</strong> seen खिलाड़ी side show माँग सकता है, या pack करके hand से बाहर हो सकता है।</li>
          <li><strong className="text-white">Show:</strong> जब दो खिलाड़ी बचें, तो show से pot का फ़ैसला होता है।</li>
          <li><strong className="text-white">Pot limit:</strong> bets limit तक पहुँचें तो बचे सभी खिलाड़ी show करते हैं और मज़बूत hand जीतता है।</li>
        </ol>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">शब्द सीखने के लिए tips</h2>
        <ul className="space-y-2 list-disc pl-6">
          <li><strong className="text-white">पहले blind और seen समझें।</strong> इन्हीं का फ़र्क शुरुआत के हर फ़ैसले को बदलता है।</li>
          <li><strong className="text-white">Hand rankings याद रखें।</strong> यह जानना कि pure sequence, sequence से ऊपर है, show को आसान बनाता है।</li>
          <li>
            <strong className="text-white">Variation के नियम पढ़ें।</strong> Muflis और AK47 में जीतने वाले hands बदल जाते हैं, इसलिए बैठने से पहले{" "}
            <Link href="/blog/teen-patti-variations-hindi" className="text-amber-400 underline">Teen Patti variations की गाइड</Link> देख लें।
          </li>
        </ul>
        <p>
          शब्द जब परिचित लगने लगें, तो अपने hand की कीमत जाँचने के लिए{" "}
          <Link href="/tools/teen-patti-calculator-hindi" className="text-amber-400 underline">Teen Patti calculator</Link>{" "}
          इस्तेमाल कर सकते हैं।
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
