import Sources from "@/content/Sources";
import React from "react";
import Link from "next/link";

const problems = [
  {
    issue: "Withdrawal \"Pending\" या \"Processing\" में है",
    fix: "पहला withdrawal और बड़ी रकम कई बार हाथ से जाँची जाती है, और बैंक की छुट्टी या UPI downtime में थोड़ा समय लगता है। एक पूरे working day के बाद भी pending हो तो order ID के साथ ticket बनाएँ।",
  },
  {
    issue: "Wallet से पैसे कटे पर बैंक में नहीं आए",
    fix: "Support से payout का UTR (बैंक reference number) माँगें। UTR से आपका बैंक transfer ढूँढ सकता है। अगर transfer पूरा नहीं हुआ, तो रकम आम तौर पर game wallet में वापस आ जाती है।",
  },
  {
    issue: "Withdrawal reject हो गया",
    fix: "सबसे आम वजह नाम का मेल न खाना है: बैंक account या UPI ID पर नाम वही होना चाहिए जो KYC में है। अपना ही account इस्तेमाल करें और KYC पूरी करें।",
  },
  {
    issue: "Withdraw बटन ग्रे है या रकम कम दिख रही है",
    fix: "सिर्फ़ withdrawable balance निकाला जा सकता है। Bonus पहले wagering से खेलना होता है, और ऐप में minimum withdrawal की सीमा भी होती है।",
  },
];

const faqs = [
  {
    q: "Teen Patti Master से पैसे कैसे निकालें?",
    a: "Wallet या Withdraw सेक्शन खोलें, अपने नाम का UPI ID या बैंक account जोड़ें, withdrawable balance के अंदर रकम डालें, confirm करें और जो order ID दिखे उसका screenshot रखें।",
  },
  {
    q: "Teen Patti Master withdrawal में कितना समय लगता है?",
    a: "छोटी रकम UPI पर अक्सर उसी दिन आ जाती है। पहला withdrawal, बड़ी रकम, weekend और बैंक की छुट्टी में थोड़ा ज़्यादा समय लग सकता है।",
  },
  {
    q: "Bonus की रकम सीधे withdraw क्यों नहीं होती?",
    a: "Bonus खेलने के लिए credit है। ऐप की wagering शर्त पूरी होने के बाद उससे जीती रकम withdrawable balance में आ जाती है।",
  },
  {
    q: "Withdrawal के लिए कौन से payment तरीके चलते हैं?",
    a: "Google Pay, PhonePe, Paytm और BHIM जैसे UPI ऐप, और आपके अपने नाम के बैंक account में IMPS transfer।",
  },
  {
    q: "पैसे कटे पर chips नहीं आए, क्या करें?",
    a: "10 से 15 मिनट रुकें। फिर भी chips न आएँ तो UPI रसीद से 12 अंकों का UTR नंबर कॉपी करें, ऐप में Support खोलें, recharge issue चुनें और UTR व screenshot भेजें।",
  },
];

