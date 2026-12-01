import React from "react";
import Link from "next/link";

const steps = [
  { key: "step-1", text: "ऐप खोलें, login करें और main lobby में आ जाएँ।" },
  { key: "step-2", text: "Customer Service / Support बटन दबाएँ। यह आम तौर पर ऊपर दाईं तरफ़ या Settings के पास होता है।" },
  { key: "step-3", text: "अपनी दिक्कत की category चुनें: Deposit issue, Withdrawal pending या Account security।" },
  { key: "step-4", text: "एक-दो लाइन में दिक्कत लिखें और payment रसीद का screenshot लगाएँ। Ticket नंबर तुरंत दिख जाता है, जिससे आप उसकी progress देख सकते हैं।" },
];

const officialSigns = [
  {
    title: "Support हमेशा ऐप के अंदर",
    text: "Teen Patti Master का official support सिर्फ़ in-app chat से चलता है। Social media या दूसरी websites पर दिए helpline नंबर official नहीं हैं।",
  },
  {
    title: "आपकी जानकारी आपके पास रहती है",
    text: "Support कभी आपका password, UPI PIN या OTP नहीं माँगता, और न ही AnyDesk या TeamViewer जैसे screen-sharing ऐप install करने को कहता है।",
  },
  {
    title: "सिर्फ़ official ऐप",
    text: "ऐप official लिंक से install करें, ताकि Support बटन आपको असली टीम से जोड़े।",
  },
];

const faqs = [
  {
    q: "क्या Teen Patti Master customer care का कोई phone या WhatsApp नंबर है?",
    a: "Teen Patti Master support in-app chat और ticket system से चलता है, ताकि हर request आपके account और order ID से जुड़ी रहे। कोई public phone या WhatsApp helpline नहीं है, इसलिए social media या दूसरी websites पर दिखने वाला कोई भी नंबर official नहीं है।",
  },
  {
    q: "Teen Patti Master support कितनी जल्दी जवाब देता है?",
    a: "Chat assistant आम सवालों का जवाब तुरंत देता है, और ज़्यादा मदद चाहिए तो support agent आम तौर पर कुछ ही मिनटों में chat में जुड़ जाता है।",
  },
  {
    q: "बैंक से पैसे कट गए पर chips नहीं आए, कब ठीक होगा?",
    a: "अपने UPI ऐप से 12 अंकों का UTR नंबर कॉपी करें और support chat में भेजें। Payment match होते ही chips आपके wallet में आ जाते हैं। अगर payment बैंक की तरफ़ से fail हुआ था, तो बैंक पैसे आम तौर पर 24 से 48 घंटे में आपके account में लौटा देता है।",
  },
  {
    q: "Support को कौन सी जानकारी देनी चाहिए?",
    a: "अपनी user ID, order ID या UTR नंबर, रकम, समय और एक screenshot। Official support कभी आपका password, UPI PIN या OTP नहीं माँगता।",
  },
];

