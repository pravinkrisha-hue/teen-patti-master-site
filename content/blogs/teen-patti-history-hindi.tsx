import Sources from "@/content/Sources";
import React from "react";
import Image from "next/image";
import Link from "next/link";

const timeline = [
  { era: "1500 का दशक", text: "Primero, स्पेन और इटली का एक card game जिसमें तीन या चार पत्तों का हाथ और betting होती थी, पूरे यूरोप में फैलता है।" },
  { era: "1700 से 1800 का दशक", text: "ब्रिटेन में Primero से निकला खेल Brag धीरे-धीरे Three Card Brag बन जाता है: हर खिलाड़ी को तीन पत्ते, bluff, और लगभग वही hand order जो आज Teen Patti में चलता है।" },
  { era: "1800 से 1900 का दशक", text: "यह खेल भारतीय उपमहाद्वीप में जड़ें जमाता है, इसे Teen Patti, Flash या Flush जैसे देसी नाम मिलते हैं, और boot, Chaal, Blind जैसे भारतीय betting शब्द जुड़ते हैं।" },
  { era: "पीढ़ियों से", text: "Teen Patti परिवार और त्योहारों का पसंदीदा card game बन जाता है, ख़ासकर दिवाली पर।" },
  { era: "2010 का दशक", text: "Mobile ऐप्स Teen Patti को online ले आते हैं: free chips वाली tables, Muflis और AK47 जैसे variations, और बाद में real-money tables।" },
  { era: "2025", text: "भारत का Promotion and Regulation of Online Gaming Act online money games पर रोक लगाता है, जबकि free और social games की इजाज़त बनी रहती है।" },
];

const faqs = [
  {
    q: "Teen Patti की शुरुआत कहाँ से हुई?",
    a: "Teen Patti ब्रिटेन के खेल Three Card Brag से निकला है, और Brag ख़ुद यूरोप के पुराने खेल Primero से आया था। भारतीय उपमहाद्वीप में आकर यह परिवार और त्योहारों का पारंपरिक खेल बन गया।",
  },
  {
    q: "Teen Patti का मतलब क्या है?",
    a: "हिंदी में \"तीन\" का मतलब three और \"पत्ती\" का मतलब cards है, यानी Teen Patti का सीधा मतलब है \"तीन पत्ते\"। इसे 3 Patti, Flash या Flush भी कहते हैं।",
  },
  {
    q: "दिवाली पर Teen Patti क्यों खेला जाता है?",
    a: "दिवाली पर ताश खेलना त्योहार की शुभ किस्मत से जुड़ी एक पुरानी सामाजिक परंपरा है। एक मशहूर लोककथा के अनुसार दिवाली की रात देवी पार्वती ने भगवान शिव के साथ पासों का खेल खेला था। आज ज़्यादातर परिवार मज़े के लिए points या chips से खेलते हैं, पैसों से नहीं।",
  },
  {
    q: "क्या Teen Patti और Three Card Brag एक ही खेल हैं?",
    a: "दोनों बहुत करीबी रिश्तेदार हैं: दोनों में तीन पत्तों का हाथ होता है और ranking लगभग एक जैसी है। Teen Patti ने अपनी betting परंपराएँ जोड़ीं, जैसे Blind और Seen खेल, Chaal और Side Show।",
  },
];

