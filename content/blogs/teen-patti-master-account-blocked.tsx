import React from "react";
import Link from "next/link";
import { updatedMonth } from "./pageInfo";

const SLUG = "teen-patti-master-account-blocked";

const faqs = [
  {
    q: "Why is my Teen Patti Master account blocked?",
    a: "The usual reasons are running more than one account on the same phone, logging in through a VPN or an emulator, or activity the app's system flags for a check. Most blocks are temporary while the account is reviewed.",
  },
  {
    q: "How do I unblock my Teen Patti Master account?",
    a: "Turn off any VPN, log in from your own phone, and contact in-app support with your user ID and bound mobile number. Support reviews the account and restores access once the check is complete.",
  },
  {
    q: "Is my balance safe while the account is blocked?",
    a: "Your balance stays linked to your account and bound mobile number during the review, and it is available again once the account is restored.",
  },
  {
    q: "Can I create a new account instead?",
    a: "It is better not to. A second account on the same device can extend the review. Keep one account and let support restore it.",
  },
  {
    q: "How long does an account review take?",
    a: "Simple cases are often cleared quickly once support has your details. Sharing your user ID, bound number and any deposit receipts in one message helps it go faster.",
  },
];

const reasons = [
  ["More than one account on a phone", "Keep one account per device; avoid app cloners and dual-app modes for the game"],
  ["VPN, proxy or emulator", "Turn the VPN off and play on your own Android phone"],
  ["Login from many devices quickly", "Use one or two of your own devices and log in with your bound number"],
  ["Payout or KYC details in someone else's name", "Use a UPI ID or bank account in your own name that matches your KYC"],
  ["Activity flagged for a routine check", "Contact support; most checks are cleared once your details are confirmed"],
];

export default function TeenPattiMasterAccountBlocked() {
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
          Account help • Updated {updatedMonth(SLUG)}
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          Teen Patti Master Account Blocked? Reasons &amp; How to Restore It
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          Seeing &quot;account blocked&quot; or &quot;account frozen&quot; usually means the app wants to run a quick check.
          Here are the common reasons, how to get your account back, and the simple habits that keep it running smoothly.
        </p>
        <p className="text-sm">Hindi में पढ़ें:{" "}<Link href="/blog/teen-patti-master-account-blocked-hindi" hrefLang="hi-IN" className="text-amber-400 underline">Teen Patti Master account blocked (हिंदी गाइड)</Link></p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Common reasons and the fix for each</h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-sm min-w-[520px]">
            <thead className="bg-slate-900 text-amber-300">
              <tr><th className="p-3">Reason</th><th className="p-3">What to do</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {reasons.map(([r, f]) => (
                <tr key={r}><td className="p-3 font-semibold text-white">{r}</td><td className="p-3">{f}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">How to restore your account, step by step</h2>
        <ol className="space-y-3 list-decimal pl-6">
          <li><strong className="text-white">Turn off any VPN or proxy</strong> and switch to your normal mobile data or home Wi-Fi.</li>
          <li><strong className="text-white">Open the app on your own phone</strong> and note your user ID from the login or profile screen.</li>
          <li><strong className="text-white">Contact in-app support.</strong> Share your user ID, bound mobile number and, if you have them, recent deposit receipts or UTR numbers.</li>
          <li><strong className="text-white">Keep one account.</strong> Avoid opening a new account while the review is running.</li>
          <li><strong className="text-white">Log in again once support confirms.</strong> Your balance and history are linked to your bound number.</li>
        </ol>
        <p>
          Our <Link href="/blog/teen-patti-master-customer-care" className="text-amber-400 underline">customer care guide</Link> shows
          exactly where Support is in the app.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Habits that keep your account running smoothly</h2>
        <ul className="space-y-2 list-disc pl-6">
          <li><strong className="text-white">Bind your mobile number</strong> so your account moves with you to any Android phone.</li>
          <li><strong className="text-white">One account per phone,</strong> installed from the official link. See the 6 checks in our <Link href="/blog/teen-patti-master-apk-download" className="text-amber-400 underline">APK download guide</Link>.</li>
          <li><strong className="text-white">Payout accounts in your own name,</strong> matching your KYC.</li>
          <li><strong className="text-white">Keep your OTP, UPI PIN and password private.</strong> Official support never needs them.</li>
        </ul>
        <p>
          Having trouble logging in rather than a block? Our{" "}
          <Link href="/blog/teen-patti-master-login" className="text-amber-400 underline">login problem guide</Link> covers OTP
          issues, lost guest IDs and changed numbers.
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
