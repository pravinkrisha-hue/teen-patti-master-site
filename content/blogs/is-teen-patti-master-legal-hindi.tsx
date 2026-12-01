import React from "react";
import Link from "next/link";
import { updatedMonth } from "./pageInfo";

const SLUG = "is-teen-patti-master-legal-hindi";

const faqs = [
  {
    q: "क्या Teen Patti Master भारत में legal है?",
    a: "Online Gaming Act, 2025 (PROGA) के बाद भारत में पैसे लगाकर खेले जाने वाले online games, जिनमें real money Teen Patti भी शामिल है, पर रोक है। इनके विज्ञापन और payments पर भी रोक है। Free chips, offline या दोस्तों के साथ बिना पैसे के Teen Patti इस रोक से बाहर है।",
  },
  {
    q: "PROGA 2025 क्या है?",
    a: "PROGA यानी Promotion and Regulation of Online Gaming Act, 2025। संसद ने इसे अगस्त 2025 में पास किया और 22 अगस्त 2025 को राष्ट्रपति की मंज़ूरी मिली। यह online money games, उनके विज्ञापन और payments पर रोक लगाता है और e-sports व online social games को बढ़ावा देता है।",
  },
  {
    q: "क्या पैसे से खेलने पर खिलाड़ी को सज़ा होगी?",
    a: "Act की सज़ाएँ उन लोगों के लिए हैं जो online money games चलाते हैं, उनका विज्ञापन करते हैं या उनके payments process करते हैं। सरकारी सारांश खिलाड़ियों को उन लोगों में गिनते हैं जिनकी सुरक्षा के लिए यह कानून बना है। यह सामान्य जानकारी है, कानूनी सलाह नहीं।",
  },
  {
    q: "क्या Teen Patti खेलना ही गैर-कानूनी है?",
    a: "नहीं। Teen Patti एक पारंपरिक ताश का खेल है। 2025 का कानून सिर्फ़ उन online games पर लागू होता है जिनमें पैसे लगाकर पैसे जीतने की उम्मीद होती है।",
  },
  {
    q: "क्या online game की जीत पर tax लगता है?",
    a: "हाँ। Income Tax नियमों के अनुसार online games की net जीत पर 30% tax लगता है, और पैसे निकालते समय या साल के अंत में net जीत पर 30% TDS कटता है।",
  },
];

const rows = [
  ["परिवार और दोस्तों के साथ, बिना पैसे के", "PROGA से बाहर", "दिवाली पर खेलने का पारंपरिक तरीका"],
  ["ऐप में free chips या offline टेबल", "Money-game रोक से बाहर", "practice और रैंकिंग सीखने के लिए बढ़िया"],
  ["Real money वाली online टेबल", "PROGA की रोक में", "skill हो या chance, दोनों पर लागू"],
  ["E-sports और online social games", "मान्यता और बढ़ावा", "खिलाड़ी से पैसे का दाँव नहीं"],
];