export default function TeenPattiHistoryHindi() {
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
          इतिहास • हिंदी गाइड
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          Teen Patti Ka Itihas: Three Card Brag से दिवाली की महफ़िल और मोबाइल ऐप तक का सफ़र
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          भारत में किसी से भी पूछिए कि Teen Patti कहाँ से आया, तो जवाब शायद यही मिलेगा: &quot;यह तो हमेशा से दिवाली पर खेला
          जाता है।&quot; जहाँ तक हमारी यादें जाती हैं, बात सही है, पर इस खेल की जड़ें सदियों पुरानी हैं और दुनिया के दूसरे छोर
          तक जाती हैं। आइए देखें कि यूरोप की सरायों में बँटने वाले तीन पत्ते कैसे भारत का सबसे प्यारा त्योहारी card game बन गए।
        </p>
        <p className="text-sm">
          Read in English:{" "}
          <Link href="/blog/teen-patti-history" hrefLang="en-IN" className="text-amber-400 underline">
            History of Teen Patti
          </Link>
        </p>
        <div className="flex justify-center">
          <Image
            src="/teen-paatti-master-rummy.webp"
            alt="Teen Patti ka itihas: तीन पत्तों वाले card game की कहानी"
            width={512}
            height={384}
            sizes="(max-width: 560px) 100vw, 512px"
            className="w-full max-w-[512px] h-auto rounded-2xl border border-slate-800 shadow-xl"
            priority
          />
        </div>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">छोटा जवाब</h2>
        <p>
          Teen Patti ब्रिटेन के खेल <strong className="text-white">Three Card Brag</strong> से निकला है, जो 16वीं सदी के यूरोपीय
          खेल <strong className="text-white">Primero</strong> से बना था। भारत में इसे अपना नाम मिला, Teen Patti यानी &quot;तीन
          पत्ते&quot;, साथ ही Blind, Chaal और Side Show जैसी अपनी betting परंपराएँ, और दिवाली के जश्न में एक ख़ास जगह।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Teen Patti का इतिहास: एक नज़र में timeline</h2>
        <ol className="relative border-l border-amber-500/40 ml-3 space-y-5">
          {timeline.map((t) => (
            <li key={t.era} className="ml-5">
              <span className="absolute -left-1.5 w-3 h-3 rounded-full bg-amber-400 mt-1.5" aria-hidden="true"></span>
              <p className="font-bold text-white">{t.era}</p>
              <p>{t.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Primero से Three Card Brag तक</h2>
        <p>
          Primero यूरोप के सबसे पहले betting card games में से एक था, जो स्पेन, इटली और 16वीं सदी के इंग्लैंड के शाही दरबारों में
          ख़ूब खेला जाता था। खिलाड़ी कुछ पत्ते पकड़ते, उनकी ताकत पर दाँव लगाते और bluff करते। समय के साथ ब्रिटेन के खिलाड़ियों ने
          इसे आसान बनाकर Brag कर दिया। यह नाम &quot;bragging&quot; यानी शेखी बघारने से आया, उस हाथ के बारे में डींग मारना जो शायद
          आपके पास हो ही नहीं। Three Card Brag इसका standard रूप बना, और इसका hand order लगभग वही है जो आज Teen Patti खिलाड़ी
          सीखते हैं: सबसे ऊपर Trail (तीन एक जैसे पत्ते), फिर Pure Sequence, Sequence, Colour, Pair और High Card।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Brag कैसे बना Teen Patti</h2>
        <p>
          Brag भारतीय उपमहाद्वीप पहुँचा, तो यहाँ लोगों ने उसे सीधा वही नाम दे दिया जो वह था: <em>तीन पत्ती</em>, यानी तीन पत्ते।
          कुछ इलाकों में आज भी इसे Flash या Flush कहा जाता है। भारतीय खिलाड़ियों ने इसे अपनी शब्दावली भी दी: शुरुआती दाँव के
          लिए <strong className="text-white">boot</strong>, दाँव के लिए <strong className="text-white">Chaal</strong>, पत्ते देखे
          या नहीं, इसके लिए <strong className="text-white">Blind</strong> और <strong className="text-white">Seen</strong>, और
          चुपचाप पत्ते मिलाने के लिए <strong className="text-white">Side Show</strong>। ख़ासकर Blind खेल ही Teen Patti को उसका
          अलग रोमांच देता है। हर term आसान भाषा में सीखने के लिए हमारी{" "}
          <Link href="/blog/teen-patti-master-kaise-khele" className="text-amber-400 underline">Teen Patti kaise khele</Link> गाइड
          पढ़ें, और पूरी hand ranking के लिए{" "}
          <Link href="/blog/teen-patti-sequence-list" className="text-amber-400 underline">Teen Patti sequence list</Link> देखें।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Teen Patti और दिवाली का रिश्ता</h2>
        <p>
          कई भारतीय घरों में हर दिवाली पर ताश की गड्डी ज़रूर निकलती है। इस समय ताश खेलना त्योहार की शुभ किस्मत से जुड़ी एक पुरानी
          सामाजिक परंपरा है, और एक मशहूर लोककथा बताती है कि दिवाली की रात देवी पार्वती ने भगवान शिव के साथ पासों का खेल खेला था।
          आज ज़्यादातर परिवारों के लिए यह साथ बैठने का बहाना है: cousins, चाची-मौसी और दादा-दादी एक ही table पर, points, मिठाई
          या माचिस की तीलियों से खेलते हुए। घर पर game रखना चाहते हैं? हमारी हिंदी गाइड{" "}
          <Link href="/blog/teen-patti-ghar-par-kaise-khele" className="text-amber-400 underline">ghar par Teen Patti kaise khele</Link>{" "}
          देखें।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">मोबाइल ऐप्स का दौर</h2>
        <p>
          2010 के दशक से smartphone ऐप्स ने Teen Patti को हर किसी की जेब तक पहुँचा दिया। ऐप्स में free chips वाली tables, दोस्तों
          के लिए private rooms, और Muflis, AK47 और Joker जैसे नए variations आए। इन सबके नियम हमारी{" "}
          <Link href="/blog/teen-patti-variations-hindi" className="text-amber-400 underline">Teen Patti variations हिंदी गाइड</Link>{" "}
          में हैं। बाद में real-money tables भी आईं। 2025 में भारत ने एक केंद्रीय कानून पास किया जो online money games पर रोक लगाता
          है, जबकि free और social games पहले की तरह खेले जा सकते हैं। पूरी जानकारी के लिए पढ़ें{" "}
          <Link href="/blog/is-teen-patti-master-legal-hindi" className="text-amber-400 underline">क्या Teen Patti Master legal है?</Link>
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Teen Patti और Poker</h2>
        <p>
          Teen Patti को अक्सर &quot;Indian poker&quot; कहा जाता है, पर दोनों के पूर्वज बस दूर के रिश्तेदार हैं। Poker अमेरिका में
          अलग से विकसित हुआ और उसमें पाँच पत्तों का हाथ होता है, जबकि Teen Patti ने Brag के तीन पत्ते ही रखे। दोनों का पूरा फ़र्क
          हमारी{" "}
          <Link href="/blog/teen-patti-vs-poker-hindi" className="text-amber-400 underline">Teen Patti vs Poker हिंदी गाइड</Link> में
          समझाया गया है।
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

      <Sources lang="hi" ids={["teenPatti", "brag", "britannica"]} />

      <p className="text-xs text-slate-400">
        18+ के लिए। अपना बजट तय करके खेलें। हमारा{" "}
        <Link href="/responsible-gaming" className="text-amber-400 underline">Responsible Gaming</Link> पेज पढ़ें।
      </p>
    </article>
  );
}
