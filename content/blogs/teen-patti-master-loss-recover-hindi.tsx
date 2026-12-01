import React from "react";
import Link from "next/link";

const habits = [
  {
    title: "1. \"अब तो अच्छा पत्ता आएगा\" वाली सोच",
    text: "लगातार चार pot हारने के बाद पाँचवें hand में बड़ा पत्ता आने का chance नहीं बढ़ता। 52 पत्तों की deck को पिछली बाज़ी याद नहीं रहती। RNG हर deal को बिल्कुल नए सिरे से बाँटता है।",
  },
  {
    title: "2. हर बार Blind खेलने की आदत",
    text: "Blind में हर चाल का दाँव Seen से आधा होता है, इसलिए यह हल्का लगता है। पर पत्ते देखे बिना लगातार कई Blind चालें चलने से chips धीरे-धीरे pot में जाते रहते हैं, और आपको पता भी नहीं होता कि hand में दम है या नहीं।",
  },
  {
    title: "3. बजट से बड़ी table चुनना",
    text: "₹1,000 के बजट के साथ ₹50 boot वाली table पर बैठने का मतलब है कि आपके पास सिर्फ़ 20 boot हैं, और हर boot आपके बजट का 5% है। आराम से खेलने के लिए कम से कम 30 boot जितना buffer रखें।",
  },
];

const tiltSigns = [
  {
    title: "जल्दबाज़ी में बटन दबाना",
    text: "Table पर कितने players हैं और आपकी position क्या है, यह देखे बिना एक सेकंड में \"Double\" या \"Chaal\" दबा देना।",
  },
  {
    title: "Pack करने से इनकार",
    text: "कमज़ोर high card होने पर भी ज़िद में कई players के दाँव call करते रहना, जबकि छोटा pack करके निकलना बेहतर होता।",
  },
  {
    title: "तुरंत दोबारा recharge",
    text: "गुस्से या बेचैनी में UPI से फ़ौरन नया add cash करना, ताकि एक ही hand में सब बराबर हो जाए।",
  },
];

const odds = [
  { rank: "1. Trail / Trio", combo: "एक ही rank के तीन पत्ते (A-A-A, 8-8-8)", count: "52", chance: "~0.24% (425 में 1)", action: "धीरे-धीरे pot बनाएँ" },
  { rank: "2. Pure Sequence", combo: "एक ही suit के लगातार पत्ते (9♠-10♠-J♠)", count: "48", chance: "~0.22% (460 में 1)", action: "Seen players के सामने आराम से value bet" },
  { rank: "3. Sequence", combo: "अलग-अलग suit के लगातार पत्ते (6♦-7♣-8♥)", count: "720", chance: "~3.26% (31 में 1)", action: "भरोसे से खेलें, re-raise पर नज़र रखें" },
  { rank: "4. Colour / Flush", combo: "एक ही suit के तीन पत्ते, sequence नहीं", count: "1,096", chance: "~4.96% (20 में 1)", action: "4+ players हों तो सोच-समझकर" },
  { rank: "5. Pair / Jodi", combo: "एक ही rank के दो पत्ते (K-K-4)", count: "3,744", chance: "~16.94% (6 में 1)", action: "छोटे pot खेलें, कमज़ोर pair pack करें" },
  { rank: "6. High Card", combo: "बिना मेल के पत्ते", count: "16,440", chance: "~74.39% (लगभग 4 में 3)", action: "बिना chips गँवाए pack करें" },
];

const phases = [
  {
    title: "Phase 1: 24 घंटे का पूरा break",
    text: "एक पूरा दिन न कोई game, न कोई add cash। दिमाग़ को हार की बेचैनी से बाहर आने का समय दें।",
  },
  {
    title: "Phase 2: छोटा बजट, छोटी table",
    text: "एक छोटा बजट तय करें जिसके जाने से आपको फ़र्क न पड़े, और ₹2 या ₹5 boot वाली tables पर लौटें ताकि बिना दबाव के भरोसा वापस आए।",
  },
  {
    title: "Phase 3: Pack करने का नियम",
    text: "लगभग 74% hands high card होते हैं। इस phase में 8 के pair से नीचे के सारे hands pack करें और chips मज़बूत hands के लिए बचाएँ।",
  },
  {
    title: "Phase 4: जीत को अलग रखें",
    text: "अगर session में बजट से ऊपर रकम हो जाए (जैसे 25%), तो उसे UPI से अपने बैंक account में निकालें और session वहीं ख़त्म करें।",
  },
];

