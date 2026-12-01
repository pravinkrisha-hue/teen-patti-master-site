import React from "react";
import Image from "next/image";
import Link from "next/link";

const variants = [
  {
    id: "muflis",
    name: "Muflis (Lowball): सबसे छोटा हाथ जीतता है",
    rule: "यहाँ सब कुछ उल्टा है: सबसे कमज़ोर हाथ जीतता है। Classic में सबसे बड़ा हाथ Trail होता है, पर Muflis में वही सबसे खराब बन जाता है।",
    winner: "Muflis का सबसे अच्छा हाथ आम तौर पर अलग-अलग suit का 2-3-5 होता है, यानी सबसे छोटे पत्ते जिनसे न sequence बने, न colour, न pair।",
    tip: "अपनी पुरानी आदत भूल जाइए। जिन बड़े पत्तों को आप classic में पसंद करते थे, वे यहाँ भारी पड़ते हैं, और pair आना यहाँ नुकसान है।",
  },
  {
    id: "ak47",
    name: "AK47: Ace, King, 4 और 7 Joker",
    rule: "हर Ace, King, 4 और 7 joker (wild card) होता है, जो किसी भी पत्ते की जगह ले सकता है।",
    winner: "Deck में 16 wild card होने से Trail और sequence classic खेल के मुकाबले बहुत ज़्यादा बार बनते हैं।",
    tip: "जो हाथ classic Teen Patti में मज़बूत होता, जैसे बड़ा pair, वह यहाँ बस औसत है। बड़े हाथों के लिए तैयार रहें।",
  },
  {
    id: "joker",
    name: "Joker (Open Joker / Hukam)",
    rule: "पत्ते बँटने से पहले एक पत्ता खोलकर रखा जाता है। उस नंबर का हर पत्ता सभी खिलाड़ियों के लिए wild बन जाता है।",
    winner: "अगर खुला पत्ता 9 है, तो चारों 9 wild हैं। यानी दो 9 और कोई भी तीसरा पत्ता मिलकर सीधे Trail बन जाते हैं।",
    tip: "कोई भी फ़ैसला लेने से पहले खुला joker पत्ता देखें। आपके हाथ में एक wild card होने से पूरे हाथ की ताकत बदल जाती है।",
  },
  {
    id: "lowest-joker",
    name: "Lowest Joker (Low Wild)",
    rule: "हर खिलाड़ी के अपने हाथ का सबसे छोटा पत्ता उसका joker बन जाता है।",
    winner: "हर हाथ में एक wild card होता है, इसलिए pair बहुत आम हो जाते हैं और Trail बनाना काफ़ी आसान हो जाता है।",
    tip: "क्योंकि सबके पास एक wild card है, अपने हाथ को इस बात से परखें कि बाकी दो पत्ते उस joker के साथ क्या बनाते हैं।",
  },
  {
    id: "highest-joker",
    name: "Highest Joker (High Wild)",
    rule: "यही तरीका उल्टा: हर खिलाड़ी के हाथ का सबसे बड़ा पत्ता wild होता है।",
    winner: "यहाँ छोटे पत्ते अचानक काम के बन जाते हैं। 2-3 के साथ बड़ा wild पत्ता हो तो sequence बन सकता है।",
    tip: "जिन हाथों में दो पास-पास के छोटे पत्ते हों, उनकी कीमत बढ़ जाती है, क्योंकि बड़ा wild पत्ता उन्हें पूरा कर सकता है।",
  },
  {
    id: "four-card",
    name: "4 Card (Best of Four)",
    rule: "हर खिलाड़ी को चार पत्ते मिलते हैं और वह उनमें से सबसे अच्छे तीन से खेलता है।",
    winner: "सही तीन पत्ते चुनना ही असली हुनर है। एक extra पत्ते की वजह से औसतन हाथ ज़्यादा मज़बूत बनते हैं।",
    tip: "दाँव लगाने से पहले तीन-तीन पत्तों की हर जोड़ी जाँच लें। खिलाड़ी अक्सर छिपा हुआ sequence देख नहीं पाते।",
  },
];

