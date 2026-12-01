import React from "react";
import Link from "next/link";

export const meta = {
  title: "Rummy Circle Review: 13 card नियम और टिप्स (हिंदी)",
  description:
    "Rummy Circle के 13 card rummy नियम, Points, Pool और Deals formats, tournaments और pure sequence के आसान टिप्स हिंदी में, साथ में Teen Patti की तुलना भी।",
};

const checklist = [
  {
    id: "pure",
    title: "Pure Sequence",
    text: "एक ही suit के कम से कम 3 लगातार पत्ते, बिना joker के।",
  },
  {
    id: "second",
    title: "दूसरी Sequence ज़रूरी",
    text: "दूसरी sequence pure हो सकती है, या joker से बनी impure sequence भी।",
  },
  {
    id: "wrong-show",
    title: "Wrong Show",
    text: "Pure sequence के बिना declare करना wrong show है, और इसमें flat 80 points की penalty लगती है।",
  },
];

const comparison = [
  { feature: "Cards", rummy: "13 cards (2 decks)", teen: "3 cards (1 deck)" },
  { feature: "Round time", rummy: "5 से 15 मिनट", teen: "30 से 60 सेकंड" },
  { feature: "Gameplay basis", rummy: "Planning और grouping", teen: "Psychology और bluffing" },
];

const steps = [
  "Lobby में format और entry level चुनें। हर खिलाड़ी को 13 पत्ते मिलते हैं।",
  "एक पत्ता open pile शुरू करने के लिए खुलता है, और इस deal के लिए एक पत्ता random तरीके से wild joker चुना जाता है।",
  "अपनी turn पर closed deck या open pile से एक पत्ता उठाएँ।",
  "एक पत्ता open pile पर discard करें, ताकि आपके पास हमेशा 13 पत्ते रहें।",
  "Group buttons का इस्तेमाल करके पत्ते खींचें और sequences व sets बनाते रहें।",
  "जब हर पत्ता valid group में हो, तो आखिरी पत्ता Finish slot में डालकर declare करें। Game आपका hand जाँचता है और round का score करता है।",
];

const groups = [
  {
    id: "pure-seq",
    name: "Pure sequence",
    text: "एक suit के तीन या ज़्यादा लगातार पत्ते, बिना joker के, जैसे 4♠ 5♠ 6♠। Declare करने के लिए कम से कम एक चाहिए।",
  },
  {
    id: "impure-seq",
    name: "Impure sequence",
    text: "एक suit के लगातार पत्ते, जिनमें कोई gap joker भरता है, जैसे 7♥ 8♥ joker।",
  },
  {
    id: "set",
    name: "Set",
    text: "एक ही rank के तीन या चार पत्ते, अलग-अलग suit के, जैसे Q♣ Q♦ Q♥। Joker set को पूरा कर सकता है।",
  },
  {
    id: "valid",
    name: "Valid hand",
    text: "कम से कम दो sequences (उनमें से एक pure), और बाकी हर पत्ता किसी sequence या set में।",
  },
];

const formats = [
  {
    id: "points",
    name: "Points Rummy",
    text: "एक छोटा और तेज़ deal। जीतने वाला बाकी खिलाड़ियों से points लेता है, इसलिए यह सबसे तेज़ format है।",
  },
  {
    id: "pool",
    name: "Pool Rummy",
    text: "कई deals तक खिलाड़ी बने रहते हैं, जब तक points limit (अक्सर 101 या 201) तक कोई न पहुँचे। आख़िर में बचा खिलाड़ी pool जीतता है।",
  },
  {
    id: "deals",
    name: "Deals Rummy",
    text: "तय संख्या में deals खेले जाते हैं। अंत में जिसके पास सबसे ज़्यादा chips हों, वह जीतता है।",
  },
];

