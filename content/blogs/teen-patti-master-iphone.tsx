import React from "react";
import Link from "next/link";

const faqs = [
  {
    q: "Is Teen Patti Master available for iPhone?",
    a: "Yes. Teen Patti Master works on iPhone as well as Android. On an iPhone, tap the download button on this page and it opens the app's App Store page, where you install it like any other iPhone app.",
  },
  {
    q: "Do I need an APK file on iPhone?",
    a: "No. The APK file is only for Android. iPhones install apps from the App Store, so on an iPhone the download button takes you to the App Store instead of downloading an APK.",
  },
  {
    q: "Can I use the same Teen Patti Master account on iPhone and Android?",
    a: "Yes. Your account is linked to your bound mobile number, so you can log in on your iPhone or an Android phone with the same number and an OTP.",
  },
  {
    q: "Does Teen Patti Master work on iPad?",
    a: "Open the download button on your iPad. If the App Store page offers the app for your device, tap Get to install it.",
  },
  {
    q: "How do I get the ₹51 welcome bonus on iPhone?",
    a: "Open the app, tap your profile and choose Bind Mobile. Enter your number and the OTP, and the welcome bonus is added the same way as on Android.",
  },
];

export default function TeenPattiMasterIphone() {
  return (
    <article className="max-w-4xl mx-auto py-6 text-slate-300 font-sans leading-relaxed space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }),
        }}
      />

      <header className="space-y-5 border-b border-slate-800 pb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
          Install guide • iPhone &amp; iOS
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          Teen Patti Master on iPhone (iOS): How to Install and Play
        </h1>
        <p className="text-sm mt-2">Hindi में पढ़ें:{" "}<Link href="/blog/teen-patti-master-iphone-hindi" hrefLang="hi-IN" className="text-amber-400 underline">iPhone पर कैसे खेलें, हिंदी में पढ़ें</Link></p>
        <p className="text-base sm:text-lg text-slate-400">
          Teen Patti Master works on iPhone as well as Android, so you can join the same tables as your friends. Here is how to
          install it on an iPhone, how it differs from the Android APK, and how to keep one account on both.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">How to install Teen Patti Master on iPhone</h2>
        <ol className="space-y-3 list-decimal pl-6">
          <li>
            <strong className="text-white">Open this page on your iPhone</strong> and tap the download button. On an iPhone
            it opens the app&apos;s App Store page.
          </li>
          <li>
            <strong className="text-white">Tap Get</strong>, then confirm with Face ID, Touch ID or your Apple ID password,
            just as you would for any app.
          </li>
          <li>
            <strong className="text-white">Open Teen Patti Master</strong> from your home screen once it has installed.
          </li>
          <li>
            <strong className="text-white">Bind your mobile number:</strong> tap your profile, choose Bind Mobile and enter
            the OTP. This saves your account and adds the ₹51 welcome bonus.
          </li>
        </ol>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">iPhone and Android: what is different</h2>
        <p>
          On Android, Teen Patti Master installs from an <strong className="text-white">APK file</strong> that you download
          from your browser. iPhones install every app from the App Store, so on an iPhone the same download button takes you
          to the App Store instead. The tables, game modes and rules are the same on both.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900 text-amber-300">
              <tr>
                <th className="p-3">Question</th>
                <th className="p-3">Android</th>
                <th className="p-3">iPhone</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              <tr>
                <td className="p-3 text-white">How it installs</td>
                <td className="p-3">APK file from the download button</td>
                <td className="p-3">App Store, opened by the download button</td>
              </tr>
              <tr>
                <td className="p-3 text-white">Games and tables</td>
                <td className="p-3" colSpan={2}>The same Teen Patti tables, variations and Rummy on both</td>
              </tr>
              <tr>
                <td className="p-3 text-white">Your account</td>
                <td className="p-3" colSpan={2}>Linked to your mobile number, so you can log in on either with an OTP</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Installing on an Android phone instead</h2>
        <p>
          On Android, the download button saves the APK file. Allow installs from your browser when Android asks, then tap
          Install. Our{" "}
          <Link href="/blog/teen-patti-master-download-guide" className="text-amber-400 underline">install fixes guide</Link>{" "}
          walks through any install message, and the{" "}
          <Link href="/blog/teen-patti-master-apk-download" className="text-amber-400 underline">APK download guide</Link>{" "}
          covers system requirements and permissions.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Learn the game before your first table</h2>
        <p>
          Start with{" "}
          <Link href="/blog/teen-patti-master-game" className="text-amber-400 underline">how to play Teen Patti Master</Link>,
          then learn the{" "}
          <Link href="/blog/teen-patti-sequence-list-english" className="text-amber-400 underline">Teen Patti sequence</Link>. If you
          want to know what the latest build adds, read{" "}
          <Link href="/blog/teen-patti-master-old-vs-new" className="text-amber-400 underline">Teen Patti Master new version vs old version</Link>.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Frequently asked questions</h2>
        <div className="space-y-3">
          {faqs.map((f) => (
            <div key={f.q} className="bg-slate-900/60 p-5 rounded-xl border border-slate-800">
              <h3 className="font-semibold text-white mb-1">{f.q}</h3>
              <p className="text-sm text-slate-400">{f.a}</p>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
