import React from "react";
import Link from "next/link";

const quick = [
  { problem: "OTP नहीं आ रहा", fix: "60 सेकंड रुकें, नेटवर्क बदलें, SMS फ़िल्टर देखें, फिर एक बार Resend करें" },
  { problem: "Reinstall के बाद guest account गायब", fix: "पुरानी user ID के साथ in-app support से संपर्क करें; आगे से नंबर bind करें" },
  { problem: "Account blocked या frozen", fix: "VPN बंद करें, एक ही account रखें और in-app support से बात करें" },
  { problem: "Loading screen पर अटका", fix: "ऐप अपडेट करें, cache साफ़ करें, फ़ोन की तारीख और समय automatic करें" },
  { problem: "मोबाइल नंबर बदल गया या खो गया", fix: "Support से नंबर बदलवाएँ या उसी नंबर की नई SIM लें" },
  { problem: "Login पर Network error", fix: "Wi-Fi और मोबाइल डेटा के बीच बदलें, data saver बंद करें" },
];

const faqs = [
  {
    q: "Teen Patti Master का OTP क्यों नहीं आ रहा?",
    a: "आम वजहें हैं: DND सेटिंग, कमज़ोर नेटवर्क, SMS रोकने वाला कोई ऐप, dual-SIM फ़ोन में दूसरी SIM, या बार-बार OTP माँगना। एक मिनट रुकें, नेटवर्क बदलें, SMS फ़िल्टर देखें और एक बार फिर OTP माँगें।",
  },
  {
    q: "क्या uninstall के बाद guest account वापस मिल सकता है?",
    a: "पुरानी user ID और deposit की रसीद के साथ support से संपर्क करें। Guest account फ़ोन से जुड़ा होता है, इसलिए ऐप इंस्टॉल करते ही Bind Mobile करना सबसे अच्छा तरीका है।",
  },
  {
    q: "क्या एक Teen Patti Master account दो फ़ोन पर चल सकता है?",
    a: "हाँ, नए फ़ोन पर अपने bind किए नंबर और OTP से login कर सकते हैं। बेहतर है कि एक समय पर एक ही फ़ोन पर खेलें।",
  },
  {
    q: "Account blocked हो जाए तो क्या करें?",
    a: "VPN बंद करें, एक फ़ोन पर एक ही account रखें और ऐप के अंदर Support से अपनी user ID के साथ संपर्क करें। जाँच चलने तक नया account न बनाएँ।",
  },
  {
    q: "क्या मुझे अपना OTP किसी को बताना चाहिए?",
    a: "नहीं। OTP, UPI PIN और पासवर्ड हमेशा अपने पास रखें। Login की मदद के लिए सिर्फ़ ऐप के अंदर वाला Support इस्तेमाल करें।",
  },
];

