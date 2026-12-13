import React from "react";
import Link from "next/link";
import PlayingCard from "@/app/components/PlayingCard";

const faqs = [
  {
    q: "Joker Teen Patti क्या है?",
    a: "Joker Teen Patti classic Teen Patti ही है, बस इसमें wild card जुड़ जाते हैं। Open joker (hukam) वाले version में पत्ते बँटने से पहले एक पत्ता खोला जाता है, और उस नंबर का हर पत्ता सभी खिलाड़ियों के लिए wild बन जाता है।",
  },
  {
    q: "Teen Patti में hukam का मतलब क्या है?",
    a: "Hukam खुले joker पत्ते का आम देसी नाम है। यह वह पत्ता है जो deal से पहले खोलकर रखा जाता है, और उसके नंबर वाले सारे पत्ते table पर सबके लिए joker का काम करते हैं।",
  },
  {
    q: "Low Joker और High Joker में क्या फ़र्क है?",
    a: "Lowest Joker में हर खिलाड़ी के अपने हाथ का सबसे छोटा पत्ता wild होता है। Highest Joker में हर खिलाड़ी के अपने हाथ का सबसे बड़ा पत्ता wild होता है। दोनों में हर हाथ को एक joker मिलता है, इसलिए pair बहुत आम होते हैं और Trail बनाना आसान हो जाता है।",
  },
  {
    q: "क्या Joker Teen Patti में hand ranking बदलती है?",
    a: "नहीं। Classic order वही रहता है: Trail, Pure Sequence, Sequence, Colour, Pair, High Card। Betting, Blind और Seen खेल, Side Show और Show भी classic Teen Patti जैसे ही चलते हैं।",
  },
  {
    q: "Joker Teen Patti में Trail कितनी बार आता है?",
    a: "Open joker (hukam) में Trail 1.96% हाथों में आता है, यानी लगभग 51 में एक बार, जबकि classic Teen Patti में 425 में एक बार। Lowest Joker और Highest Joker में यह 17.18% है, लगभग 6 में से 1, और वहाँ High Card हाथ बनता ही नहीं।",
  },
  {
    q: "क्या joker से बना Trail असली Trail को हराता है?",
    a: "यह ऐप पर निर्भर करता है। कुछ tables असली Trail को ऊपर रखती हैं और कुछ दोनों को बराबर मानती हैं। खेलने से पहले अपनी table की rules screen एक बार देख लें।",
  },
];

const compare = [
  ["Open Joker (Hukam)", "Deal से पहले खोला गया एक पत्ता", "उस नंबर का हर पत्ता, सभी खिलाड़ियों के लिए", "सिर्फ़ कुछ हाथों में joker होता है"],
  ["Lowest Joker (Low Wild)", "आपका अपना हाथ", "आपका सबसे छोटा पत्ता (pair हो तो दोनों पत्ते)", "हर हाथ में joker होता है"],
  ["Highest Joker (High Wild)", "आपका अपना हाथ", "आपका सबसे बड़ा पत्ता", "हर हाथ में joker होता है"],
];

