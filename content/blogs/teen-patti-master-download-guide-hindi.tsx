import React from "react";
import Image from "next/image";
import Link from "next/link";

const quickTable = [
  { error: "App not installed", cause: "फ़ोन में पहले से किसी दूसरी फाइल से इंस्टॉल हुई पुरानी कॉपी है", fix: "मोबाइल नंबर bind करें, पुराना ऐप uninstall करें, फिर से इंस्टॉल करें" },
  { error: "App not installed as package appears to be invalid", cause: "डाउनलोड बीच में रुक गया", fix: "फाइल delete करें और Wi-Fi पर दोबारा डाउनलोड करें" },
  { error: "There was a problem parsing the package (Parse error)", cause: "फाइल अधूरी है, या Android वर्ज़न बहुत पुराना है", fix: "दोबारा डाउनलोड करें; अपना Android वर्ज़न देखें" },
  { error: "For your security, your phone is not allowed to install unknown apps", cause: "Browser के लिए install की अनुमति बंद है", fix: "उसी एक browser के लिए \"Install unknown apps\" चालू करें" },
  { error: "Blocked by Play Protect / File might be harmful", cause: "Play Store के बाहर की हर ऐप पर Android यह संदेश दिखाता है", fix: "भरोसेमंद लिंक से आई फाइल हो तो आगे बढ़ें (नीचे देखें)" },
  { error: "Install बटन ग्रे है", cause: "कोई screen-overlay ऐप चल रहा है", fix: "Chat bubbles, screen filter और floating ऐप बंद करें" },
  { error: "Insufficient storage", cause: "फाइल खोलने के लिए फ़ोन में जगह कम है", fix: "कम से कम 300 से 500 MB खाली करें" },
];

const faqs = [
  {
    q: "Teen Patti Master इंस्टॉल करते समय \"App not installed\" क्यों आता है?",
    a: "सबसे आम वजह यह है कि फ़ोन में ऐप की पुरानी कॉपी पहले से है, जो किसी दूसरी फाइल से इंस्टॉल हुई थी, और Android दोनों को मिलाने नहीं देता। पहले पुराने ऐप में अपना मोबाइल नंबर bind करें, फिर उसे uninstall करके नई फाइल इंस्टॉल करें। इसके बाद सबसे आम वजहें अधूरा डाउनलोड और कम storage हैं।",
  },
  {
    q: "क्या \"Install unknown apps\" चालू करना ठीक है?",
    a: "हाँ, अगर आप यह अनुमति सिर्फ़ उसी browser को दें जिससे फाइल डाउनलोड की, सिर्फ़ वही एक भरोसेमंद ऐप इंस्टॉल करें और बाद में अनुमति फिर से बंद कर दें। जिन ऐप को आप नहीं पहचानते, उनके लिए इसे चालू न करें।",
  },
  {
    q: "Uninstall करके दोबारा इंस्टॉल करने पर balance तो नहीं जाएगा?",
    a: "अगर account मोबाइल नंबर से जुड़ा है तो नहीं, क्योंकि balance गेम के server पर सेव रहता है, फ़ोन में नहीं। Guest account सिर्फ़ उसी फ़ोन में रहता है, इसलिए uninstall से पहले नंबर bind कर लें।",
  },
  {
    q: "ऐप इंस्टॉल हो गया पर खोलते ही बंद हो जाता है, क्या करें?",
    a: "फ़ोन restart करें, Settings → Apps → Teen Patti Master → Storage से cache clear करें और कम से कम 1 GB जगह खाली रखें। फिर भी बंद हो तो uninstall करके latest फाइल की नई कॉपी इंस्टॉल करें।",
  },
  {
    q: "क्या iPhone पर Teen Patti Master इंस्टॉल हो सकता है?",
    a: "हाँ। iPhone पर download बटन दबाएँ, ऐप का App Store पेज खुलेगा, वहाँ Get दबाएँ। APK फाइल सिर्फ़ Android के लिए है; iPhone पर ऐप App Store से इंस्टॉल होते हैं, इसलिए \"iOS APK\" देने वाली साइट से बचें।",
  },
  {
    q: "इंस्टॉल करते समय \"Parse error\" आए तो कैसे ठीक करें?",
    a: "Parse error का मतलब है कि APK पूरा डाउनलोड नहीं हुआ या आपका Android वर्ज़न बहुत पुराना है। फाइल delete करें, अच्छे Wi-Fi पर दोबारा डाउनलोड करें और देखें कि फ़ोन में Android 5.0 या नया वर्ज़न है।",
  },
];

