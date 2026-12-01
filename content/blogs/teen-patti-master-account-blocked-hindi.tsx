import React from "react";
import Link from "next/link";

const reasons = [
  {
    reason: "एक ही फ़ोन पर एक से ज़्यादा account",
    fix: "हर फ़ोन पर एक ही account रखें। गेम के लिए app cloner या dual-app mode का इस्तेमाल न करें।",
  },
  {
    reason: "VPN, proxy या emulator",
    fix: "VPN बंद करें और अपने Android फ़ोन पर ही खेलें।",
  },
  {
    reason: "कम समय में कई devices से login",
    fix: "अपने एक या दो devices ही इस्तेमाल करें और bind किए नंबर से login करें।",
  },
  {
    reason: "Payout या KYC details किसी और के नाम पर",
    fix: "अपने नाम का UPI ID या बैंक account लगाएँ, जो आपकी KYC से मेल खाता हो।",
  },
  {
    reason: "Routine check के लिए flag हुई activity",
    fix: "Support से संपर्क करें। आपकी details confirm होते ही ज़्यादातर checks पूरे हो जाते हैं।",
  },
];

const faqs = [
  {
    q: "मेरा Teen Patti Master account blocked क्यों हुआ?",
    a: "आम वजहें हैं: एक ही फ़ोन पर एक से ज़्यादा account चलाना, VPN या emulator से login करना, या ऐसी activity जिसे ऐप का system जाँच के लिए flag कर देता है। ज़्यादातर blocks review पूरा होने तक के लिए temporary होते हैं।",
  },
  {
    q: "Teen Patti Master account unblock कैसे करें?",
    a: "VPN बंद करें, अपने फ़ोन से login करें और ऐप के अंदर support को अपनी user ID और bind किया मोबाइल नंबर भेजें। Support account का review करता है और check पूरा होते ही access वापस कर देता है।",
  },
  {
    q: "Account blocked रहने पर मेरा balance सुरक्षित है?",
    a: "Review के दौरान आपका balance आपके account और bind किए मोबाइल नंबर से जुड़ा रहता है, और account restore होते ही फिर से मिल जाता है।",
  },
  {
    q: "क्या मैं नया account बना सकता हूँ?",
    a: "बेहतर है कि न बनाएँ। उसी device पर दूसरा account बनाने से review लंबा खिंच सकता है। एक ही account रखें और support को उसे restore करने दें।",
  },
  {
    q: "Account review में कितना समय लगता है?",
    a: "Support को details मिलते ही आसान cases अक्सर जल्दी clear हो जाते हैं। अपनी user ID, bind किया नंबर और deposit की रसीदें एक ही message में भेजने से काम और तेज़ होता है।",
  },
];

export default function TeenPattiMasterAccountBlockedHindi() {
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
          Account मदद • हिंदी गाइड
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          Teen Patti Master Account Blocked? वजह और account वापस पाने के आसान स्टेप
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          &quot;Account blocked&quot; या &quot;account frozen&quot; दिखने का मतलब आम तौर पर यह होता है कि ऐप एक छोटा सा check
          करना चाहता है। इस गाइड में जानें कि account blocked होने की आम वजहें क्या हैं, account वापस कैसे पाएँ और कौन सी आसान
          आदतें उसे बिना रुकावट चलाती रहती हैं।
        </p>
        <p className="text-sm">
          Read in English:{" "}
          <Link href="/blog/teen-patti-master-account-blocked" hrefLang="en-IN" className="text-amber-400 underline">
            Teen Patti Master account blocked guide
          </Link>
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">छोटा जवाब</h2>
        <p>
          ज़्यादातर blocks ऐप के account-safety check होते हैं, जो review पूरा होते ही हट जाते हैं।{" "}
          <strong className="text-white">VPN बंद करें</strong>, अपने फ़ोन से login करें और ऐप के अंदर support को अपनी{" "}
          <strong className="text-white">user ID और bind किया मोबाइल नंबर</strong> भेजें। एक ही account रखें, check पूरा
          होते ही आपका balance और history वापस मिल जाते हैं।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Account blocked होने की आम वजहें और हर एक का हल</h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-sm min-w-[520px]">
            <thead className="bg-slate-900 text-amber-300">
              <tr><th className="p-3">वजह</th><th className="p-3">क्या करें</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {reasons.map((r) => (
                <tr key={r.reason}><td className="p-3 font-semibold text-white">{r.reason}</td><td className="p-3">{r.fix}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Account unblock कैसे करें: स्टेप बाय स्टेप</h2>
        <ol className="space-y-3 list-decimal pl-6">
          <li><strong className="text-white">VPN या proxy बंद करें</strong> और अपने आम mobile data या घर के Wi-Fi पर आ जाएँ।</li>
          <li><strong className="text-white">अपने फ़ोन पर ऐप खोलें</strong> और login या profile screen से अपनी user ID नोट कर लें।</li>
          <li><strong className="text-white">ऐप के अंदर support से संपर्क करें।</strong> अपनी user ID, bind किया मोबाइल नंबर और अगर हों तो हाल की deposit रसीदें या UTR नंबर भेजें।</li>
          <li><strong className="text-white">एक ही account रखें।</strong> Review चलते समय नया account न खोलें।</li>
          <li><strong className="text-white">Support के confirm करने पर दोबारा login करें।</strong> आपका balance और history bind किए नंबर से जुड़े रहते हैं।</li>
        </ol>
        <p>
          ऐप में Support कहाँ मिलता है और ticket कैसे बनाते हैं, यह हमारी{" "}
          <Link href="/blog/teen-patti-master-customer-care-hindi" className="text-amber-400 underline">customer care हिंदी गाइड</Link>{" "}
          में बताया गया है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Account को बिना रुकावट चलाने की आदतें</h2>
        <ul className="space-y-2 list-disc pl-6">
          <li><strong className="text-white">अपना मोबाइल नंबर bind करें</strong> ताकि आपका account किसी भी Android फ़ोन पर आपके साथ चले।</li>
          <li><strong className="text-white">हर फ़ोन पर एक account,</strong> official लिंक से इंस्टॉल किया हुआ। 6 आसान जाँच हमारी{" "}<Link href="/blog/teen-patti-master-apk-download-hindi" className="text-amber-400 underline">APK download हिंदी गाइड</Link> में हैं।</li>
          <li><strong className="text-white">Payout account अपने नाम पर रखें,</strong> जो आपकी KYC से मेल खाता हो। पूरा तरीका{" "}<Link href="/blog/teen-patti-master-withdrawal-hindi" className="text-amber-400 underline">withdrawal हिंदी गाइड</Link> में है।</li>
          <li><strong className="text-white">अपना OTP, UPI PIN और password किसी को न बताएँ।</strong> Official support को इनकी कभी ज़रूरत नहीं होती।</li>
        </ul>
        <p>
          Block नहीं, बल्कि login में दिक्कत है? हमारी{" "}
          <Link href="/blog/teen-patti-master-login-hindi" className="text-amber-400 underline">login problem हिंदी गाइड</Link> में
          OTP की दिक्कत, खोई guest ID और बदले हुए नंबर का हल है।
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