const comparison = [
  { name: "Classic", wild: "कोई नहीं", wins: "सबसे बड़ा हाथ", level: "आसान" },
  { name: "Muflis", wild: "कोई नहीं", wins: "सबसे छोटा हाथ", level: "मध्यम, ranking उल्टी" },
  { name: "AK47", wild: "सभी A, K, 4, 7", wins: "सबसे बड़ा हाथ", level: "मध्यम" },
  { name: "Joker", wild: "एक नंबर, सबके लिए", wins: "सबसे बड़ा हाथ", level: "मध्यम" },
  { name: "Lowest / Highest Joker", wild: "हर हाथ का एक पत्ता", wins: "सबसे बड़ा हाथ", level: "मध्यम" },
  { name: "4 Card", wild: "कोई नहीं", wins: "4 में से best 3", level: "आसान से मध्यम" },
];

const faqs = [
  {
    q: "Teen Patti में Muflis क्या होता है?",
    a: "Muflis ऐसा variation है जिसमें hand ranking उल्टी हो जाती है और सबसे छोटा हाथ जीतता है। ज़्यादातर versions में Muflis का सबसे अच्छा हाथ अलग-अलग suit का 2-3-5 होता है।",
  },
  {
    q: "AK47 में कौन से पत्ते joker होते हैं?",
    a: "AK47 में हर Ace, King, 4 और 7 joker होता है, यानी कुल 16 wild card। इसलिए Trail जैसे मज़बूत हाथ यहाँ काफ़ी ज़्यादा बनते हैं।",
  },
  {
    q: "क्या हर ऐप में variation के नियम एक जैसे होते हैं?",
    a: "हर variation का मूल नियम एक ही रहता है, पर tie-break जैसी बारीकियों में ऐप्स के बीच फ़र्क हो सकता है, जैसे joker से बना Trail असली Trail से ऊपर है या बराबर। जिस table पर बैठें, उसकी rules screen एक बार ज़रूर पढ़ें।",
  },
  {
    q: "नए खिलाड़ियों के लिए कौन सा variation सबसे अच्छा है?",
    a: "Classic Teen Patti। पहले सामान्य ranking सीखें, फिर Joker या AK47 को practice tables पर आज़माएँ, उसके बाद पैसे वाली table पर खेलें।",
  },
];