export default function TeenPattiMasterCustomerCareHindi() {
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
          Customer Care • हिंदी गाइड
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          Teen Patti Master Customer Care Se Kaise Baat Kare? ऐप के अंदर support पाने का आसान तरीका
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          इस गाइड में जानें कि Teen Patti Master में support chat कैसे खोलते हैं, deposit के chips न आएँ तो क्या करें,
          withdrawal में देर हो तो ticket कैसे बनाएँ और official support को कैसे पहचानें।
        </p>
        <p className="text-sm">
          Read in English:{" "}
          <Link href="/blog/teen-patti-master-customer-care" hrefLang="en-IN" className="text-amber-400 underline">
            Teen Patti Master customer care guide
          </Link>
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">छोटा जवाब</h2>
        <p>
          Teen Patti Master customer care ऐप के अंदर ही है। Lobby से <strong className="text-white">Support</strong> खोलें,
          अपनी दिक्कत चुनें और अपना <strong className="text-white">order ID या UTR नंबर</strong> भेजें। Chat आम सवालों का
          जवाब तुरंत देता है और ज़रूरत हो तो support agent जुड़ जाता है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Teen Patti Master customer care कैसे काम करता है</h2>
        <ul className="space-y-2 list-disc pl-6">
          <li>
            <strong className="text-white">ऐप के अंदर help desk।</strong> सारा support ऐप के chat और ticket system से चलता है,
            इसलिए आपकी request शुरू से ही आपके account, payments और game history से जुड़ी रहती है।
          </li>
          <li>
            <strong className="text-white">Chat assistant और agents।</strong> Chat assistant आम सवालों का जवाब तुरंत देता है।
            Payment या account की बात हो तो वह आपकी chat support agent को दे देता है।
          </li>
          <li>
            <strong className="text-white">Network कमज़ोर है?</strong> अगर connection की वजह से tables load नहीं हो रहीं, तो
            signal लौटने तक{" "}
            <Link href="/blog/teen-patti-master-offline-hindi" className="text-amber-400 underline">offline mode हिंदी गाइड</Link>{" "}
            देखकर practice जारी रखें।
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">4 स्टेप में Teen Patti Master support से संपर्क करें</h2>
        <ol className="space-y-2 list-decimal pl-6">
          {steps.map((s) => (
            <li key={s.key}>{s.text}</li>
          ))}
        </ol>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Deposit हो गया पर chips नहीं आए</h2>
        <ol className="space-y-2 list-decimal pl-6">
          <li>
            PhonePe, Google Pay या Paytm में वह payment खोलें और <strong className="text-white">12 अंकों का UTR नंबर</strong>{" "}
            कॉपी करें।
          </li>
          <li>Support chat में UTR और screenshot भेजें। Payment match होते ही chips आपके wallet में आ जाते हैं।</li>
        </ol>
        <p>
          नए player हैं? पहले deposit से पहले अपने free welcome chips लें, पूरा तरीका हमारी{" "}
          <Link href="/blog/teen-patti-master-bonus-hindi" className="text-amber-400 underline">₹51 bonus हिंदी गाइड</Link> में है।
          Failed UPI payment से लेकर daily limit तक, deposit की हर स्थिति हमारी{" "}
          <Link href="/blog/teen-patti-master-add-cash-problem-hindi" className="text-amber-400 underline">add cash problem हिंदी गाइड</Link>{" "}
          में समझाई गई है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Withdrawal में देर हो तो</h2>
        <ul className="space-y-2 list-disc pl-6">
          <li>
            <strong className="text-white">आम समय:</strong> ज़्यादातर UPI और IMPS withdrawal कुछ ही मिनटों में आपके account
            में पहुँच जाते हैं।
          </li>
          <li>
            <strong className="text-white">देर रात का payout:</strong> बैंक देर रात maintenance करते हैं, इसलिए उस समय के payout
            में थोड़ा ज़्यादा समय लग सकता है। 24 घंटे बाद भी पैसे न आएँ तो अपने{" "}
            <strong className="text-white">withdrawal order ID</strong> के साथ ticket बनाएँ।
          </li>
        </ul>
        <p>
          KYC, limits और payout का पूरा तरीका हमारी{" "}
          <Link href="/blog/teen-patti-master-withdrawal-hindi" className="text-amber-400 underline">withdrawal हिंदी गाइड</Link>{" "}
          में है, और हर status का मतलब{" "}
          <Link href="/blog/teen-patti-master-withdrawal-pending-hindi" className="text-amber-400 underline">withdrawal pending हिंदी गाइड</Link>{" "}
          में समझाया गया है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Official support को कैसे पहचानें</h2>
        <div className="space-y-3">
          {officialSigns.map((o) => (
            <div key={o.title} className="bg-slate-900/60 p-5 rounded-xl border border-slate-800">
              <h3 className="font-semibold text-white mb-1">{o.title}</h3>
              <p className="text-sm text-slate-400">{o.text}</p>
            </div>
          ))}
        </div>
        <p>
          Official ऐप install करने के आसान स्टेप हमारी{" "}
          <Link href="/blog/teen-patti-master-apk-download-hindi" className="text-amber-400 underline">APK download हिंदी गाइड</Link>{" "}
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

      <p className="text-xs text-slate-500">
        18+ के लिए। अपना बजट तय करके खेलें। हमारा{" "}
        <Link href="/responsible-gaming" className="text-amber-400 underline">Responsible Gaming</Link> पेज पढ़ें।
      </p>
    </article>
  );
}
