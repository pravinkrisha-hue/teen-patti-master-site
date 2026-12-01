import React from "react";
import Link from "next/link";

const statuses = [
  ["Pending", "आपकी request लाइन में है", "थोड़ा रुकें; ज़्यादातर कुछ घंटों में आगे बढ़ जाती है"],
  ["Processing", "Payout, payment partner को भेज दिया गया है", "थोड़ा रुकें; बैंक transfer पूरा कर रहा है"],
  ["Success", "Transfer पूरा हो गया है", "अपना बैंक या UPI ऐप देखें; पैसे न दिखें तो support से UTR माँगें"],
  ["Failed", "Transfer पूरा नहीं हुआ", "Wallet देखें, रकम आम तौर पर वहीं लौट आती है। Details ठीक करें और फिर से withdraw करें"],
];

const faqs = [
  {
    q: "Teen Patti Master withdrawal pending क्यों है?",
    a: "ज़्यादातर pending withdrawal बस लाइन में अपनी बारी का इंतज़ार कर रहे होते हैं। पहला withdrawal और बड़ी रकम अक्सर हाथ से जाँची जाती है, और weekend, बैंक की छुट्टी या UPI downtime में थोड़ा समय और लगता है। छोटी रकम UPI पर आम तौर पर कुछ घंटों में आ जाती है।",
  },
  {
    q: "Support से संपर्क करने से पहले कितना इंतज़ार करें?",
    a: "एक पूरा working day दें। उसके बाद भी status pending दिखे तो ऐप में order ID, रकम और समय के साथ ticket बनाएँ।",
  },
  {
    q: "Withdrawal failed हो गया, पैसे कहाँ गए?",
    a: "Payout failed होने पर रकम आम तौर पर बैंक में नहीं, आपके game wallet में लौटती है। Wallet balance देखें, ज़रूरत हो तो payout details ठीक करें और फिर से withdraw करें।",
  },
  {
    q: "ऐप में Success दिख रहा है पर बैंक में पैसे नहीं आए, क्या करें?",
    a: "Support से UTR माँगें, यह payout का बैंक reference number होता है। इस नंबर से आपका बैंक transfer को ट्रेस कर सकता है।",
  },
  {
    q: "Withdrawal reject क्यों हुआ?",
    a: "आम वजह यह है कि बैंक account या UPI ID का नाम आपकी KYC details से मेल नहीं खाता। अपने नाम का payout account इस्तेमाल करें, KYC पूरी करें और सिर्फ़ withdrawable balance ही निकालें।",
  },
];