export default function JokerTeenPattiHindi() {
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
          Joker नियम • हिंदी गाइड
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          Joker Teen Patti Kaise Khele? Open Joker (Hukam), Low Joker और High Joker के नियम आसान हिंदी में
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          Joker Teen Patti में classic खेल के साथ wild card जुड़ जाते हैं। Wild card आपकी ज़रूरत के किसी भी पत्ते की जगह ले
          सकता है, इसलिए Trail और sequence जैसे बड़े हाथ यहाँ कहीं ज़्यादा बार बनते हैं। नीचे समझिए कि open joker (hukam) कैसे
          काम करता है, उसके दो भाई Lowest Joker और Highest Joker कैसे अलग हैं, और हर एक में अपना हाथ कैसे पढ़ें।
        </p>
        <p className="text-sm">
          Read in English:{" "}
          <Link href="/blog/joker-teen-patti" hrefLang="en-IN" className="text-amber-400 underline">
            Joker Teen Patti rules
          </Link>
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">छोटा जवाब</h2>
        <p>
          <strong className="text-white">Joker Teen Patti</strong> में deal से पहले एक पत्ता खोला जाता है और उस नंबर का हर
          पत्ता सबके लिए wild बन जाता है। <strong className="text-white">Lowest Joker</strong> में आपका सबसे छोटा पत्ता wild
          होता है, और <strong className="text-white">Highest Joker</strong> में आपका सबसे बड़ा पत्ता। Hand ranking, betting,
          Side Show और Show सब classic Teen Patti जैसे ही रहते हैं। Open joker में Trail{" "}
          <strong className="text-white">लगभग 51 हाथों में एक बार (1.96%)</strong> आता है, classic से आठ गुना ज़्यादा; Low और High
          Joker में <strong className="text-white">लगभग 6 में से 1 बार (17.18%)</strong>।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Joker Teen Patti क्या है?</h2>
        <p>
          Joker Teen Patti सबसे लोकप्रिय{" "}
          <Link href="/blog/teen-patti-variations-hindi" className="text-amber-400 underline">Teen Patti variations</Link> में
          से एक है। हर खिलाड़ी को अब भी तीन पत्ते मिलते हैं, और हाथ उसी classic order में चलते हैं:{" "}
          <strong className="text-white">Trail, Pure Sequence, Sequence, Colour, Pair, High Card</strong>। फ़र्क बस इतना है
          कि कुछ पत्ते joker बन जाते हैं। Joker कोई भी पत्ता बन सकता है, इसलिए आप उसे वही पत्ता मानते हैं जिससे आपका हाथ सबसे
          अच्छा बने।
        </p>
        <p>
          Betting भी classic खेल जैसी ही है। आप Blind या Seen खेल सकते हैं, Side Show माँग सकते हैं और Show उसी तरह बुला सकते
          हैं जैसे हमेशा करते हैं। हाथों का order दोबारा देखना हो तो हमारी{" "}
          <Link href="/blog/teen-patti-sequence-list" className="text-amber-400 underline">Teen Patti sequence list</Link> देखें।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Open joker (hukam) कैसे काम करता है</h2>
        <p>
          पत्ते बँटने से पहले table पर एक पत्ता खोलकर रखा जाता है। यही joker पत्ता है, जिसे अक्सर{" "}
          <strong className="text-white">hukam</strong> कहते हैं। उसी नंबर का हर पत्ता table पर बैठे हर खिलाड़ी के लिए wild बन
          जाता है।
        </p>
        <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 space-y-3">
          <p className="font-semibold text-white">उदाहरण: joker पत्ता 9 है</p>
          <p className="flex flex-wrap items-center gap-3">
            <span>Joker पत्ता:</span>
            <span className="inline-flex gap-1.5"><PlayingCard rank="9" suit="♦" small /></span>
          </p>
          <p>
            अब चारों 9 wild हैं। अगर आपके पास दो 9 और कोई भी तीसरा पत्ता है, तो आपका Trail पहले से बन चुका है:
          </p>
          <span className="inline-flex gap-1.5">
            <PlayingCard rank="9" suit="♠" small />
            <PlayingCard rank="9" suit="♥" small />
            <PlayingCard rank="4" suit="♣" small />
          </span>
          <p>दोनों 9 यहाँ 4 का काम करते हैं, इसलिए यह हाथ Trail (4-4-4) की तरह खेलता है।</p>
        </div>
        <p>
          <strong className="text-white">सबसे पहले joker पत्ता देखें।</strong> उसे देखते ही अपने पत्तों में वही नंबर ढूँढें।
          एक भी wild card होने से आपके हाथ की ताकत बदल जाती है, क्योंकि वह pair, sequence या colour की कमी पूरी कर सकता है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Lowest Joker (Low Wild) के नियम</h2>
        <p>
          Lowest Joker में कोई पत्ता खोला नहीं जाता। इसकी जगह हर खिलाड़ी के अपने हाथ का सबसे छोटा पत्ता उसका joker बन जाता है।
          अगर सबसे छोटा पत्ता किसी pair का हिस्सा है, तो उस pair के दोनों पत्ते joker का काम करते हैं।
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 space-y-3">
            <span className="inline-flex gap-1.5">
              <PlayingCard rank="A" suit="♠" small />
              <PlayingCard rank="K" suit="♥" small />
              <PlayingCard rank="K" suit="♦" small />
            </span>
            <p className="text-sm">
              दोनों King सबसे छोटे पत्ते हैं, इसलिए दोनों joker बन जाते हैं। हाथ बन जाता है{" "}
              <strong className="text-white">A-A-A</strong>।
            </p>
          </div>
          <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 space-y-3">
            <span className="inline-flex gap-1.5">
              <PlayingCard rank="A" suit="♣" small />
              <PlayingCard rank="K" suit="♠" small />
              <PlayingCard rank="2" suit="♥" small />
            </span>
            <p className="text-sm">
              यहाँ 2 joker है। यह <strong className="text-white">A-K-A</strong> यानी Aces का pair बना सकता है, या joker से
              जो भी सबसे अच्छा हाथ बने।
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Highest Joker (High Wild) के नियम</h2>
        <p>
          Highest Joker में यही तरीका उल्टा चलता है: हर खिलाड़ी के हाथ का सबसे बड़ा पत्ता wild होता है। यहाँ छोटे पत्तों की
          कीमत बढ़ जाती है, क्योंकि वे जैसे हैं वैसे ही रहते हैं और ऊपर वाला पत्ता आपकी ज़रूरत पूरी करता है।
        </p>
        <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 space-y-3">
          <span className="inline-flex gap-1.5">
            <PlayingCard rank="2" suit="♠" small />
            <PlayingCard rank="3" suit="♦" small />
            <PlayingCard rank="K" suit="♣" small />
          </span>
          <p className="text-sm">
            King सबसे बड़ा पत्ता है, इसलिए वह wild है। हाथ में पहले से 2 और 3 हैं, तो King मिलकर{" "}
            <strong className="text-white">sequence</strong> पूरा कर सकता है।
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Open Joker vs Low Joker vs High Joker</h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-sm min-w-[600px]">
            <thead className="bg-slate-900 text-amber-300">
              <tr>
                <th className="p-3">Game</th>
                <th className="p-3">Joker कहाँ से आता है</th>
                <th className="p-3">कौन से पत्ते wild हैं</th>
                <th className="p-3">Joker किसके पास होता है</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {compare.map(([g, from, wild, who]) => (
                <tr key={g}>
                  <td className="p-3 font-semibold text-white">{g}</td>
                  <td className="p-3">{from}</td>
                  <td className="p-3">{wild}</td>
                  <td className="p-3">{who}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Joker आने से हाथ की ताकत कैसे बदलती है</h2>
        <ul className="space-y-3 list-disc pl-6">
          <li>
            <strong className="text-white">Open joker:</strong> सिर्फ़ उन्हीं खिलाड़ियों को wild card मिलता है जिनके पास joker
            नंबर का पत्ता है। एक या दो joker वाला हाथ बिना joker वाले हाथों से आगे निकल जाता है।
          </li>
          <li>
            <strong className="text-white">Low और High Joker:</strong> हर हाथ में एक wild card होता है, इसलिए pair बहुत आम हैं
            और Trail बनाना काफ़ी आसान है। सादा pair यहाँ classic खेल के मुकाबले कमज़ोर हाथ माना जाता है।
          </li>
          <li>
            <strong className="text-white">Ranking classic ही रहती है:</strong> Trail अब भी Pure Sequence को हराता है, और
            Sequence अब भी Colour को। बदलता सिर्फ़ यह है कि ये हाथ बनते कैसे हैं।
          </li>
        </ul>
        <h3 className="text-xl font-semibold text-white">हर joker game में हर हाथ के सटीक odds</h3>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-sm min-w-[600px]">
            <caption className="sr-only">हर category में सभी संभव हाथों का हिस्सा, classic और तीन joker games</caption>
            <thead className="bg-slate-900 text-amber-300">
              <tr><th scope="col" className="p-3">हाथ</th><th scope="col" className="p-3 text-right">Classic</th><th scope="col" className="p-3 text-right">Open joker</th><th scope="col" className="p-3 text-right">Low Joker</th><th scope="col" className="p-3 text-right">High Joker</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800 tabular-nums">
              <tr><th scope="row" className="p-3 text-white font-semibold">Trail</th><td className="p-3 text-right">0.24%</td><td className="p-3 text-right">1.96%</td><td className="p-3 text-right">17.18%</td><td className="p-3 text-right">17.18%</td></tr>
              <tr><th scope="row" className="p-3 text-white font-semibold">Pure Sequence</th><td className="p-3 text-right">0.22%</td><td className="p-3 text-right">1.40%</td><td className="p-3 text-right">8.83%</td><td className="p-3 text-right">8.76%</td></tr>
              <tr><th scope="row" className="p-3 text-white font-semibold">Sequence</th><td className="p-3 text-right">3.26%</td><td className="p-3 text-right">6.32%</td><td className="p-3 text-right">26.50%</td><td className="p-3 text-right">26.28%</td></tr>
              <tr><th scope="row" className="p-3 text-white font-semibold">Colour</th><td className="p-3 text-right">4.96%</td><td className="p-3 text-right">6.63%</td><td className="p-3 text-right">11.87%</td><td className="p-3 text-right">11.95%</td></tr>
              <tr><th scope="row" className="p-3 text-white font-semibold">Pair</th><td className="p-3 text-right">16.94%</td><td className="p-3 text-right">22.97%</td><td className="p-3 text-right">35.62%</td><td className="p-3 text-right">35.84%</td></tr>
              <tr><th scope="row" className="p-3 text-white font-semibold">High Card</th><td className="p-3 text-right">74.39%</td><td className="p-3 text-right">60.73%</td><td className="p-3 text-right">0%</td><td className="p-3 text-right">0%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-slate-400">
          हमने हर संभव हाथ गिना, और joker को हमेशा सबसे अच्छे तरीके से इस्तेमाल किया। Open joker: एक पत्ता खोला जाता है और उस
          नंबर के बाकी तीन पत्ते wild होते हैं; हर खुले पत्ते पर औसत (1,082,900 हाथ)। लगभग 6 में से 1 हाथ (16.95%) में कम से कम
          एक open joker होता है। सभी variations की तुलना{" "}
          <Link href="/tools/teen-patti-variation-odds" className="text-amber-400 underline">Teen Patti variation odds</Link> पेज पर देखें।
        </p>
        <p>
          कुछ बारीकियों में ऐप्स अलग-अलग होते हैं। कुछ ऐप नंबर की जगह joker suit चुनते हैं, tie-break के नियम अलग हो सकते हैं,
          और joker से बना Trail असली Trail को हराता है या नहीं, यह भी अलग-अलग तय होता है। पहला हाथ खेलने से पहले table की rules
          screen खोल लें, ताकि आपको ठीक-ठीक पता हो कि आपका game कैसे चलता है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Joker Teen Patti खेलने के टिप्स</h2>
        <ul className="space-y-2 list-disc pl-6">
          <li>Open joker games में <strong className="text-white">पहले joker पत्ता देखें</strong>, फिर अपने हाथ में वही नंबर ढूँढें।</li>
          <li><strong className="text-white">Joker को सबसे अच्छा पत्ता मानें</strong>: पहले Trail की कोशिश करें, फिर sequence, फिर colour, फिर pair।</li>
          <li><strong className="text-white">Low और High Joker में अपना पैमाना ऊँचा रखें।</strong> जब हर हाथ में joker है, तो बड़ा दाँव लगाने से पहले कम से कम sequence का लक्ष्य रखें।</li>
          <li><strong className="text-white">Highest Joker में छोटे पत्तों की कद्र करें</strong> और Lowest Joker में बड़े पत्तों की, क्योंकि यही पत्ते अपनी जगह पक्के रहते हैं।</li>
          <li><strong className="text-white">पहले free tables पर practice करें</strong>, ताकि अंदाज़ा हो जाए कि joker कितनी बार आते हैं।</li>
        </ul>
        <p>
          Wild card का और मज़ा चाहिए तो{" "}
          <Link href="/blog/ak47-teen-patti-hindi" className="text-amber-400 underline">AK47 Teen Patti</Link> आज़माएँ, या ranking
          उल्टी करके खेलें{" "}
          <Link href="/blog/muflis-teen-patti-hindi" className="text-amber-400 underline">Muflis Teen Patti</Link> में। ऐप की
          बुनियादी बातें हमारी{" "}
          <Link href="/blog/teen-patti-master-kaise-khele" className="text-amber-400 underline">Teen Patti Master kaise khele गाइड</Link>{" "}
          में हैं।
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