const checklist = [
  "हर hand में बजट का 2% से 5% तक ही दाँव",
  "लगातार 3 Show हारने पर session ख़त्म",
  "High card (करीब 74% hands) तुरंत pack",
  "गुस्से या tilt में कभी add cash नहीं",
  "दिन की जीत सीधे बैंक account में",
  "Game को सिर्फ़ मनोरंजन का ख़र्च समझें",
];

const faqs = [
  {
    q: "क्या कोई mod, hack या prediction app से हारे पैसे वापस आ सकते हैं?",
    a: "नहीं। हर deal ऐप के server पर RNG से होती है, इसलिए कोई mod या prediction app पत्ते पहले नहीं बता सकता। Telegram पर ऐसे दावे करने वालों को अपना login, OTP या password कभी न दें।",
  },
  {
    q: "बड़ी हार की सबसे आम वजह क्या है?",
    a: "Tilt में बदले की भावना से खेलना। एक बुरी हार के बाद बिना hand देखे गुस्से में दाँव दोगुना करते जाना ही सबसे बड़ी गलती है।",
  },
  {
    q: "Wallet में कितना बजट रखना ठीक है?",
    a: "जिस table पर खेलते हैं, उसके boot के कम से कम 30 से 40 round जितना। जैसे ₹20 boot वाली table के लिए ₹600 से ₹800।",
  },
  {
    q: "लगातार हार रहा हूँ, अब क्या करूँ?",
    a: "उसी समय ऐप बंद करें और कम से कम 45 मिनट फ़ोन से दूर रहें। अगर हार बड़ी है तो 24 घंटे का break लें, फिर छोटे बजट और छोटी table से ही वापस आएँ।",
  },
  {
    q: "Blind खेलना सस्ता क्यों लगता है पर पड़ता महँगा है?",
    a: "Blind चाल Seen से आधी होती है, पर पत्ते देखे बिना कई चालें चलने से chips pot में जाते रहते हैं। कुछ चालों के बाद पत्ते देखकर फ़ैसला लेना बेहतर है।",
  },
];