export default function TeenPattiVariationsHindi() {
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
          नियम • हिंदी गाइड
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          Teen Patti Variations: Muflis, AK47, Joker और बाकी game modes के नियम आसान हिंदी में
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          किसी भी Teen Patti ऐप की lobby खोलिए, आपको Muflis, AK47 और Joker जैसे नाम वाली tables दिखेंगी। इनमें वही तीन पत्ते
          और वही betting चलती है, यानी Blind, Chaal और Side Show, पर नियम में एक छोटा सा twist बदल देता है कि कौन सा हाथ
          मज़बूत है। वह twist जानकर बैठेंगे तो खेल का मज़ा भी दोगुना होगा। नीचे हर लोकप्रिय variation आसान भाषा में समझाया गया है।
        </p>
        <p className="text-sm">
          Read in English:{" "}
          <Link href="/blog/teen-patti-variations" hrefLang="en-IN" className="text-amber-400 underline">
            Teen Patti variations explained
          </Link>
        </p>
        <div className="flex justify-center">
          <Image
            src="/teen-patti-master-casino.webp"
            alt="Teen Patti variations: Muflis, AK47 और Joker tables"
            width={512}
            height={512}
            sizes="(max-width: 560px) 100vw, 512px"
            className="w-full max-w-[512px] h-auto rounded-2xl border border-slate-800 shadow-xl"
            priority
          />
        </div>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">छोटा जवाब</h2>
        <p>
          <strong className="text-white">Muflis</strong> में ranking उल्टी होती है और सबसे छोटा हाथ जीतता है।{" "}
          <strong className="text-white">AK47</strong> में हर Ace, King, 4 और 7 wild है, और{" "}
          <strong className="text-white">Joker</strong> में खुले पत्ते का नंबर सबके लिए wild बनता है।{" "}
          <strong className="text-white">Lowest / Highest Joker</strong> में आपके अपने हाथ का एक पत्ता wild होता है और{" "}
          <strong className="text-white">4 Card</strong> में चार में से best तीन चुनते हैं। बाकी सब, यानी betting, Side Show और
          Show, classic Teen Patti जैसा ही चलता है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">पहले classic ranking पक्की करें</h2>
        <p>
          हर variation classic order में ही बदलाव है: Trail, Pure Sequence, Sequence, Colour, Pair, High Card। अगर यह order अभी
          ज़ुबान पर नहीं है, तो पहले हमारी{" "}
          <Link href="/blog/teen-patti-master-kaise-khele" className="text-amber-400 underline">Teen Patti Master kaise khele गाइड</Link>{" "}
          या{" "}
          <Link href="/blog/teen-patti-sequence-list" className="text-amber-400 underline">Teen Patti sequence list</Link> देख लें।
          जब पता हो कि क्या बदल रहा है, तभी variations सही से समझ आते हैं।
        </p>
      </section>

      {variants.map((v) => (
        <section key={v.id} id={v.id} className="space-y-3 scroll-mt-24">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">{v.name}</h2>
          <p><strong className="text-white">नियम:</strong> {v.rule}</p>
          <p><strong className="text-white">इसका मतलब:</strong> {v.winner}</p>
          <p className="bg-slate-900/70 border border-slate-800 rounded-xl p-4 text-sm sm:text-base">
            <strong className="text-amber-300">टिप:</strong> {v.tip}
          </p>
        </section>
      ))}

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">एक नज़र में तुलना</h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900 text-slate-400">
              <tr>
                <th className="p-3">Variation</th>
                <th className="p-3">Wild card</th>
                <th className="p-3">कौन जीतता है</th>
                <th className="p-3">मुश्किल</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {comparison.map((c) => (
                <tr key={c.name}>
                  <td className="p-3 text-white">{c.name}</td>
                  <td className="p-3">{c.wild}</td>
                  <td className="p-3">{c.wins}</td>
                  <td className="p-3">{c.level}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">ऐप के हिसाब से नियमों में थोड़ा फ़र्क</h2>
        <p>
          हर variation का मूल विचार एक जैसा रहता है, पर बारीकियाँ अलग हो सकती हैं। कुछ ऐप असली Trail को joker से बने Trail से
          ऊपर रखते हैं, कुछ दोनों को बराबर मानते हैं। कुछ Muflis tables पर A-2-3 sequence गिना जाता है, कुछ पर नहीं। किसी भी
          variation table पर बैठने से पहले उसकी rules या help screen खोलकर ranking पढ़ लें। बस तीस सेकंड लगते हैं और आप पूरे
          भरोसे से खेलते हैं।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">नया variation कैसे सीखें</h2>
        <ol className="space-y-2 list-decimal pl-6">
          <li>Table की rules screen पढ़ें, ख़ासकर hand ranking।</li>
          <li>
            पहले practice या free-chip tables पर खेलें। तरीका हमारी{" "}
            <Link href="/blog/teen-patti-master-offline-hindi" className="text-amber-400 underline">offline practice हिंदी गाइड</Link> में है।
          </li>
          <li>20 से 30 हाथ सिर्फ़ यह देखते हुए खेलें कि Show पर कौन से हाथ जीतते हैं।</li>
          <li>
            उसके बाद ही छोटे boot वाली table आज़माएँ, और अपनी सीमा पहले से तय रखें। ज़्यादा strategy के लिए हमारी{" "}
            <Link href="/blog/teen-patti-kaise-jeete" className="text-amber-400 underline">Teen Patti kaise jeete</Link> गाइड पढ़ें।
          </li>
        </ol>
        <p>
          Teen Patti Master की पूरी जानकारी एक जगह चाहिए तो हमारा{" "}
          <Link href="/hi" className="text-amber-400 underline">Teen Patti Master हिंदी गाइड</Link> पेज देखें।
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