export default function IsTeenPattiMasterLegalHindi() {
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
          कानूनी जानकारी • हिंदी गाइड • Updated {updatedMonth(SLUG)}
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          क्या Teen Patti Master भारत में Legal है? PROGA 2025 आसान भाषा में
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          पहले जवाब था &quot;यह आपके राज्य पर निर्भर है&quot;। अगस्त 2025 में भारत ने पूरे देश के लिए एक कानून बनाया:
          Promotion and Regulation of Online Gaming Act (PROGA)। जानें यह कानून क्या कहता है, जीत पर tax कैसे लगता है, और
          Teen Patti का मज़ा लेने के कौन-से तरीके हैं। यह आसान भाषा में जानकारी है, कानूनी सलाह नहीं।
        </p>
        <p className="text-sm">
          Read in English:{" "}
          <Link href="/blog/is-teen-patti-master-legal" hrefLang="en-IN" className="text-amber-400 underline">
            Is Teen Patti Master legal in India? PROGA 2025 explained
          </Link>
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">छोटा जवाब</h2>
        <p>
          <strong className="text-white">Real money</strong> से online Teen Patti खेलना <strong className="text-white">PROGA 2025</strong>{" "}
          के दायरे में आता है, जो पैसे वाले online games पर रोक लगाता है, चाहे वे skill के हों या chance के। Free chips,
          offline या दोस्तों के साथ बिना पैसे के Teen Patti इस रोक से बाहर है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">PROGA 2025 में क्या है</h2>
        <ul className="space-y-2 list-disc pl-6">
          <li><strong className="text-white">Online money games चलाने पर रोक:</strong> 3 साल तक की जेल और/या ₹1 करोड़ तक जुर्माना।</li>
          <li><strong className="text-white">विज्ञापन पर रोक:</strong> 2 साल तक की जेल और/या ₹50 लाख तक जुर्माना।</li>
          <li><strong className="text-white">Payments पर रोक:</strong> बैंक और payment कंपनियाँ इन games के लेन-देन process नहीं कर सकतीं।</li>
          <li><strong className="text-white">E-sports और social games को बढ़ावा:</strong> इनके लिए एक राष्ट्रीय authority बनाई गई है।</li>
        </ul>
        <p>
          कानून को 22 अगस्त 2025 को राष्ट्रपति की मंज़ूरी मिली। यह भारत के लोगों को दी जाने वाली सेवाओं पर लागू होता है,
          चाहे वे विदेश से चलती हों।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Skill या chance: क्या बदला</h2>
        <p>
          2025 से पहले सबसे बड़ा सवाल था कि खेल मुख्य रूप से skill का है या chance का। 1967 में Supreme Court ने rummy को
          मुख्य रूप से skill का खेल माना था। PROGA में online money game की परिभाषा ऐसी है कि वह skill, chance या दोनों पर
          आधारित हो, रोक हर हाल में लागू होती है।
        </p>
        <p>
          इससे पहले हर राज्य के अपने नियम थे, जैसे Telangana और Andhra Pradesh ने पैसे वाली online gaming पर रोक लगाई थी।
          राज्यवार पूरी तालिका हमारी{" "}
          <Link href="/blog/is-teen-patti-master-legal" className="text-amber-400 underline">English गाइड</Link> में है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">खेलने के तरीके और उनकी स्थिति</h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm min-w-[520px]">
            <thead className="bg-slate-900/80">
              <tr>
                <th className="p-3 text-left text-xs text-amber-300 font-semibold">कैसे खेलते हैं</th>
                <th className="p-3 text-left text-xs text-amber-300 font-semibold">स्थिति</th>
                <th className="p-3 text-left text-xs text-amber-300 font-semibold">जानने लायक</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {rows.map(([a, b, c]) => (
                <tr key={a}>
                  <td className="p-3 align-top font-semibold text-white">{a}</td>
                  <td className="p-3 align-top">{b}</td>
                  <td className="p-3 align-top">{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">जीत पर tax</h2>
        <ul className="space-y-2 list-disc pl-6">
          <li><strong className="text-white">30% tax:</strong> online games की net जीत पर, चाहे खेल skill का हो या chance का।</li>
          <li><strong className="text-white">30% TDS:</strong> पैसे निकालते समय, या साल के अंत में अगर आपने पैसे नहीं निकाले।</li>
          <li><strong className="text-white">Net जीत:</strong> निकाली गई रकम (और बचा balance) में से जमा की गई रकम घटाकर।</li>
        </ul>
        <p>अपने deposit और withdrawal का रिकॉर्ड रखें, इससे return भरना आसान हो जाता है।</p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">खिलाड़ियों के लिए आसान टिप्स</h2>
        <ul className="space-y-2 list-disc pl-6">
          <li>Wallet में कम balance रखें और नियमित रूप से अपने UPI या बैंक में निकालें। तरीका हमारी{" "}
            <Link href="/blog/teen-patti-master-withdrawal-hindi" className="text-amber-400 underline">withdrawal हिंदी गाइड</Link> में है।</li>
          <li>ऐप सिर्फ़ official link से इंस्टॉल करें और मदद के लिए in-app support इस्तेमाल करें।</li>
          <li>अपना OTP, UPI PIN और पासवर्ड किसी से साझा न करें।</li>
          <li>Free chips और offline टेबल पर practice करें। नियम हमारी{" "}
            <Link href="/blog/teen-patti-master-kaise-khele" className="text-amber-400 underline">Teen Patti kaise khele</Link> गाइड में हैं।</li>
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

      <section className="space-y-2 text-sm">
        <h2 className="text-xl font-bold text-white">स्रोत</h2>
        <ul className="space-y-1 list-disc pl-6">
          <li><a href="https://www.meity.gov.in/static/uploads/2025/10/8a7f103cefc68ed8aaa2ebc9a2ed7c13.pdf" target="_blank" rel="noopener noreferrer" className="text-amber-400 underline">Online Gaming Act, 2025 का पूरा पाठ (MeitY)</a></li>
          <li><a href="https://www.pib.gov.in/PressNoteDetails.aspx?NoteId=155075&ModuleId=3" target="_blank" rel="noopener noreferrer" className="text-amber-400 underline">सरकारी press note (PIB)</a></li>
          <li><a href="https://www.incometaxindia.gov.in/w/winnings-from-online-games" target="_blank" rel="noopener noreferrer" className="text-amber-400 underline">Online games की जीत पर tax (Income Tax Department)</a></li>
        </ul>
        <p className="text-xs text-slate-500">
          18+ के लिए। यह सामान्य जानकारी है, कानूनी या tax सलाह नहीं। हमारा{" "}
          <Link href="/responsible-gaming" className="text-amber-400 underline">Responsible Gaming</Link> पेज भी पढ़ें।
        </p>
      </section>
    </article>
  );
}
