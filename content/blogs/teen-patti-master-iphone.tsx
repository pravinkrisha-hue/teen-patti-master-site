import React from "react";
import Link from "next/link";

const faqs = [
  {
    q: "Is Teen Patti Master available for iPhone?",
    a: "Teen Patti Master is made for Android and installs from an APK file. iPhones install apps only from the App Store, so the Teen Patti Master APK does not run on iOS.",
  },
  {
    q: "Can I install the Teen Patti Master APK on an iPhone or iPad?",
    a: "No. APK files are Android packages, and iOS cannot open them. To play Teen Patti Master, use an Android phone or tablet running Android 5.0 or newer.",
  },
  {
    q: "Can I use my Teen Patti Master account on more than one phone?",
    a: "Yes. Your account is linked to your bound mobile number, so you can log in on another Android phone with the same number and an OTP.",
  },
  {
    q: "What is the easiest way for an iPhone user to play?",
    a: "Use any Android phone or tablet in your home, such as a family member's phone or a spare device. Install the APK there, bind your own mobile number, and your account is ready whenever you pick up that device.",
  },
  {
    q: "Is there a Teen Patti Master app on the App Store?",
    a: "Teen Patti Master is distributed as an Android APK. If you search the App Store you will find other Teen Patti games, which are separate apps with their own accounts.",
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
          Teen Patti Master on iPhone (iOS): How to Play
        </h1>
        <p className="text-sm mt-2">Hindi में पढ़ें:{" "}<Link href="/blog/teen-patti-master-iphone-hindi" hrefLang="hi-IN" className="text-amber-400 underline">iPhone पर कैसे खेलें, हिंदी में पढ़ें</Link></p>
        <p className="text-base sm:text-lg text-slate-400">
          Lots of iPhone users want to join the Teen Patti Master tables their friends are playing. Here is how the app works,
          why the APK is an Android file, and the simplest ways to get playing.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Why the APK is for Android</h2>
        <p>
          Teen Patti Master comes as an <strong className="text-white">APK file</strong>, the standard install package for
          Android. Android lets you install an APK straight from your browser after you allow it once, which is how most players
          get the app. iPhones and iPads work differently: every iOS app is installed from the App Store, and iOS cannot open APK
          files. That is why the Teen Patti Master APK installs on Android phones and tablets only.
        </p>
        <p>
          The good news is that the app is light and runs on almost any Android device with Android 5.0 or newer, including
          older and budget phones.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Easy ways for iPhone users to play</h2>
        <ol className="space-y-3 list-decimal pl-6">
          <li>
            <strong className="text-white">Use an Android phone or tablet at home.</strong> A family member&apos;s phone, a
            spare handset or a tablet all work. Install the app there and log in with your own number.
          </li>
          <li>
            <strong className="text-white">Bind your own mobile number.</strong> Your account and balance are linked to your
            number, not to the device, so you can log in on any Android phone with an OTP.
          </li>
          <li>
            <strong className="text-white">Keep the iPhone for everything else.</strong> Your iPhone still receives the OTP
            SMS, so you can verify your login on the Android device in seconds.
          </li>
        </ol>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Install Teen Patti Master on an Android device</h2>
        <ol className="space-y-2 list-decimal pl-6">
          <li>Open this page on the Android phone and tap the download button.</li>
          <li>When the APK finishes downloading, tap it to open.</li>
          <li>Allow installs from your browser when Android asks, then tap Install.</li>
          <li>Open the app, tap your profile and choose Bind Mobile to link your number and claim the ₹51 welcome bonus.</li>
        </ol>
        <p>
          If Android shows an install message, our{" "}
          <Link href="/blog/teen-patti-master-download-guide" className="text-amber-400 underline">install fixes guide</Link>{" "}
          walks through each one, and the{" "}
          <Link href="/blog/teen-patti-master-apk-download" className="text-amber-400 underline">APK download guide</Link>{" "}
          covers system requirements and permissions.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">iPhone vs Android at a glance</h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900 text-amber-300">
              <tr>
                <th className="p-3">Question</th>
                <th className="p-3">Android</th>
                <th className="p-3">iPhone / iPad</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              <tr>
                <td className="p-3 text-white">How apps install</td>
                <td className="p-3">App stores or APK files</td>
                <td className="p-3">App Store only</td>
              </tr>
              <tr>
                <td className="p-3 text-white">Teen Patti Master APK</td>
                <td className="p-3">Installs and runs</td>
                <td className="p-3">Not supported by iOS</td>
              </tr>
              <tr>
                <td className="p-3 text-white">Your account</td>
                <td className="p-3" colSpan={2}>Linked to your mobile number, so it works on any Android device you log in to</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Learn the game before your first table</h2>
        <p>
          While you set up an Android device, get to know the rules: start with{" "}
          <Link href="/blog/teen-patti-master-game" className="text-amber-400 underline">how to play Teen Patti Master</Link>,
          then learn the{" "}
          <Link href="/blog/teen-patti-sequence-list-english" className="text-amber-400 underline">hand rankings</Link>. If you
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