export default function TeenPattiMasterWithdrawalPendingHindi() {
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
          Withdrawal Pending • हिंदी गाइड
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          Teen Patti Master Withdrawal Pending या Failed? ऐसे करें आसान हल
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          Withdrawal &quot;Pending&quot; पर रुका दिखे तो ज़्यादातर वह बस अपनी बारी का इंतज़ार कर रहा होता है। इस गाइड में जानें कि हर
          status का क्या मतलब है, कितना रुकना है, और अटके या failed payout को फिर से आगे बढ़ाने के आसान स्टेप क्या हैं।
        </p>
        <p className="text-sm">
          Read in English:{" "}
          <Link href="/blog/teen-patti-master-withdrawal-pending" hrefLang="en-IN" className="text-amber-400 underline">
            Teen Patti Master withdrawal pending guide
          </Link>
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">छोटा जवाब</h2>
        <p>
          Pending का मतलब है कि आपकी request लाइन में है; छोटी रकम UPI पर आम तौर पर <strong className="text-white">कुछ घंटों</strong> में
          आ जाती है। एक पूरे working day के बाद भी pending हो तो order ID के साथ ऐप में ticket बनाएँ। Failed होने पर रकम आम
          तौर पर <strong className="text-white">game wallet</strong> में लौट आती है, और Success के बाद भी पैसे न दिखें तो support से{" "}
          <strong className="text-white">UTR</strong> माँगें।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Withdrawal के हर status का मतलब</h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-sm min-w-[520px]">
            <thead className="bg-slate-900 text-amber-300">
              <tr><th className="p-3">Status</th><th className="p-3">मतलब</th><th className="p-3">क्या करें</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {statuses.map(([s, m, d]) => (
                <tr key={s}><td className="p-3 font-semibold text-white">{s}</td><td className="p-3">{m}</td><td className="p-3">{d}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Withdrawal pending है? ये 4 आसान जाँच करें</h2>
        <ol className="space-y-3 list-decimal pl-6">
          <li><strong className="text-white">थोड़ा समय दें।</strong> छोटी रकम UPI पर आम तौर पर कुछ घंटों में आ जाती है। पहला withdrawal और बड़ी रकम अक्सर हाथ से जाँची जाती है, और weekend या बैंक की छुट्टी में थोड़ा समय और लगता है।</li>
          <li><strong className="text-white">Payout details देखें।</strong> UPI ID या बैंक account आपके अपने नाम का होना चाहिए और KYC से मेल खाना चाहिए।</li>
          <li>
            <strong className="text-white">Balance का type देखें।</strong> सिर्फ़ withdrawable balance निकाला जा सकता है; bonus chips पहले खेलने होते हैं।
            Wagering का पूरा हिसाब हमारी{" "}
            <Link href="/blog/teen-patti-master-bonus-hindi" className="text-amber-400 underline">bonus हिंदी गाइड</Link> में है।
          </li>
          <li><strong className="text-white">एक working day के बाद ticket बनाएँ।</strong> ऐप में Support खोलें और order ID, रकम, तारीख और status का screenshot भेजें।</li>
        </ol>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Withdrawal failed हो गया? ऐसे दोबारा भेजें</h2>
        <ul className="space-y-2 list-disc pl-6">
          <li><strong className="text-white">सबसे पहले game wallet देखें।</strong> Failed payout की रकम आम तौर पर वहीं लौट आती है।</li>
          <li><strong className="text-white">वजह ठीक करें।</strong> सबसे आम वजह बैंक या UPI account के नाम का KYC से मेल न खाना है। अपने नाम का account इस्तेमाल करें।</li>
          <li><strong className="text-white">दूसरा payout तरीका आज़माएँ।</strong> UPI busy हो तो अपने account में IMPS बैंक transfer अक्सर सीधे पहुँच जाता है।</li>
          <li><strong className="text-white">फिर से withdraw करें</strong> और नया order ID सँभालकर रखें।</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">&quot;Success&quot; दिख रहा है पर बैंक में पैसे नहीं आए</h2>
        <p>
          ऐप के support से अपने payout का <strong className="text-white">UTR</strong> माँगें, यह बैंक का reference number होता है। इसे
          अपने बैंक को दें, वे देख लेंगे कि transfer ठीक कहाँ पहुँचा है। UTR मिलते ही ज़्यादातर मामले उसी दिन सुलझ जाते हैं।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Support को भेजने के लिए मैसेज</h2>
        <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 space-y-2 text-sm">
          <p>&quot;नमस्ते, [तारीख] को [समय] पर किया गया मेरा ₹[रकम] का withdrawal, order ID [order ID], [pending / failed] दिखा रहा है। मेरा payout account मेरे ही नाम पर है और KYC पूरी है। कृपया UTR बताएँ या status अपडेट करें। धन्यवाद।&quot;</p>
          <p className="text-slate-400">Official support को सिर्फ़ आपकी user ID और order details चाहिए; आपका OTP, UPI PIN और password हमेशा आपके पास ही रहते हैं।</p>
        </div>
        <p>
          Support से संपर्क के सभी तरीके हमारी{" "}
          <Link href="/blog/teen-patti-master-customer-care-hindi" className="text-amber-400 underline">customer care हिंदी गाइड</Link> में हैं।
          पैसे निकालने का पूरा तरीका स्टेप बाय स्टेप जानने के लिए{" "}
          <Link href="/blog/teen-patti-master-withdrawal-hindi" className="text-amber-400 underline">withdrawal हिंदी गाइड</Link> पढ़ें।
          बाकी सभी गाइड हमारे{" "}
          <Link href="/hi" className="text-amber-400 underline">Teen Patti Master हिंदी</Link> पेज पर हैं।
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
