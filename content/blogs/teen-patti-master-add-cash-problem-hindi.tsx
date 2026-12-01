import React from "react";
import Link from "next/link";

const cases = [
  ["पैसे कटे, पर chips नहीं आए", "बैंक का confirmation देर से पहुँचा", "10-15 मिनट रुकें, फिर UTR support को भेजें"],
  ["Payment fail हुआ, पैसे नहीं कटे", "बैंक server busy था या page time out हो गया", "कुछ मिनट बाद दोबारा करें या दूसरा UPI ऐप इस्तेमाल करें"],
  ["Payment fail हुआ, पर पैसे कट गए", "बैंक payment पूरा नहीं कर पाया", "बैंक पैसे अपने-आप वापस कर देता है; UTR सँभालकर रखें"],
  ["Payment page नहीं खुल रहा", "Network या browser की दिक्कत", "Wi-Fi और mobile data बदलकर देखें, ऐप अपडेट करें"],
  ["UPI limit पूरी हो गई", "बैंक या UPI ऐप की daily limit", "अगले दिन करें या दूसरा बैंक account इस्तेमाल करें"],
];

const faqs = [
  {
    q: "पैसे कट गए पर chips नहीं आए, अब क्या करें?",
    a: "10 से 15 मिनट रुकें, क्योंकि busy समय में बैंक थोड़ा धीमा होता है। फिर भी chips न आएँ तो UPI रसीद से 12 अंकों का UTR नंबर कॉपी करके ऐप के support को भेजें। UTR match होते ही chips आपके wallet में जुड़ जाते हैं।",
  },
  {
    q: "UTR नंबर कहाँ मिलता है?",
    a: "अपने UPI ऐप (Google Pay, PhonePe, Paytm या BHIM) में वह payment खोलें और UTR, UPI Ref No. या Transaction ID देखें। यह आम तौर पर 12 अंकों का नंबर होता है।",
  },
  {
    q: "Add Cash payment बार-बार fail क्यों हो रहा है?",
    a: "आम वजहें हैं: बैंक server busy होना, daily UPI limit पूरी हो जाना, कमज़ोर network, या payment page का time out होना। कुछ मिनट रुकें, network देखें, या दूसरा UPI ऐप या बैंक account आज़माएँ।",
  },
  {
    q: "Payment fail हुआ पर बैंक से पैसे कट गए, क्या वापस मिलेंगे?",
    a: "अगर payment बैंक की तरफ़ से fail हुआ है, तो बैंक पैसे अपने-आप आपके account में वापस कर देता है, आम तौर पर कुछ working days में। ज़रूरत पड़ने पर बैंक से पूछने के लिए UTR सँभालकर रखें।",
  },
  {
    q: "क्या किसी और के UPI से Add Cash कर सकते हैं?",
    a: "अपने ही नाम का UPI ID या बैंक account इस्तेमाल करें। इससे deposit आसानी से match होता है और बाद में withdrawal भी smooth रहता है।",
  },
];

export default function TeenPattiMasterAddCashProblemHindi() {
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
          Add Cash और Payment • हिंदी गाइड
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          Teen Patti Master Add Cash Problem? पैसे कटे पर chips नहीं आए, ऐसे करें जल्दी ठीक
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          UPI से payment कर दिया पर chips नहीं दिखे, या Add Cash page बार-बार fail हो रहा है? लगभग हर मामला payment के UTR
          नंबर से कुछ ही मिनट में सुलझ जाता है। नीचे हर स्थिति का आसान हल दिया है।
        </p>
        <p className="text-sm">
          Read in English:{" "}
          <Link href="/blog/teen-patti-master-add-cash-problem" hrefLang="en-IN" className="text-amber-400 underline">
            Teen Patti Master add cash problem guide
          </Link>
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">छोटा जवाब</h2>
        <p>
          पैसे कट गए पर chips नहीं आए, तो पहले <strong className="text-white">10-15 मिनट</strong> रुकें, ज़्यादातर बार chips
          अपने-आप आ जाते हैं। न आएँ तो UPI ऐप से <strong className="text-white">12 अंकों का UTR</strong> कॉपी करें और ऐप के
          support में recharge option चुनकर भेजें। UTR match होते ही chips आपके wallet में जुड़ जाते हैं।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">अपनी स्थिति पहचानें</h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-sm min-w-[560px]">
            <thead className="bg-slate-900 text-amber-300">
              <tr><th className="p-3">क्या हुआ</th><th className="p-3">आम वजह</th><th className="p-3">हल</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {cases.map(([a, b, c]) => (
                <tr key={a}><td className="p-3 font-semibold text-white">{a}</td><td className="p-3">{b}</td><td className="p-3">{c}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">पैसे कटे पर chips नहीं आए: 4 आसान स्टेप</h2>
        <ol className="space-y-3 list-decimal pl-6">
          <li><strong className="text-white">10-15 मिनट रुकें।</strong> Busy समय में बैंक का confirmation ऐप तक थोड़ा देर से पहुँचता है, और chips अपने-आप आ जाते हैं।</li>
          <li><strong className="text-white">UTR कॉपी करें।</strong> अपने UPI ऐप में वह payment खोलें और 12 अंकों का UTR (जिसे UPI Ref No. भी कहते हैं) कॉपी करें।</li>
          <li><strong className="text-white">ऐप में Support खोलें</strong> और recharge या deposit वाला option चुनें।</li>
          <li><strong className="text-white">UTR, रकम, समय और screenshot भेजें।</strong> Match होते ही chips आपके wallet में जुड़ जाते हैं।</li>
        </ol>
        <p>
          Support chat और ticket का पूरा तरीका हमारी{" "}
          <Link href="/blog/teen-patti-master-customer-care-hindi" className="text-amber-400 underline">customer care हिंदी गाइड</Link> में है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">हर बार smooth Add Cash के लिए टिप्स</h2>
        <ul className="space-y-2 list-disc pl-6">
          <li><strong className="text-white">अपना ही UPI ID या बैंक account इस्तेमाल करें,</strong> ताकि deposit और withdrawal आपकी KYC से match करें।</li>
          <li><strong className="text-white">Payment screen पर बने रहें</strong> जब तक success message न दिखे, फिर ऐप पर लौटें।</li>
          <li><strong className="text-white">एक ही बार pay करें।</strong> Payment अटका लगे तो दोबारा pay करने से पहले अपना UPI ऐप देख लें।</li>
          <li><strong className="text-white">OTP और UPI PIN किसी को न बताएँ।</strong> UPI PIN सिर्फ़ अपने UPI ऐप के अंदर ही डाला जाता है।</li>
          <li>
            <strong className="text-white">Add Cash screen पर current offer देखें;</strong> first-recharge offers वहीं दिखते हैं। ये कैसे काम
            करते हैं, यह हमारी{" "}
            <Link href="/blog/teen-patti-master-bonus-hindi" className="text-amber-400 underline">bonus हिंदी गाइड</Link> में समझाया है।
          </li>
        </ul>
        <p>
          बाद में पैसे निकालने हों तो हमारी{" "}
          <Link href="/blog/teen-patti-master-withdrawal-hindi" className="text-amber-400 underline">withdrawal हिंदी गाइड</Link>{" "}
          में हर स्टेप है, और payout धीमा लगे तो{" "}
          <Link href="/blog/teen-patti-master-withdrawal-pending-hindi" className="text-amber-400 underline">withdrawal pending हिंदी गाइड</Link>{" "}
          देखें। सभी हिंदी गाइड एक जगह हमारे{" "}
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