export default function TeenPattiMasterDownloadGuideHindi() {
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
          Install problem • हिंदी गाइड
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          Teen Patti Master App Not Installed? हर install error और उसका आसान हल
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          फाइल डाउनलोड की, Install दबाया और Android ने मना कर दिया? पहली बार में ऐसा लगभग सबके साथ होता है, क्योंकि फ़ोन Play
          Store के बाहर से आई हर ऐप को ध्यान से जाँचता है। अच्छी बात यह है कि हर install error की वजह आसान होती है और आम तौर पर
          पाँच मिनट से कम में ठीक हो जाती है। अभी तक ऐप डाउनलोड नहीं किया है तो पहले हमारी{" "}
          <Link href="/blog/teen-patti-master-apk-download-hindi" className="text-amber-400 underline">APK download हिंदी गाइड</Link> देखें।
        </p>
        <p className="text-sm">
          Read in English:{" "}
          <Link href="/blog/teen-patti-master-download-guide" hrefLang="en-IN" className="text-amber-400 underline">
            Teen Patti Master app not installed: every install problem and fix
          </Link>
        </p>
        <div className="flex justify-center">
          <Image
            src="/teen-patti-master-download.webp"
            alt="Teen Patti Master App not installed और दूसरे install error कैसे ठीक करें"
            width={512}
            height={512}
            sizes="(max-width: 560px) 100vw, 512px"
            className="w-full max-w-[512px] h-auto rounded-2xl border border-slate-800 shadow-xl"
            priority
          />
        </div>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">छोटा जवाब</h2>
        <p>
          Teen Patti Master की लगभग हर install दिक्कत इन चार में से किसी एक वजह से होती है: फ़ोन में पहले से{" "}
          <strong className="text-white">पुरानी कॉपी</strong>, <strong className="text-white">अधूरा डाउनलोड</strong>,{" "}
          <strong className="text-white">&quot;Install unknown apps&quot;</strong> की अनुमति बंद, या{" "}
          <strong className="text-white">कम storage</strong>। ये चार ठीक कर दें तो ऐप लगभग हर बार आराम से इंस्टॉल हो जाता है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">अपना error इस table में ढूँढें</h2>
        <p>स्क्रीन पर जो संदेश दिख रहा है उसे यहाँ मिलाएँ, फिर नीचे उसका पूरा हल पढ़ें।</p>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border border-slate-800 rounded-xl overflow-hidden">
            <thead className="bg-slate-900 text-amber-300">
              <tr>
                <th className="p-3">Error संदेश</th>
                <th className="p-3">आम वजह</th>
                <th className="p-3">जल्दी का हल</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {quickTable.map((r) => (
                <tr key={r.error}>
                  <td className="p-3 font-semibold text-white">{r.error}</td>
                  <td className="p-3">{r.cause}</td>
                  <td className="p-3">{r.fix}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">कुछ भी करने से पहले: अपना account सुरक्षित करें</h2>
        <p>
          नीचे के कई हल में ऐप uninstall करना पड़ता है। Guest के तौर पर खेलते हैं तो आपका account सिर्फ़ उसी फ़ोन में रहता है।
          ऐप खोलें, profile में जाएँ, <strong className="text-white">Bind Mobile</strong> चुनें और OTP से नंबर verify करें। अपने
          balance का screenshot भी ले लें। नंबर जुड़ते ही balance server पर सुरक्षित रहता है और दोबारा login करते ही वापस दिख
          जाता है। Login में दिक्कत हो तो{" "}
          <Link href="/blog/teen-patti-master-login-hindi" className="text-amber-400 underline">login हिंदी गाइड</Link> देखें।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">1. Teen Patti Master &quot;App not installed&quot; error</h2>
        <p>
          यही error लोग सबसे ज़्यादा search करते हैं, और इसका संदेश कुछ साफ़ नहीं बताता। असल में इसका मतलब लगभग हमेशा यही होता
          है कि फ़ोन में पुराना Teen Patti Master पहले से है, जो किसी दूसरी फाइल से बना था। Android हर ऐप का digital signature
          जाँचता है; नई फाइल का signature पुराने से मेल नहीं खाता तो वह इंस्टॉल करने से मना कर देता है।
        </p>
        <ol className="space-y-2 list-decimal pl-6">
          <li>पुराने ऐप में अपना मोबाइल नंबर bind करें (ऊपर देखें)।</li>
          <li><strong className="text-white">Settings → Apps → Teen Patti Master → Uninstall</strong> पर जाएँ।</li>
          <li>फ़ोन restart करें, फिर Downloads फ़ोल्डर में नई फाइल पर tap करके इंस्टॉल करें।</li>
        </ol>
        <p>अगर फ़ोन में कोई पुरानी कॉपी नहीं थी, तो वजह आम तौर पर कम storage या टूटा डाउनलोड होती है, जो अगले हिस्सों में है।</p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">2. &quot;Package invalid&quot; या &quot;Parse error&quot;</h2>
        <p>
          दोनों संदेशों का मतलब है कि Android फाइल पढ़ नहीं पा रहा। दस में से नौ बार डाउनलोड बीच में कट गया होता है: mobile data
          चला गया, स्क्रीन lock हो गई या browser background में रुक गया। Downloads फ़ोल्डर में फाइल का साइज़ देखें और download पेज
          पर लिखे साइज़ से मिलाएँ। आपकी फाइल छोटी है तो वह अधूरी है।
        </p>
        <ul className="space-y-2 list-disc pl-6">
          <li>टूटी फाइल delete कर दें, ताकि गलती से उस पर फिर tap न हो।</li>
          <li>Wi-Fi या अच्छे 4G/5G signal पर दोबारा डाउनलोड करें और पूरा होने तक स्क्रीन चालू रखें।</li>
          <li>फिर भी न हो तो <strong className="text-white">Settings → About phone → Android version</strong> देखें। बहुत पुराने फ़ोन पर latest build शायद न चले।</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">3. &quot;Your phone is not allowed to install unknown apps&quot;</h2>
        <p>
          Android 8 से बाहर की ऐप इंस्टॉल करने की अनुमति पूरे फ़ोन के लिए नहीं, हर ऐप के लिए अलग से दी जाती है। जिस browser या
          file manager से आपने डाउनलोड किया, उसी को अनुमति देनी है।
        </p>
        <ol className="space-y-2 list-decimal pl-6">
          <li>Warning पर दिख रहे <strong className="text-white">Settings</strong> पर tap करें, यह आम तौर पर सीधे सही switch पर ले जाता है।</li>
          <li>या <strong className="text-white">Settings → Apps → Special app access → Install unknown apps</strong> में जाएँ, अपना browser (जैसे Chrome) चुनें और <strong className="text-white">Allow from this source</strong> चालू करें।</li>
          <li>वापस जाकर फिर से Install दबाएँ।</li>
          <li>ऐप इंस्टॉल होने के बाद switch फिर से बंद कर दें। यह अच्छी आदत है।</li>
        </ol>
        <p className="text-sm text-slate-400">
          कुछ Samsung फ़ोन में Auto Blocker नाम का feature यह switch चालू होने पर भी बाहर की सभी ऐप रोक देता है। इसे Settings →
          Security and privacy में ढूँढें, और इंस्टॉल के बाद फिर से चालू कर दें।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">4. &quot;Blocked by Play Protect&quot; या &quot;File might be harmful&quot;</h2>
        <p>
          Play Store के बाहर से आई लगभग हर ऐप पर Android यह संदेश दिखाता है, इसलिए सिर्फ़ इस warning का मतलब यह नहीं कि फाइल में
          कोई गड़बड़ है। असली बात यह है कि फाइल कहाँ से आई। भरोसेमंद लिंक से आई फाइल पर यह संदेश बस एक सामान्य जाँच है।
        </p>
        <ul className="space-y-2 list-disc pl-6">
          <li>फाइल किसी अनजान Telegram channel या &quot;mod&quot; साइट से आई है तो यहीं रुकें और उसे delete कर दें।</li>
          <li>फाइल भरोसेमंद लिंक से है तो <strong className="text-white">More details → Install anyway</strong> दबाएँ।</li>
          <li>Play Protect को हमेशा के लिए बंद न करें। कुछ देर के लिए रोका था तो इंस्टॉल के तुरंत बाद फिर चालू कर दें।</li>
        </ul>
        <p>
          फाइल असली है या नहीं, यह जाँचने के आसान 6 स्टेप हमारी{" "}
          <Link href="/blog/teen-patti-master-apk-download-hindi" className="text-amber-400 underline">असली APK पहचानने वाली हिंदी गाइड</Link> में हैं।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">5. Install बटन ग्रे है या दबता नहीं</h2>
        <p>
          जब कोई दूसरा ऐप स्क्रीन के ऊपर कुछ दिखा रहा हो, तो Android Install बटन बंद कर देता है, ताकि कोई आपसे धोखे से उस पर tap न
          करवा सके। Chat bubbles, blue-light filter, screen recorder, floating volume बटन और कुछ battery-saver ऐप इसमें आते हैं।
          इन्हें बंद करें, या इनकी &quot;Display over other apps&quot; अनुमति हटाएँ, बटन वापस काम करने लगेगा।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">6. &quot;Insufficient storage&quot;</h2>
        <p>
          डाउनलोड करीब 45 से 50 MB का हो सकता है, पर उसे खोलकर इंस्टॉल करने के लिए Android को ज़्यादा जगह चाहिए। कम से कम 300 से
          500 MB खाली रखें। पुराने WhatsApp videos या browser का download फ़ोल्डर साफ़ करना आम तौर पर काफ़ी होता है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">7. Xiaomi, Redmi, Vivo, Oppo और Realme फ़ोन</h2>
        <p>
          ये brands Android के ऊपर अपना अलग security scan लगाते हैं। Install दबाने के बाद countdown, एक security warning या फ़ोन
          account में sign in करने को कहा जा सकता है। Countdown पूरा होने दें और हर स्क्रीन ध्यान से पढ़ें। फ़ोन बार-बार install
          रोके तो फ़ोन के Security या Settings ऐप में install scanning का option ढूँढें और सिर्फ़ इंस्टॉल के समय उसे रोकें।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">8. इंस्टॉल हो गया, पर ऐप खुलता नहीं या बार-बार बंद होता है</h2>
        <ul className="space-y-2 list-disc pl-6">
          <li>फ़ोन restart करें। सुनने में बहुत आसान है, पर सबसे ज़्यादा दिक्कतें इसी से ठीक होती हैं।</li>
          <li>Cache clear करें: Settings → Apps → Teen Patti Master → Storage → <strong className="text-white">Clear cache</strong>।</li>
          <li>कम से कम 1 GB जगह खाली रखें और background में चल रहे भारी ऐप बंद करें।</li>
          <li>Wi-Fi और mobile data के बीच बदलकर देखें। कुछ network game server को रोकते हैं।</li>
          <li>फिर भी बंद हो? नंबर bind करें, uninstall करें और latest फाइल की नई कॉपी इंस्टॉल करें।</li>
        </ul>
        <p>
          पुराने वर्ज़न से अपडेट कर रहे थे तो{" "}
          <Link href="/blog/teen-patti-master-update-kaise-kare" className="text-amber-400 underline">Teen Patti Master update kaise kare</Link>{" "}
          गाइड में अपडेट से जुड़ी दिक्कतों का हल है।
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">9. Parental controls या work profile</h2>
        <p>
          अगर फ़ोन Google Family Link या ऑफ़िस के work profile से manage होता है, तो आप कुछ भी बदलें, बाहर की ऐप रुकी रह सकती हैं।
          यह रोक वही हटा सकता है जो फ़ोन manage करता है। याद रखें, real-money गेम सिर्फ़ 18+ के लिए हैं।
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

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">अब भी इंस्टॉल नहीं हो रहा?</h2>
        <p>
          ऊपर की table की एक-एक लाइन बारी-बारी से आज़माएँ; पाँच हल एक साथ न करें, वरना पता नहीं चलेगा कि कौन सा काम आया। फिर भी
          बात न बने तो हमारी{" "}
          <Link href="/blog/teen-patti-master-customer-care-hindi" className="text-amber-400 underline">customer care हिंदी गाइड</Link>{" "}
          से ऐप के support से संपर्क करें और अपना फ़ोन model, Android वर्ज़न और error का screenshot भेजें। ऐप से जुड़ी बाकी सारी
          जानकारी हमारे{" "}
          <Link href="/hi" className="text-amber-400 underline">Teen Patti Master हिंदी गाइड</Link> पेज पर है।
        </p>
      </section>

      <p className="text-xs text-slate-400">
        18+ के लिए। अपना बजट तय करके खेलें। हमारा{" "}
        <Link href="/responsible-gaming" className="text-amber-400 underline">Responsible Gaming</Link> पेज पढ़ें।
      </p>
    </article>
  );
}
