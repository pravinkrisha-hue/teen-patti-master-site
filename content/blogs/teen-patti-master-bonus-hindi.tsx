import React from "react";
import Link from "next/link";

const faqs = [
  {
    q: "क्या मोबाइल नंबर bind किए बिना ₹51 bonus मिलता है?",
    a: "नहीं। Guest account में सिर्फ़ ₹10 से ₹15 का test balance मिलता है। पूरा ₹51 bonus पाने के लिए अपना 10 अंकों का मोबाइल नंबर SMS OTP से verify करें।",
  },
  {
    q: "OTP नहीं आ रहा तो क्या करें?",
    a: "नेटवर्क देखें और promotional SMS ब्लॉक तो नहीं हैं, यह जाँचें। 60 सेकंड में OTP न आए तो airplane mode चालू-बंद करें और Resend OTP दबाएँ।",
  },
  {
    q: "क्या bonus के लिए ID कार्ड देना होता है?",
    a: "नहीं। Register करने और welcome bonus पाने के लिए documents नहीं लगते। पहचान की जाँच सिर्फ़ बड़ी रकम निकालते समय होती है।",
  },
  {
    q: "क्या ₹51 bonus सीधे बैंक में भेज सकते हैं?",
    a: "₹51 bonus टेबल पर खेलने के लिए credit है। ऐप की wagering शर्त पूरी होने के बाद आपकी जीत withdrawable balance में आ जाती है और UPI या बैंक में भेजी जा सकती है।",
  },
  {
    q: "Wagering शर्त कैसे पूरी होती है?",
    a: "हर दाँव की रकम wagering में गिनी जाती है, चाहे हाथ जीतें या हारें। जैसे 2x शर्त पर ₹51 × 2 = ₹102 के कुल दाँव लगाने होते हैं।",
  },
];

export default function TeenPattiMasterBonusHindi() {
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
          Bonus और rewards • हिंदी गाइड
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          Teen Patti Master ₹51 Bonus Kaise Le? मोबाइल नंबर Bind करने के आसान स्टेप
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          Teen Patti Master में नए खिलाड़ियों को मोबाइल नंबर bind करने पर ₹51 welcome bonus मिलता है। जानें इसे कैसे लें,
          wagering का आसान हिसाब क्या है और रोज़ के rewards कैसे मिलते हैं।
        </p>
        <p className="text-sm">
          Read in English:{" "}
          <Link href="/blog/teen-patti-master-welcome-bonus" hrefLang="en-IN" className="text-amber-400 underline">
            Teen Patti Master welcome bonus guide
          </Link>
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">छोटा जवाब</h2>
        <p>
          ऐप इंस्टॉल करें, अपनी profile खोलें, <strong className="text-white">Bind Mobile</strong> चुनें और अपना 10 अंकों का
          नंबर OTP से verify करें। ₹51 आपके balance में जुड़ जाता है। यह खेलने के लिए credit है, और wagering शर्त पूरी होने
          पर आपकी जीत withdrawable balance में आ जाती है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Welcome bonus में क्या-क्या मिलता है</h2>
        <ul className="space-y-2 list-disc pl-6">
          <li><strong className="text-white">₹51 sign-up bonus:</strong> 10 अंकों का मोबाइल नंबर OTP से verify करते ही, बिना deposit के।</li>
          <li><strong className="text-white">First recharge offer:</strong> जब कोई offer चल रहा हो, पहले top-up पर extra chips। मौजूदा शर्तें Add Cash स्क्रीन पर दिखती हैं।</li>
          <li><strong className="text-white">Daily sign-in rewards:</strong> लगातार रोज़ login करने पर bonus chips, free spins और VIP points।</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">₹51 bonus लेने के स्टेप</h2>
        <ol className="space-y-2 list-decimal pl-6">
          <li>
            <strong className="text-white">ऐप डाउनलोड करें।</strong> इस पेज के download बटन से APK लें। पूरा तरीका हमारी{" "}
            <Link href="/blog/teen-patti-master-apk-download" className="text-amber-400 underline">APK download गाइड</Link> में है।
          </li>
          <li><strong className="text-white">ऐप खोलें।</strong> एक Guest ID अपने-आप बनती है, जिसमें टेबल आज़माने के लिए ₹10 से ₹15 का starter balance होता है।</li>
          <li><strong className="text-white">Profile खोलें।</strong> ऊपर बाईं ओर गोल avatar icon दबाएँ।</li>
          <li><strong className="text-white">Bind Phone दबाएँ।</strong> अपना 10 अंकों का नंबर डालें, पासवर्ड बनाएँ और 60 सेकंड के अंदर 6 अंकों का OTP डालें।</li>
          <li><strong className="text-white">Balance देखें।</strong> Verify होते ही wallet में पूरा ₹51 welcome bonus दिखने लगता है।</li>
        </ol>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Wagering का आसान हिसाब</h2>
        <p>
          Wagering यानी टेबल पर लगाए गए कुल दाँव। हर दाँव गिना जाता है, चाहे हाथ जीतें या हारें। उदाहरण के लिए 2x शर्त पर:
        </p>
        <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 space-y-1">
          <p>मिला bonus: <strong className="text-white">₹51</strong></p>
          <p>Wagering शर्त: <strong className="text-white">2x</strong></p>
          <p>कुल दाँव चाहिए: <strong className="text-amber-300">₹51 × 2 = ₹102</strong></p>
        </div>
        <p>
          मान लीजिए Dragon vs Tiger में ₹10 लगाए: जीतें तो जीत मिलती है और ₹10 wagering में गिने जाते हैं; हारें तब भी पूरे
          ₹10 wagering में गिने जाते हैं। कुल दाँव ₹102 पार होते ही आपका balance withdrawable हो जाता है। पैसे निकालने के स्टेप
          हमारी{" "}
          <Link href="/blog/teen-patti-master-withdrawal-hindi" className="text-amber-400 underline">withdrawal हिंदी गाइड</Link> में हैं।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Bonus के साथ समझदारी से खेलें</h2>
        <ul className="space-y-2 list-disc pl-6">
          <li><strong className="text-white">पहले बजट तय करें:</strong> खेलने से पहले रकम तय कर लें और सिर्फ़ फ़ालतू पैसे से खेलें।</li>
          <li><strong className="text-white">छोटे दाँव रखें:</strong> हर हाथ में balance का 2% से 5% ही लगाएँ, ताकि ज़्यादा देर तक खेल सकें। हाथों की रैंकिंग हमारी <Link href="/blog/teen-patti-sequence-list" className="text-amber-400 underline">sequence list</Link> में है।</li>
          <li><strong className="text-white">बीच-बीच में ब्रेक लें:</strong> कुछ हाथ आपके हक़ में न जाएँ तो थोड़ी देर रुकें और फिर ताज़ा होकर लौटें।</li>
          <li><strong className="text-white">नियमित रूप से निकालें:</strong> जीत का कुछ हिस्सा UPI से निकालते रहें।</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Bonus पाने के लिए ध्यान रखें</h2>
        <ul className="space-y-2 list-disc pl-6">
          <li>एक फ़ोन पर एक ही account रखें; app cloner से दूसरा account न बनाएँ।</li>
          <li>Register करते समय अपना मोबाइल नेटवर्क इस्तेमाल करें, VPN या public Wi-Fi नहीं।</li>
          <li>OTP न आए तो हमारी <Link href="/blog/teen-patti-master-login-hindi" className="text-amber-400 underline">login problem हिंदी गाइड</Link> देखें।</li>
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