export default function TeenPattiMasterLossRecoverHindi() {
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
          Bankroll और limits • हिंदी गाइड
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          Teen Patti Master Mein Budget Kaise Control Kare? Limits, Break और Tilt से बचने का आसान तरीका
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          हार हर card game का हिस्सा है। इस गाइड में जानें कि बजट कैसे तय करें, कब रुकें, tilt को कैसे पहचानें और
          3 पत्तों के असली odds समझकर शांत दिमाग़ से कैसे खेलें।
        </p>
        <p className="text-sm">
          Read in English:{" "}
          <Link href="/blog/teen-patti-master-loss-recover" hrefLang="en-IN" className="text-amber-400 underline">
            Teen Patti Master loss recovery and bankroll guide
          </Link>
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">छोटा जवाब</h2>
        <p>
          खेलने से पहले एक <strong className="text-white">तय बजट</strong> रखें और boot ऐसा चुनें कि बजट में कम से कम 30 boot आ
          जाएँ। लगातार 3 Show हारें तो <strong className="text-white">break लें</strong>, और गुस्से में कभी add cash न करें।
          हारी रकम का पीछा न करें; Teen Patti को मनोरंजन की तरह खेलें, कमाई के ज़रिये की तरह नहीं।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Chips जल्दी क्यों ख़त्म होते हैं: तीन आम आदतें</h2>
        <p>
          बुरे दौर के बाद सबसे पहले अपनी आदतें देखें, अगले बड़े hand का इंतज़ार बाद में:
        </p>
        <div className="space-y-3">
          {habits.map((h) => (
            <div key={h.title} className="bg-slate-900/60 p-5 rounded-xl border border-slate-800">
              <h3 className="font-semibold text-white mb-1">{h.title}</h3>
              <p className="text-sm text-slate-400">{h.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Tilt क्या है और Budget Control में इसे कैसे रोकें</h2>
        <p>
          Tilt वह हालत है जब सोच-समझकर खेलने की जगह झुंझलाहट फ़ैसले लेने लगती है। यह अक्सर किसी बुरी हार के ठीक बाद आता
          है, जैसे जब आपका मज़बूत Sequence किसी दुर्लभ Trail से हार जाए। इसके तीन संकेत:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {tiltSigns.map((t) => (
            <div key={t.title} className="bg-slate-900/60 p-5 rounded-xl border border-slate-800">
              <h3 className="font-semibold text-white mb-1">{t.title}</h3>
              <p className="text-sm text-slate-400">{t.text}</p>
            </div>
          ))}
        </div>
        <div className="bg-slate-900/60 p-5 rounded-xl border border-amber-500/30 space-y-2">
          <h3 className="font-semibold text-white">तुरंत रुकने के तीन नियम</h3>
          <ul className="space-y-2 list-disc pl-6 text-sm">
            <li><strong className="text-white">3 हार पर stop:</strong> लगातार तीन बड़े Show हारें तो उसी समय ऐप बंद करें।</li>
            <li><strong className="text-white">45 मिनट का break:</strong> फ़ोन पूरी तरह साइड में रखें और मन शांत होने दें।</li>
            <li><strong className="text-white">परेशानी में add cash नहीं:</strong> गुस्से या बेचैनी में कभी payment ऐप खोलकर recharge न करें।</li>
          </ul>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">3 पत्तों के असली odds</h2>
        <p>
          52 पत्तों की एक deck से तीन पत्तों के ठीक <strong className="text-white">22,100 combinations</strong> बनते हैं। दाँव लगाने से
          पहले ये odds समझ लें। Ranking विस्तार से देखनी हो तो{" "}
          <Link href="/blog/teen-patti-sequence-list" className="text-amber-400 underline">Teen Patti sequence list</Link> और{" "}
          <Link href="/blog/teen-patti-probability-hindi" className="text-amber-400 underline">Teen Patti probability हिंदी गाइड</Link>{" "}
          पढ़ें।
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900 text-slate-400">
              <tr>
                <th className="p-3">Hand</th>
                <th className="p-3">पत्ते</th>
                <th className="p-3">कुल combos</th>
                <th className="p-3">Chance</th>
                <th className="p-3">क्या करें</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {odds.map((o) => (
                <tr key={o.rank}>
                  <td className="p-3 text-white">{o.rank}</td>
                  <td className="p-3">{o.combo}</td>
                  <td className="p-3">{o.count}</td>
                  <td className="p-3">{o.chance}</td>
                  <td className="p-3">{o.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-slate-400">
          मतलब हर चार में से लगभग तीन hands में कोई जोड़ी तक नहीं होती। इसलिए pack करना हार नहीं, समझदारी है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">बुरे दौर के बाद वापसी का 4-step प्लान</h2>
        <p>
          यह प्लान हारी रकम वापस लाने का तरीका नहीं है। इसका मकसद है कि आप शांत होकर, छोटे बजट के साथ और साफ़ नियमों से
          दोबारा खेलें।
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {phases.map((p) => (
            <div key={p.title} className="bg-slate-900/60 p-5 rounded-xl border border-slate-800">
              <h3 className="font-semibold text-white mb-1">{p.title}</h3>
              <p className="text-sm text-slate-400">{p.text}</p>
            </div>
          ))}
        </div>
        <p>
          Game के बुनियादी नियम दोबारा देखने हों तो{" "}
          <Link href="/blog/teen-patti-master-kaise-khele" className="text-amber-400 underline">Teen Patti Master कैसे खेलें</Link>{" "}
          पढ़ें, और पैसे निकालने के स्टेप{" "}
          <Link href="/blog/teen-patti-master-withdrawal-hindi" className="text-amber-400 underline">withdrawal हिंदी गाइड</Link> में
          हैं।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Budget Control की checklist</h2>
        <ul className="space-y-2 list-disc pl-6">
          {checklist.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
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
