import React from "react";
import Link from "next/link";
import DeeperSections from "./deeperSections";

const faqs = [
  {
    q: "Teen Patti में side show क्या है?",
    a: "Side show, दो seen खिलाड़ियों के बीच cards की एक निजी तुलना है। अगर माँग पाने वाला खिलाड़ी मान ले, तो दोनों cards privately compare करते हैं, कमज़ोर हाथ Pack हो जाता है और मज़बूत हाथ round में बना रहता है।",
  },
  {
    q: "Side show कौन माँग सकता है?",
    a: "एक seen खिलाड़ी, अपने ठीक पहले वाले seen खिलाड़ी से side show माँग सकता है। यह नियम सिर्फ़ seen खिलाड़ियों पर लागू होता है, और माँग उसी एक खिलाड़ी तक जाती है।",
  },
  {
    q: "क्या दूसरा खिलाड़ी side show को मना कर सकता है?",
    a: "हाँ। जिस खिलाड़ी से माँग की गई है, वो मना कर सकता है। ऐसा होने पर दोनों हाथों की तुलना नहीं होती।",
  },
  {
    q: "क्या side show और show एक ही चीज़ हैं?",
    a: "नहीं। Show तब होता है जब सिर्फ़ दो खिलाड़ी बचें, और मज़बूत हाथ pot जीतता है। Side show round के बीच में होता है, और वो बस यह तय करता है कि दो seen खिलाड़ियों में से कौन आगे खेलेगा।",
  },
  {
    q: "Side show में बराबर के हाथ पर क्या होता है?",
    a: "इस गाइड में बराबरी का नियम या side show की लागत तय नहीं की गई है, क्योंकि tables अलग हो सकते हैं। उस table का rules screen खोलकर देखें कि वहाँ दोनों बातें कैसे चलती हैं।",
  },
  {
    q: "Side show जीतने का मेरा chance कितना है?",
    a: "एक random हाथ के ख़िलाफ़, अलग suit का 9-8-7 Sequence 97.7% बार जीतता है, A-A-7 91.1%, 2-2-5 74.2% और अलग suit का K-9-5 49.5% बार। जो seen खिलाड़ी खेल में टिका है, उसका हाथ आमतौर पर random से बेहतर होता है, इसलिए इन्हें सबसे अच्छी स्थिति मानें।",
  },
];

const comparison: [string, string, string][] = [
  ["कब होता है", "Round के बीच में, दो seen खिलाड़ियों के बीच", "जब सिर्फ़ दो खिलाड़ी बचें"],
  ["कौन माँगता है", "Seen खिलाड़ी, ठीक पहले वाले seen खिलाड़ी से", "बचे दो खिलाड़ियों में से कोई एक"],
  ["Cards", "दोनों cards privately compare करते हैं", "दोनों अपने cards खोलते हैं"],
  ["नतीजा", "कमज़ोर हाथ Pack, मज़बूत हाथ खेल में", "मज़बूत हाथ pot जीतता है"],
];

const th = "p-3 text-left text-xs text-amber-300 font-semibold";

