import React from "react";
import Link from "next/link";

const comparison = [
  { question: "कैसे install होता है", android: "Download बटन से APK file", iphone: "Download बटन App Store खोलता है" },
  { question: "Games और tables", android: "वही Teen Patti tables, variations और Rummy", iphone: "वही Teen Patti tables, variations और Rummy" },
];

const faqs = [
  {
    q: "क्या Teen Patti Master iPhone के लिए उपलब्ध है?",
    a: "हाँ। Teen Patti Master Android के साथ iPhone पर भी चलता है। iPhone पर इस पेज का download बटन दबाएँ, ऐप का App Store पेज खुल जाएगा और आप उसे किसी भी दूसरे ऐप की तरह install कर सकते हैं।",
  },
  {
    q: "क्या iPhone पर APK file चाहिए?",
    a: "नहीं। APK file सिर्फ़ Android के लिए है। iPhone पर ऐप App Store से install होते हैं, इसलिए iPhone पर download बटन APK की जगह App Store खोलता है।",
  },
  {
    q: "क्या एक ही account iPhone और Android दोनों पर चला सकते हैं?",
    a: "हाँ। आपका account आपके bind किए मोबाइल नंबर से जुड़ा होता है, इसलिए उसी नंबर और OTP से आप iPhone या Android फ़ोन पर login कर सकते हैं।",
  },
  {
    q: "क्या Teen Patti Master iPad पर चलता है?",
    a: "iPad पर download बटन खोलें। अगर App Store पेज पर ऐप आपके device के लिए दिखे, तो Get दबाकर install करें।",
  },
  {
    q: "iPhone पर ₹51 welcome bonus कैसे मिलेगा?",
    a: "ऐप खोलें, profile पर tap करें और Bind Mobile चुनें। नंबर और OTP डालें, welcome bonus Android की तरह ही जुड़ जाएगा।",
  },
];

export default function TeenPattiMasterIphoneHindi() {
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
          iPhone • हिंदी गाइड
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          Teen Patti Master iPhone Mein Kaise Khele? Install करने का आसान तरीका
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          Teen Patti Master Android के साथ iPhone पर भी चलता है, यानी आप भी उन्हीं tables पर बैठ सकते हैं जहाँ आपके दोस्त खेल
          रहे हैं। इस गाइड में जानें कि iPhone पर ऐप कैसे install करें, Android APK से क्या फ़र्क है, और एक ही account दोनों पर
          कैसे चलाएँ।
        </p>
        <p className="text-sm">
          Read in English:{" "}
          <Link href="/blog/teen-patti-master-iphone" hrefLang="en-IN" className="text-amber-400 underline">
            Teen Patti Master on iPhone (iOS)
          </Link>
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">छोटा जवाब</h2>
        <p>
          हाँ, Teen Patti Master <strong className="text-white">iPhone पर चलता है</strong>। iPhone पर इस पेज का download बटन
          दबाएँ, ऐप का App Store पेज खुलेगा, वहाँ Get दबाएँ। फिर ऐप खोलकर <strong className="text-white">अपना मोबाइल नंबर</strong>{" "}
          bind करें। आपका account नंबर से जुड़ा रहता है, इसलिए वही account Android पर भी चलता है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">iPhone पर Teen Patti Master कैसे install करें</h2>
        <ol className="space-y-3 list-decimal pl-6">
          <li>
            <strong className="text-white">iPhone पर यह पेज खोलें</strong> और download बटन दबाएँ। iPhone पर यह ऐप का App
            Store पेज खोलता है।
          </li>
          <li>
            <strong className="text-white">Get दबाएँ</strong> और Face ID, Touch ID या Apple ID password से confirm करें,
            जैसे किसी भी ऐप के लिए करते हैं।
          </li>
          <li>
            <strong className="text-white">Install होने के बाद</strong> home screen से Teen Patti Master खोलें।
          </li>
          <li>
            <strong className="text-white">अपना मोबाइल नंबर bind करें:</strong> profile पर tap करें, Bind Mobile चुनें और
            OTP डालें। इससे आपका account save हो जाता है और ₹51 welcome bonus मिल जाता है।
          </li>
        </ol>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">iPhone vs Android: एक नज़र में</h2>
        <p>
          Android पर Teen Patti Master एक <strong className="text-white">APK file</strong> से install होता है, जो browser से
          download होती है। iPhone पर हर ऐप App Store से install होता है, इसलिए iPhone पर वही download बटन App Store खोलता है।
          Tables, game modes और नियम दोनों पर एक जैसे हैं।
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900 text-amber-300">
              <tr>
                <th className="p-3">सवाल</th>
                <th className="p-3">Android</th>
                <th className="p-3">iPhone</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {comparison.map((row) => (
                <tr key={row.question}>
                  <td className="p-3 text-white">{row.question}</td>
                  <td className="p-3">{row.android}</td>
                  <td className="p-3">{row.iphone}</td>
                </tr>
              ))}
              <tr>
                <td className="p-3 text-white">आपका account</td>
                <td className="p-3" colSpan={2}>
                  आपके मोबाइल नंबर से जुड़ा, इसलिए OTP से iPhone या Android किसी पर भी login करें
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Android फ़ोन पर install करना हो तो</h2>
        <p>
          Android पर download बटन APK file save करता है। Android पूछे तो browser से install की permission दें, फिर Install
          दबाएँ। कोई message दिखे तो हमारी{" "}
          <Link href="/blog/teen-patti-master-download-guide-hindi" className="text-amber-400 underline">download और install हिंदी गाइड</Link>{" "}
          हर स्टेप समझाती है, और{" "}
          <Link href="/blog/teen-patti-master-apk-download-hindi" className="text-amber-400 underline">APK download हिंदी गाइड</Link>{" "}
          में system requirements और permissions की पूरी जानकारी है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">पहली table से पहले खेल समझ लें</h2>
        <p>
          पहले{" "}
          <Link href="/blog/teen-patti-master-kaise-khele" className="text-amber-400 underline">Teen Patti Master कैसे खेलें</Link>{" "}
          पढ़ें, फिर{" "}
          <Link href="/blog/teen-patti-sequence-list" className="text-amber-400 underline">Teen Patti sequence list</Link>{" "}
          से हाथों की ranking समझें। नए version में क्या नया है, यह जानने के लिए{" "}
          <Link href="/blog/teen-patti-master-old-vs-new-hindi" className="text-amber-400 underline">Teen Patti Master नया vs पुराना version</Link>{" "}
          देखें।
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