export default function TeenPattiMasterLoginHindi() {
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
          Login और account • हिंदी गाइड
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          Teen Patti Master Login Problem? OTP, Guest ID और Account का आसान हल
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          Teen Patti Master में login की लगभग हर दिक्कत छह में से किसी एक तरह की होती है, और ज़्यादातर दो-तीन मिनट में ठीक हो
          जाती है। नीचे टेबल में अपनी समस्या ढूँढें, फिर उसके आसान स्टेप अपनाएँ।
        </p>
        <p className="text-sm">
          Read in English:{" "}
          <Link href="/blog/teen-patti-master-login" hrefLang="en-IN" className="text-amber-400 underline">
            Teen Patti Master login problem guide
          </Link>
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">छोटा जवाब</h2>
        <p>
          OTP न आए तो एक मिनट रुकें, नेटवर्क बदलें और SMS फ़िल्टर देखें, फिर एक बार Resend करें। Loading screen पर अटके तो
          ऐप अपडेट करें, cache साफ़ करें और फ़ोन की तारीख-समय automatic करें। Account की किसी भी दिक्कत के लिए ऐप के अंदर
          Support से अपनी user ID के साथ बात करें।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">अपनी login समस्या ढूँढें</h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900 text-amber-300">
              <tr>
                <th className="p-3">समस्या</th>
                <th className="p-3">आसान हल</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {quick.map((r) => (
                <tr key={r.problem}>
                  <td className="p-3 font-semibold text-white">{r.problem}</td>
                  <td className="p-3">{r.fix}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">OTP नहीं आ रहा: ये स्टेप अपनाएँ</h2>
        <ol className="space-y-2 list-decimal pl-6">
          <li><strong className="text-white">60 सेकंड रुकें।</strong> व्यस्त समय में SMS थोड़ी देर से आ सकता है। बार-बार Resend दबाने से कुछ देर के लिए OTP रुक सकता है।</li>
          <li><strong className="text-white">सही SIM देखें।</strong> Dual-SIM फ़ोन में वही नंबर डालें जिसकी SIM फ़ोन में चालू है।</li>
          <li><strong className="text-white">Spam और promotions फ़ोल्डर देखें।</strong> कई फ़ोन और Truecaller जैसे ऐप automatic SMS को अलग फ़ोल्डर में रख देते हैं।</li>
          <li><strong className="text-white">DND सेटिंग देखें।</strong> सख़्त Do Not Disturb सेटिंग कुछ automatic SMS रोक सकती है।</li>
          <li><strong className="text-white">नेटवर्क रीसेट करें।</strong> दस सेकंड के लिए airplane mode चालू करें, फिर बंद करें।</li>
          <li><strong className="text-white">थोड़ी देर बाद फिर कोशिश करें।</strong> ज़्यादा बार OTP माँगा हो तो 30 से 60 मिनट बाद एक बार माँगें।</li>
        </ol>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Guest account और Bind Mobile</h2>
        <p>
          अगर आपने मोबाइल नंबर bind किए बिना खेला है, तो आपका account guest account है और उसका डेटा फ़ोन में रहता है। ऐप
          uninstall करने या फ़ोन बदलने से पहले profile में जाकर <strong className="text-white">Bind Mobile</strong> ज़रूर करें।
          इससे आपका account और balance आपके नंबर से जुड़ जाता है और ₹51 welcome bonus भी मिलता है। पुराने guest account के लिए
          अपनी user ID (पुराने screenshot में देखें) और deposit की रसीद के साथ support से बात करें। अपडेट करने से पहले{" "}
          <Link href="/blog/teen-patti-master-update-kaise-kare" className="text-amber-400 underline">Teen Patti Master update kaise kare</Link>{" "}
          गाइड पढ़ें।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Loading screen पर अटक गया?</h2>
        <ul className="space-y-2 list-disc pl-6">
          <li><strong className="text-white">ऐप अपडेट करें।</strong> नया वर्ज़न सर्वर से सबसे अच्छे से जुड़ता है।</li>
          <li><strong className="text-white">Cache साफ़ करें:</strong> Settings → Apps → Teen Patti Master → Storage → Clear cache। नंबर bind न हो तो &quot;Clear data&quot; न दबाएँ।</li>
          <li><strong className="text-white">तारीख और समय automatic करें।</strong> ग़लत समय से सुरक्षित connection नहीं बन पाता।</li>
          <li><strong className="text-white">कम से कम 1 GB जगह खाली करें</strong> और फ़ोन restart करें।</li>
        </ul>
        <p>
          ऐप इंस्टॉल ही न हो रहा हो तो{" "}
          <Link href="/blog/teen-patti-master-download-guide" className="text-amber-400 underline">App not installed fix गाइड</Link>{" "}
          देखें।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">मोबाइल नंबर बदल गया या खो गया</h2>
        <p>
          OTP हमेशा bind किए गए नंबर पर आता है। अगर पुराना फ़ोन अभी भी logged in है, तो profile में नंबर बदलने का विकल्प देखें।
          नहीं तो अपनी user ID, KYC जानकारी और हाल के deposit या withdrawal की जानकारी के साथ support से संपर्क करें। अपने ऑपरेटर
          से उसी नंबर की नई SIM लेना अक्सर सबसे तेज़ तरीका होता है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Account सुरक्षित रखने के आसान नियम</h2>
        <ul className="space-y-2 list-disc pl-6">
          <li>OTP, UPI PIN और पासवर्ड सिर्फ़ अपने पास रखें।</li>
          <li>एक फ़ोन पर एक ही account रखें और VPN के बिना खेलें।</li>
          <li>मदद के लिए हमेशा ऐप के अंदर वाला Support इस्तेमाल करें। सभी तरीके हमारी{" "}
            <Link href="/blog/teen-patti-master-customer-care" className="text-amber-400 underline">customer care गाइड</Link> में हैं।</li>
          <li>पैसे निकालने के स्टेप के लिए{" "}
            <Link href="/blog/teen-patti-master-withdrawal-hindi" className="text-amber-400 underline">Teen Patti Master withdrawal kaise kare</Link> पढ़ें।</li>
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

      <p className="text-xs text-slate-500">
        18+ के लिए। सोच-समझकर और अपनी सीमा में खेलें। हमारा{" "}
        <Link href="/responsible-gaming" className="text-amber-400 underline">Responsible Gaming</Link> पेज पढ़ें।
      </p>
    </article>
  );
}