export default function TeenPattiSideShowHindi() {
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
          Rules • हिंदी गाइड
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          Teen Patti Side Show Kya Hai? Side Show के नियम आसान हिंदी में
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          Side show, Teen Patti का एक छोटा लेकिन काम का move है। दो seen खिलाड़ी round के बीच में cards privately compare कर
          सकते हैं, और कमज़ोर हाथ बाहर होकर मज़बूत हाथ आगे खेलता है। इस गाइड में समझेंगे कि side show कौन माँग सकता है,
          दूसरा खिलाड़ी कब मना कर सकता है, उसके बाद क्या होता है, यह Show से कैसे अलग है और इसे कब इस्तेमाल करना ठीक रहता है।
        </p>
        <p className="text-sm">
          Read in English:{" "}
          <Link href="/blog/teen-patti-side-show" hrefLang="en-IN" className="text-amber-400 underline">
            Teen Patti side show rules: who can ask and when the other player can refuse
          </Link>
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">छोटा जवाब</h2>
        <p>
          एक seen खिलाड़ी, अपने ठीक पहले वाले seen खिलाड़ी से side show माँग सकता है। अगर वो मान ले, तो{" "}
          <strong className="text-white">दोनों cards privately compare करते हैं, कमज़ोर हाथ Pack होता है और मज़बूत हाथ खेल में रहता है</strong>।
          दूसरा खिलाड़ी माँग को मना भी कर सकता है। आमतौर पर मज़बूत हाथ ही जीतता है: इक्कों का Pair उन{" "}
          <strong className="text-white">91.1%</strong> हाथों को हराता है जो opponent के पास हो सकते हैं, जबकि King-high हाथ सिर्फ़{" "}
          <strong className="text-white">49.5%</strong> को।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Side show क्या है?</h2>
        <p>
          Side show, दो ऐसे खिलाड़ियों के बीच एक निजी जाँच है जिन्होंने अपने cards देख लिए हैं। इससे पूरी round खत्म नहीं होती।
          यह बस तय करता है कि दोनों में से कौन आगे रहेगा। चूँकि तुलना निजी होती है, दोनों खिलाड़ी पूरी table के सामने
          सारे cards खोले बिना नतीजा जान लेते हैं।
        </p>
        <p>
          यह move इसलिए काम का है क्योंकि इससे एक विरोधी हाथ से बाहर हो सकता है। लेकिन पहले यह जानना ज़रूरी है कि माँग
          कौन कर सकता है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Side show कौन माँग सकता है</h2>
        <p>
          एक seen खिलाड़ी, उस खिलाड़ी से side show माँग सकता है जो उसके ठीक पहले चाल चलता है, और वो भी seen हो। यह नियम सिर्फ़
          seen खिलाड़ियों पर लागू होता है, इसलिए माँग हमेशा एक seen खिलाड़ी से दूसरे seen खिलाड़ी तक जाती है।
        </p>
        <p>
          चाल का क्रम तय करता है कि माँग किससे जाएगी। देखें कि आपसे ठीक पहले कौन खेला। अगर वो भी seen है, तो आप उससे माँग
          सकते हैं। इस नियम के तहत आप उस खिलाड़ी से नहीं माँग सकते जो आपके बाद खेलता है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">दूसरा खिलाड़ी कब मना कर सकता है</h2>
        <p>
          जिस खिलाड़ी से माँग की गई है, वो मानने के लिए बाध्य नहीं है। वो मना कर सकता है, और तब दोनों हाथों की तुलना नहीं होती।
          तुलना तभी होती है जब माँग मान ली जाए।
        </p>
        <ul className="space-y-2 list-disc pl-6">
          <li>
            <strong className="text-white">अगर मान लिया:</strong> दोनों खिलाड़ी cards privately compare करते हैं, और नतीजा
            नीचे दिए गए हिस्से के हिसाब से चलता है।
          </li>
          <li>
            <strong className="text-white">अगर मना कर दिया:</strong> कोई cards compare नहीं होते। माँग यहीं खत्म हो जाती है।
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Side show के बाद क्या होता है</h2>
        <ol className="space-y-2 list-decimal pl-6">
          <li><strong className="text-white">दोनों खिलाड़ी cards privately compare करते हैं।</strong></li>
          <li><strong className="text-white">कमज़ोर हाथ Pack हो जाता है</strong> और round से बाहर हो जाता है।</li>
          <li><strong className="text-white">मज़बूत हाथ खेल में रहता है</strong> और round बाकी table के साथ आगे चलता है।</li>
        </ol>
        <p>
          यह तय करने के लिए कि कौन सा हाथ मज़बूत है, Teen Patti की{" "}
          <Link href="/blog/teen-patti-sequence-list" className="text-amber-400 underline">hand ranking</Link> देखें। सबसे ऊपर Trail
          है, फिर Pure Sequence, Sequence, Colour, Pair और High Card आते हैं।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Side show और Show में फ़र्क</h2>
        <p>दोनों में हाथ की तुलना होती है, लेकिन दोनों अलग समय पर होते हैं और उनका नतीजा भी अलग होता है।</p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[520px]">
            <thead className="bg-slate-900/80">
              <tr>
                <th className={th}>बात</th>
                <th className={th}>Side Show</th>
                <th className={th}>Show</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {comparison.map(([f, s, w]) => (
                <tr key={f}>
                  <td className="p-3 font-semibold text-white">{f}</td>
                  <td className="p-3">{s}</td>
                  <td className="p-3">{w}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Show, आखिर में दो खिलाड़ी बचने पर होने वाला पूरा खुलासा है। Side show, round के बीच की एक छोटी और निजी जाँच है जो
          दो seen खिलाड़ियों में से एक को बाहर करती है। Table पर इस्तेमाल होने वाले शब्द समझने के लिए{" "}
          <Link href="/blog/teen-patti-terms-hindi" className="text-amber-400 underline">Teen Patti के terms</Link> देखें।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Side show कब इस्तेमाल करें</h2>
        <p>
          Side show तब सबसे अच्छा काम करता है जब आप seen हों और आपसे ठीक पहले वाला खिलाड़ी भी seen हो। तब माँगने से आपको
          एक विरोधी के साथ साफ़ तुलना मिलती है, और अगर उसका हाथ कमज़ोर है तो वो खेल से बाहर हो जाता है।
        </p>
        <ul className="space-y-2 list-disc pl-6">
          <li>
            <strong className="text-white">पहले अपना हाथ जाँचें:</strong> आप seen हैं, इसलिए आप अपना हाथ जानते हैं। सिर्फ़
            तभी माँगें जब आपका हाथ तुलना जीत सकता हो।
          </li>
          <li>
            <strong className="text-white">अपने पहले वाले खिलाड़ी को पढ़ें:</strong> देखें कि वो कैसे खेल रहा है। उसकी आदतें
            फ़ैसले में मदद कर सकती हैं, लेकिन नियम नहीं बदलतीं।
          </li>
          <li>
            <strong className="text-white">अपनी पूरी योजना के साथ जोड़ें:</strong> कब Blind खेलें और कब cards देखें, यह जानने
            के लिए{" "}
            <Link href="/blog/teen-patti-blind-vs-seen-hindi" className="text-amber-400 underline">Blind और Seen की गाइड</Link> पढ़ें।
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">अपनी table के नियम जाँचें</h2>
        <p>
          इस गाइड में side show का मुख्य नियम दिया गया है। इसमें बराबरी का नियम या side show की लागत नहीं बताई गई है, क्योंकि
          इन बातों पर tables अलग हो सकते हैं। बैठने से पहले उस table का rules screen देख लें।
        </p>
        <p>
          खेल के बारे में और समझना हो, तो{" "}
          <Link href="/blog/teen-patti-bluffing-tips-hindi" className="text-amber-400 underline">bluffing और विरोधियों को पढ़ने</Link>{" "}
          की गाइड भी काम आएगी।
        </p>
      </section>

      <DeeperSections slug="teen-patti-side-show-hindi" />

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