const faqs = [
  {
    q: "Rummy Circle में कितने पत्ते बाँटे जाते हैं?",
    a: "Rummy Circle 13 card Indian Rummy खेलता है। हर खिलाड़ी को 13 पत्ते मिलते हैं, जिन्हें वह valid sequences और sets में लगाता है।",
  },
  {
    q: "13 card rummy में valid declaration के लिए क्या चाहिए?",
    a: "कम से कम दो sequences चाहिए, और उनमें से एक pure sequence होनी चाहिए। यानी एक ही suit के तीन या ज़्यादा लगातार पत्ते, बिना joker के। बाकी पत्ते sequences या sets में हो सकते हैं।",
  },
  {
    q: "Rummy Circle पर कौन से rummy formats खेले जा सकते हैं?",
    a: "मुख्य formats हैं Points Rummy (एक तेज़ deal), Pool Rummy (points limit पर खिलाड़ी बाहर होते हैं) और Deals Rummy (तय संख्या में deals), साथ में tournaments भी।",
  },
  {
    q: "Rummy Teen Patti से कैसे अलग है?",
    a: "Rummy 13 card का खेल है, जिसमें कई turns में sequences और sets की योजना बनती है, इसलिए rounds लंबे होते हैं। Teen Patti तेज़ 3 card का खेल है, जहाँ Blind, Chaal और Show लगभग एक मिनट में हर हाथ तय करते हैं।",
  },
];