export default function TeenPattiMasterWithdrawalHindi() {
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
          Withdrawal और KYC • हिंदी गाइड
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          Teen Patti Master Withdrawal Kaise Kare? UPI और बैंक में पैसे निकालने के आसान स्टेप
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          इस गाइड में जानें कि Teen Patti Master से UPI या बैंक में पैसे कैसे निकालते हैं, KYC कब चाहिए, withdrawable balance
          क्या होता है और withdrawal pending हो तो क्या करें।
        </p>
        <p className="text-sm">
          Read in English:{" "}
          <Link href="/blog/teen-patti-master-withdrawal" hrefLang="en-IN" className="text-amber-400 underline">
            Teen Patti Master withdrawal guide
          </Link>
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">छोटा जवाब</h2>
        <p>
          Withdraw सेक्शन खोलें, <strong className="text-white">अपने नाम</strong> का UPI ID या बैंक account जोड़ें,{" "}
          <strong className="text-white">withdrawable balance</strong> के अंदर रकम डालें, confirm करें और order ID सँभालकर
          रखें। नाम का मेल, पूरी KYC और bonus की जगह असली जीत निकालना: यही तीन बातें withdrawal को आसान बनाती हैं।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">पहले withdrawal से पहले ये तैयारी करें</h2>
        <ul className="space-y-2 list-disc pl-6">
          <li><strong className="text-white">मोबाइल नंबर bind करें।</strong> Bind किया account ही withdrawal के लिए तैयार होता है।</li>
          <li><strong className="text-white">अपना ही बैंक account या UPI ID लगाएँ।</strong> नाम वही हो जो KYC में है।</li>
          <li><strong className="text-white">PAN कार्ड पास रखें।</strong> बड़ी रकम के लिए KYC में आम तौर पर PAN लगता है।</li>
          <li><strong className="text-white">अपना balance समझें।</strong> Wallet में deposit, जीत और bonus अलग-अलग दिख सकते हैं।</li>
          <li><strong className="text-white">छोटी रकम से शुरू करें</strong> ताकि पहली बार में पूरा तरीका समझ आ जाए।</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Withdrawal कैसे करें: स्टेप बाय स्टेप</h2>
        <ol className="space-y-2 list-decimal pl-6">
          <li>ऐप खोलें और lobby में wallet या <strong className="text-white">Withdraw</strong> बटन दबाएँ।</li>
          <li><strong className="text-white">Withdrawable</strong> रकम देखें, यही रकम निकाली जा सकती है।</li>
          <li>Payout का तरीका जोड़ें: UPI ID, या बैंक account नंबर, IFSC कोड और account holder का नाम।</li>
          <li>रकम डालें: minimum से ऊपर और withdrawable balance के अंदर।</li>
          <li>Confirm करें। <strong className="text-white">Order ID</strong> दिखेगा, उसका screenshot ले लें।</li>
          <li>Status pending से completed होने पर अपना बैंक statement देखें।</li>
        </ol>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Withdrawable balance wallet से कम क्यों दिखता है?</h2>
        <p>
          Sign-up bonus और deposit offer से मिला credit खेलने के लिए होता है। इसे withdrawable बनाने के लिए उसकी कुछ गुना रकम
          दाँव पर लगानी होती है, जिसे wagering कहते हैं। शर्त पूरी होते ही जीती रकम withdrawable balance में आ जाती है। पूरा हिसाब
          हमारी{" "}
          <Link href="/blog/teen-patti-master-bonus-hindi" className="text-amber-400 underline">₹51 bonus हिंदी गाइड</Link> में है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">KYC और tax: क्या सामान्य है</h2>
        <p>
          बड़ी रकम निकालने से पहले पहचान की जाँच (KYC) होना सामान्य है। Documents सिर्फ़ ऐप के अंदर upload करें। जहाँ
          online gaming की जीत पर tax लागू होता है, वहाँ platform उसे payout से अपने-आप काट लेता है, आपको अलग से कुछ नहीं
          भेजना होता।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Withdrawal की आम दिक्कतें और उनका हल</h2>
        <div className="space-y-3">
          {problems.map((p) => (
            <div key={p.issue} className="bg-slate-900/60 p-5 rounded-xl border border-slate-800">
              <h3 className="font-semibold text-white mb-1">{p.issue}</h3>
              <p className="text-sm text-slate-400">{p.fix}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Support ticket में क्या लिखें</h2>
        <ul className="space-y-2 list-disc pl-6">
          <li>अपनी user ID (profile में) और bind किया मोबाइल नंबर</li>
          <li>Withdrawal का order ID, रकम, तारीख और समय</li>
          <li>Order status का screenshot और उस दिन का बैंक statement</li>
          <li>एक साफ़ लाइन: &quot;[तारीख] का ₹X का withdrawal pending है, कृपया UTR बताएँ।&quot;</li>
        </ul>
        <p>
          Ticket ऐप के अंदर Help सेक्शन से बनाएँ। सभी support तरीके हमारी{" "}
          <Link href="/blog/teen-patti-master-customer-care" className="text-amber-400 underline">customer care गाइड</Link> में हैं।
          Login में दिक्कत हो तो{" "}
          <Link href="/blog/teen-patti-master-login-hindi" className="text-amber-400 underline">login problem हिंदी गाइड</Link> देखें।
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

      <Sources lang="hi" ids={["tax"]} />

      <p className="text-xs text-slate-400">
        18+ के लिए। अपना बजट तय करके खेलें। हमारा{" "}
        <Link href="/responsible-gaming" className="text-amber-400 underline">Responsible Gaming</Link> पेज पढ़ें।
      </p>
    </article>
  );
}
