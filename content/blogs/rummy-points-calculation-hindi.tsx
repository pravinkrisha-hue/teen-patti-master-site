import React from "react";
import Link from "next/link";
import RummyCalculator from "@/app/components/tools/RummyCalculator";

const faqs = [
  {
    q: "Rummy में Ace के कितने points होते हैं?",
    a: "13 card Indian rummy में बिना group वाला Ace 10 points का होता है, King, Queen और Jack की तरह। दूसरे rummy games में points अलग हो सकते हैं, इसलिए उस game के नियम देख लें।",
  },
  {
    q: "Rummy में points कैसे गिने जाते हैं?",
    a: "Deal खत्म होने पर जीतने वाले के 0 points होते हैं। बाकी हर खिलाड़ी उन पत्तों को जोड़ता है जो किसी valid sequence या set में नहीं हैं: A, K, Q और J 10-10 points के, 2 से 10 नंबर वाले पत्ते अपने नंबर जितने, और joker 0। एक deal का total 80 पर रुकता है।",
  },
  {
    q: "क्या rummy points में joker गिने जाते हैं?",
    a: "Joker 0 points के होते हैं, इसलिए हाथ में बचा joker total में कुछ नहीं जोड़ता। इसमें deal का wild joker और printed jokers, दोनों आते हैं।",
  },
  {
    q: "एक rummy deal में ज़्यादा से ज़्यादा कितने points लग सकते हैं?",
    a: "एक खिलाड़ी एक deal में ज़्यादा से ज़्यादा 80 points खो सकता है। अगर बिना group वाले पत्तों का जोड़ 80 से ऊपर जाए, तो score 80 पर रुक जाता है। गलत show पर भी 80 points लगते हैं।",
  },
  {
    q: "Rummy में drop के कितने points लगते हैं?",
    a: "पहला पत्ता उठाने से पहले छोड़ने वाले First drop पर 20 points लगते हैं। पहला पत्ता उठाने के बाद छोड़ने वाले Middle drop पर 40 points लगते हैं। ये रकम तय होती है और हाथ के पत्तों पर निर्भर नहीं करती।",
  },
  {
    q: "अगर मेरे पास pure sequence न हो तो points का क्या होता है?",
    a: "ज़्यादातर tables पर, deal खत्म होते समय अगर आपके पास valid pure sequence नहीं है, तो आपके सारे पत्ते गिने जाते हैं, फिर भी 80 पर रुककर। पक्का करने के लिए अपनी table की rules screen देख लें।",
  },
];

const cardValues: [string, string][] = [
  ["Ace, King, Queen, Jack", "10-10 points"],
  ["नंबर वाले पत्ते 2 से 10", "नंबर जितने points"],
  ["Jokers (wild और printed)", "0 points"],
  ["Deal जीतने वाला", "0 points"],
  ["एक deal का maximum", "80 points"],
];

const dropsAndShows: [string, string][] = [
  ["First drop (पत्ता उठाने से पहले)", "20 points"],
  ["Middle drop (पत्ता उठाने के बाद)", "40 points"],
  ["Wrong show (जैसे pure sequence के बिना declare करना)", "80 points"],
];

const example1: [string, string, string][] = [
  ["K♠", "10", "10"],
  ["2♦", "2", "12"],
  ["J♥", "10", "22"],
  ["Q♥", "10", "32"],
];

const example2: [string, string, string][] = [
  ["K♠", "10", "10"],
  ["Q♦", "10", "20"],
  ["J♣", "10", "30"],
  ["10♥", "10", "40"],
  ["A♦", "10", "50"],
  ["K♥", "10", "60"],
  ["Q♣", "10", "70"],
  ["J♦", "10", "80"],
  ["9♥", "9", "89"],
  ["6♠", "6", "95"],
  ["4♦", "4", "99"],
  ["3♥", "3", "102"],
  ["2♣", "2", "104"],
];

const example3: [string, string, string][] = [
  ["Printed joker", "0", "0"],
  ["K♦", "10", "10"],
  ["4♠", "4", "14"],
  ["8♣", "8", "22"],
  ["2♥", "2", "24"],
  ["A♠", "10", "34"],
  ["J♣", "10", "44"],
];

const th = "p-3 text-left text-xs text-amber-300 font-semibold";