export default function RummyCircleGameHindi() {
  return (
    <article className="max-w-4xl mx-auto py-6 text-slate-300 font-sans leading-relaxed space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            inLanguage: "hi-IN",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />

      <header className="space-y-5 border-b border-slate-800 pb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
          Rummy Circle review • हिंदी गाइड
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          Rummy Circle Review: 13 card नियम, tournaments और टिप्स हिंदी में
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          Rummy Circle एक Android ऐप है, जिसमें आप असली खिलाड़ियों के साथ 13 card rummy खेलते हैं। इसमें daily tournaments
          और practice tables मिलते हैं। यह गाइड 13 card के नियम, Points, Pool और Deals formats, और नए खिलाड़ियों के लिए आसान
          टिप्स एक जगह समझाती है।
        </p>
        <p className="text-sm bg-slate-900/70 border border-slate-800 rounded-xl p-4">
          ध्यान दें: इस पेज का download button Teen Patti Master install करता है, जो एक अलग 3 पत्ती गेम है। हम Rummy Circle
          distribute नहीं करते, इसलिए Rummy Circle को सिर्फ़ उसके developer की official website या app store से download करें।
        </p>
        <p className="text-sm">
          Read in English:{" "}
          <Link href="/games/rummy-circle" hrefLang="en-IN" className="text-amber-400 underline">
            Rummy Circle review
          </Link>
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">छोटा जवाब</h2>
        <p>
          <strong className="text-white">Rummy Circle</strong> एक 13 card Indian Rummy ऐप है। हर खिलाड़ी 13 पत्ते लेकर उन्हें
          valid sequences और sets में लगाता है। Declare करने के लिए कम से कम एक <strong className="text-white">pure sequence</strong>{" "}
          ज़रूरी है। Points, Pool और Deals formats के साथ regular tournaments मिलते हैं, और practice tables पर नियम सीखना सबसे
          आसान है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Rummy Circle क्या है?</h2>
        <p>
          Rummy Circle भारत के जाने-माने online 13 card rummy ऐप्स में से एक है। आप पूरे भारत के खिलाड़ियों के खिलाफ़ real time
          में खेलते हैं, Points और Pool formats में, और regular tournaments में भी। Practice tables पहले नियम सीखने में मदद
          करती हैं।
        </p>
        <ul className="space-y-2 list-disc pl-6">
          <li>13 card formats</li>
          <li>Daily tournaments</li>
          <li>Quick matching</li>
          <li>Practice tables</li>
        </ul>
        <p>
          Rummy नया है? तो हमारी{" "}
          <Link href="/blog/rummy-kaise-khele" className="text-amber-400 underline">Rummy kaise khele हिंदी गाइड</Link> में हर
          13 card नियम और card की तस्वीरें हिंदी में मिलेंगी।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">13 card नियम की checklist</h2>
        <div className="space-y-3">
          {checklist.map((c) => (
            <div key={c.id} className="bg-slate-900/60 p-5 rounded-xl border border-slate-800">
              <h3 className="font-semibold text-white mb-1">{c.title}</h3>
              <p className="text-sm text-slate-400">{c.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Rummy Circle बनाम Teen Patti Master: गति की तुलना</h2>
        <p>
          Rummy एक धीमा, योजना वाला खेल है, जबकि Teen Patti Master में 30 से 45 सेकंड के rounds मिलते हैं। अगर आपके पास समय है
          तो rummy चुनें, और जल्दी मज़े के लिए 3 पत्ती।
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900 text-slate-400">
              <tr>
                <th className="p-3">फ़ीचर</th>
                <th className="p-3">Rummy Circle (13 Cards)</th>
                <th className="p-3">Teen Patti Master (3 Cards)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {comparison.map((c) => (
                <tr key={c.feature}>
                  <td className="p-3 text-white">{c.feature}</td>
                  <td className="p-3">{c.rummy}</td>
                  <td className="p-3">{c.teen}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">खेलने का तरीका, step by step</h2>
        <ol className="space-y-2 list-decimal pl-6">
          {steps.map((s, i) => (
            <li key={`step-${i}`}>{s}</li>
          ))}
        </ol>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Sequences और sets समझें</h2>
        <div className="space-y-3">
          {groups.map((g) => (
            <div key={g.id} className="bg-slate-900/60 p-5 rounded-xl border border-slate-800">
              <h3 className="font-semibold text-white mb-1">{g.name}</h3>
              <p className="text-sm text-slate-400">{g.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Points, Pool और Deals: तीनों formats</h2>
        <div className="space-y-3">
          {formats.map((f) => (
            <div key={f.id} className="bg-slate-900/60 p-5 rounded-xl border border-slate-800">
              <h3 className="font-semibold text-white mb-1">{f.name}</h3>
              <p className="text-sm text-slate-400">{f.text}</p>
            </div>
          ))}
        </div>
        <p>
          Table पर बैठने से पहले उसकी rules screen एक बार ज़रूर देखें, ताकि format का तरीका पहले से साफ़ रहे।
          इसके बारे में विस्तार से जानने के लिए हमारे{" "}
          <Link href="/blog/pool-rummy-hindi" className="text-amber-400 underline">Pool rummy हिंदी गाइड</Link> पर जाएँ।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">नए rummy खिलाड़ियों के लिए टिप्स</h2>
        <p>
          पहले अपनी pure sequence बनाएँ। उसके बिना sets से भरा हाथ भी declare नहीं हो सकता। बीच के पत्ते जैसे 5, 6 और 7 रखें,
          क्योंकि ये Ace या King की तुलना में ज़्यादा sequences से जुड़ते हैं। Pure sequence के लिए हमारी{" "}
          <Link href="/blog/pure-sequence-rummy-hindi" className="text-amber-400 underline">pure sequence rummy हिंदी गाइड</Link>{" "}
          देखें।
        </p>
        <p>
          जो high cards आप इस्तेमाल नहीं कर रहे, उन्हें जल्दी discard करें, क्योंकि अगर कोई और declare करे तो हर face card 10
          points का गिना जाता है। Open pile से आपके विरोधी क्या उठा रहे हैं, इस पर नज़र रखें, और वे पत्ते उन्हें न दें जिन्हें
          वे जोड़ रहे हैं।
        </p>
        <p>
          Rummy में योजना कई turns में काम आती है। अगर आपको लगभग एक मिनट वाले तेज़ rounds पसंद हैं, तो Teen Patti Master की lobby
          में 3 पत्ती भी आज़माएँ। Teen Patti की शुरुआत के लिए हमारी{" "}
          <Link href="/blog/teen-patti-master-kaise-khele" className="text-amber-400 underline">Teen Patti Master kaise khele गाइड</Link>{" "}
          पढ़ें।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">कानूनी जानकारी</h2>
        <p>
          भारत के 2025 Online Gaming Act के बारे में ताज़ा जानकारी के लिए हमारा{" "}
          <Link href="/blog/is-teen-patti-master-legal-hindi" className="text-amber-400 underline">कानून पर हिंदी पेज</Link> देखें।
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