function CardTable({ rows, total, totalLabel }: { rows: [string, string, string][]; total: string; totalLabel: string }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-800">
      <table className="w-full text-sm min-w-[420px]">
        <thead className="bg-slate-900/80">
          <tr>
            <th className={th}>बिना group वाला पत्ता</th>
            <th className={th}>Points</th>
            <th className={th}>चलता total</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800">
          {rows.map(([c, p, r]) => (
            <tr key={c}>
              <td className="p-3 text-white">{c}</td>
              <td className="p-3">{p}</td>
              <td className="p-3">{r}</td>
            </tr>
          ))}
          <tr className="bg-slate-900/60">
            <td className="p-3 font-semibold text-white">{totalLabel}</td>
            <td className="p-3 font-semibold text-white" colSpan={2}>{total}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default function RummyPointsCalculationHindi() {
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
          Rummy rules • हिंदी गाइड
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          Rummy Points Kaise Count Hote Hain? Card value, 80 cap और 3 उदाहरण
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          Deal खत्म होने पर बाकी खिलाड़ी वो पत्ते जोड़ते हैं जो किसी valid group में नहीं रख पाए। यही totals तय करते हैं कि
          points rummy और pool rummy में कौन आगे है। इस गाइड में card values की table, 80 points की cap, drop के points और
          गलत show का नियम समझाया गया है, और तीन उदाहरण हैं जिनमें हर पत्ता और उसका total दिया गया है।
        </p>
        <p className="text-sm">
          Read in English:{" "}
          <Link href="/blog/rummy-points-calculation" hrefLang="en-IN" className="text-amber-400 underline">
            Rummy points calculation: card values, 80 cap and examples
          </Link>
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">छोटा जवाब</h2>
        <p>
          बिना group वाले पत्ते <strong className="text-white">A, K, Q और J के 10-10 points</strong> के गिने जाते हैं, 2 से
          10 नंबर अपने नंबर जितने, और <strong className="text-white">joker 0</strong>। Deal जीतने वाले के 0 points होते हैं।
          एक deal में ज़्यादा से ज़्यादा <strong className="text-white">80 points</strong> लगते हैं। First drop 20, middle
          drop 40, और गलत show 80 points का होता है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Rummy points calculator और score sheet</h2>
        <p>एक हाथ के बचे हुए पत्ते गिनें, फिर 2 से 6 खिलाड़ियों का total रखें। इसमें इसी guide के 13 card rummy वाले points हैं।</p>
        <RummyCalculator lang="hi" />
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Card values: पत्तों के points</h2>
        <p>
          Points सिर्फ़ उन पत्तों के गिने जाते हैं जो किसी valid sequence या set में नहीं हैं। Group में रखा पत्ता चाहे कोई भी
          हो, उसके 0 points होते हैं। बचा हुआ Ace भी 10 points का गिना जाता है, जैसे बचा हुआ King।
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[420px]">
            <thead className="bg-slate-900/80">
              <tr><th className={th}>पत्ता या स्थिति</th><th className={th}>Points</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {cardValues.map(([k, v]) => (
                <tr key={k}><td className="p-3 text-white">{k}</td><td className="p-3">{v}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">एक deal का total कैसे निकलता है</h2>
        <ol className="space-y-2 list-decimal pl-6">
          <li><strong className="text-white">जीतने वाला valid hand declare करता है</strong> और उसके 0 points होते हैं।</li>
          <li><strong className="text-white">बाकी हर खिलाड़ी अपने बिना group वाले पत्ते गिनता है।</strong> Group वाले पत्ते छोड़ दिए जाते हैं।</li>
          <li><strong className="text-white">Card values जोड़ें।</strong> Joker 0 जोड़ता है, बाकी पत्ते ऊपर की table के हिसाब से जुड़ते हैं।</li>
          <li><strong className="text-white">80 की cap लगाएँ।</strong> Total 80 से ऊपर हो तो score 80 होता है।</li>
          <li><strong className="text-white">Drop और गलत show की रकम तय होती है।</strong> वो हाथ के पत्तों पर निर्भर नहीं करतीं।</li>
        </ol>
        <p>
          गिनते समय हर खिलाड़ी का चलता total लिखते जाएँ। हर पत्ते के बाद total लिखने से गलती पकड़ में आ जाती है, इससे पहले
          कि points जुड़ें।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">क्या pure sequence से गिनती बदलती है?</h2>
        <p>
          हाँ। आपकी pure sequence तय करती है कि कौन से पत्ते गिने जाएँगे। अगर आपके पास valid pure sequence है, तो सिर्फ़ बिना
          group वाले पत्ते गिने जाते हैं, और sequence तथा set के पत्तों के 0 points होते हैं। ज़्यादातर tables पर, अगर
          valid pure sequence नहीं है, तो सारे पत्ते गिने जाते हैं, फिर भी 80 पर रुककर। pure sequence क्या होती है, यह समझने
          के लिए{" "}
          <Link href="/blog/pure-sequence-rummy-hindi" className="text-amber-400 underline">pure sequence की हिंदी गाइड</Link>{" "}
          पढ़ें।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">80 points की cap</h2>
        <p>
          एक deal में कोई भी खिलाड़ी ज़्यादा से ज़्यादा 80 points खो सकता है। बड़े पत्तों वाला हाथ 80 से ऊपर जा सकता है, लेकिन
          score 80 पर रुक जाता है। नीचे का दूसरा उदाहरण ऐसा ही हाथ दिखाता है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Drop और गलत show</h2>
        <p>
          Drop से आप deal जल्दी छोड़ सकते हैं। इसकी रकम तय है, इसलिए middle drop 40 points का ही लगता है, भले ही आपके
          बिना group वाले पत्ते कम जुड़ते। अगर आपके बिना group वाले पत्ते 40 से ज़्यादा होते, तो middle drop, उन पत्तों को खेलकर
          गिनवाने से सस्ता पड़ता।
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[420px]">
            <thead className="bg-slate-900/80">
              <tr><th className={th}>स्थिति</th><th className={th}>Points</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {dropsAndShows.map(([k, v]) => (
                <tr key={k}><td className="p-3 text-white">{k}</td><td className="p-3">{v}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          गलत show वो declaration है जो नियमों पर खरा नहीं उतरता, और इसमें आपके पत्ते चाहे जैसे हों, पूरे 80 points लगते हैं।
          Declare करने से पहले हर group जाँच लें।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">उदाहरण 1: दो pure sequence, 32 points</h2>
        <p>
          खिलाड़ी B valid hand declare करता है, इसलिए B के 0 points हैं। खिलाड़ी C के 13 पत्ते ये हैं: 5♥ 6♥ 7♥ (pure
          sequence), 9♠ 9♦ 9♣ (set) और 4♣ 5♣ 6♣ (pure sequence)। बाकी चार पत्ते बिना group के हैं: K♠, 2♦, J♥ और Q♥। C के पास
          valid pure sequence है, इसलिए सिर्फ़ ये चार पत्ते गिने जाएँगे।
        </p>
        <CardTable rows={example1} total="32 points" totalLabel="खिलाड़ी C का total" />
        <p>
          जोड़ जाँचें: 10 + 2 + 10 + 10 = 32। इस deal में C के 32 points लगते हैं, जो 80 की cap से काफ़ी नीचे है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">उदाहरण 2: कोई pure sequence नहीं, 80 पर cap</h2>
        <p>
          खिलाड़ी B फिर से declare करता है। खिलाड़ी D के पास कोई valid pure sequence नहीं है और कोई valid group भी नहीं है, इसलिए
          ऊपर बताए नियम वाली table पर उसके सारे 13 पत्ते गिने जाते हैं। D के पत्ते हैं: K♠, Q♦, J♣, 10♥, A♦, K♥, Q♣, J♦, 9♥,
          6♠, 4♦, 3♥ और 2♣। नीचे की table में हर कदम का चलता total दिया है।
        </p>
        <CardTable rows={example2} total="cap से पहले 104, इसलिए 80 points" totalLabel="खिलाड़ी D का total" />
        <p>
          जोड़ जाँचें: आठ पत्ते 10-10 के हैं, यानी 80। फिर 9 + 6 + 4 + 3 + 2 = 24, तो 80 + 24 = 104। Total 80 से ज़्यादा है,
          इसलिए D के 80 points लगते हैं, जो एक deal की cap है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">उदाहरण 3: joker और set, 44 points</h2>
        <p>
          खिलाड़ी B फिर declare करता है। खिलाड़ी E के पास pure sequence है: 7♦ 8♦ 9♦, और set है: 5♠ 5♥ 5♣। बाकी सात पत्ते बिना
          group के हैं: एक printed joker, K♦, 4♠, 8♣, 2♥, A♠ और J♣। E के पास valid pure sequence है, इसलिए सिर्फ़ ये सात पत्ते गिने
          जाएँगे।
        </p>
        <CardTable rows={example3} total="44 points" totalLabel="खिलाड़ी E का total" />
        <p>
          जोड़ जाँचें: 0 + 10 + 4 + 8 + 2 + 10 + 10 = 44। Joker कुछ नहीं जोड़ता। अगर E middle drop करता, तो score 40 points होता,
          क्योंकि drop की रकम तय है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Points rummy और pool rummy में ये totals कैसे चलते हैं</h2>
        <p>
          <Link href="/blog/points-rummy-hindi" className="text-amber-400 underline">Points rummy</Link> में जीतने वाला बाकी
          खिलाड़ियों से points लेता है, और हर point की रकम table तय करती है। <Link href="/blog/pool-rummy-hindi" className="text-amber-400 underline">Pool rummy</Link>{" "}
          में यही totals हर deal में जुड़ते जाते हैं, जब तक कोई खिलाड़ी pool limit तक नहीं पहुँचता। दोनों में scoring ऊपर वाली
          ही है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">आगे क्या करें</h2>
        <p>
          हर deal के बाद free table पर अपना total गिनने की आदत डालें, और score screen से मिलान करते रहें, जब तक दोनों एक न हो
          जाएँ। कब drop करें और कब खेलते रहें, इसकी strategy के लिए पढ़ें{" "}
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
