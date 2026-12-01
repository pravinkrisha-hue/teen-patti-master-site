import React from "react";
import Link from "next/link";
import { updatedMonth } from "./pageInfo";

const SLUG = "teen-patti-master-add-cash-problem";

const faqs = [
  {
    q: "Money was deducted but chips were not added. What should I do?",
    a: "Wait 10 to 15 minutes, as banks can be slow at busy times. If the chips still haven't arrived, copy the 12-digit UTR number from your UPI receipt and send it to in-app support; once it is matched, the chips are added to your wallet.",
  },
  {
    q: "Where do I find the UTR number?",
    a: "Open the payment in your UPI app (Google Pay, PhonePe, Paytm or BHIM) and look for UTR, UPI Ref No. or Transaction ID. It is usually a 12-digit number.",
  },
  {
    q: "Why does my Add Cash payment keep failing?",
    a: "Common reasons are a busy bank server, reaching your daily UPI limit, a weak network, or the payment page timing out. Wait a few minutes, check your network, or try a different UPI app or bank account.",
  },
  {
    q: "My payment failed but money left my bank. Will I get it back?",
    a: "If the payment failed at the bank's end, your bank reverses it to your account automatically, usually within a few working days. Keep the UTR in case you need to ask your bank.",
  },
  {
    q: "Can I use someone else's UPI to add cash?",
    a: "Use a UPI ID or bank account in your own name. It keeps deposits easy to match and your later withdrawals smooth.",
  },
];

const cases = [
  ["Money deducted, chips not added", "Bank confirmation is delayed", "Wait 10–15 minutes, then send the UTR to support"],
  ["Payment failed, money not deducted", "Bank server busy or page timed out", "Try again in a few minutes or use another UPI app"],
  ["Payment failed, money deducted", "Bank couldn't complete the payment", "Your bank reverses it automatically; keep the UTR"],
  ["Payment page won't open", "Network or browser issue", "Switch between Wi-Fi and mobile data, update the app"],
  ["UPI limit reached", "Daily bank or UPI app limit", "Try tomorrow or use a different bank account"],
];

export default function TeenPattiMasterAddCashProblem() {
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
          Payments help • Updated {updatedMonth(SLUG)}
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          Teen Patti Master Add Cash Problem: Payment Not Added? Fix It Fast
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          Paid through UPI but the chips haven&apos;t shown up, or the Add Cash page keeps failing? Almost every case is fixed in
          minutes with the UTR number from your payment. Here is what to do for each situation.
        </p>
        <p className="text-sm">Hindi में पढ़ें:{" "}<Link href="/blog/teen-patti-master-add-cash-problem-hindi" hrefLang="hi-IN" className="text-amber-400 underline">Teen Patti Master add cash problem (हिंदी गाइड)</Link></p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Find your situation</h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-sm min-w-[560px]">
            <thead className="bg-slate-900 text-amber-300">
              <tr><th className="p-3">What happened</th><th className="p-3">Usual reason</th><th className="p-3">Fix</th></tr>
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
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Money deducted but chips not added: 4 steps</h2>
        <ol className="space-y-3 list-decimal pl-6">
          <li><strong className="text-white">Wait 10–15 minutes.</strong> At busy times the bank confirmation reaches the app a little late, and the chips appear on their own.</li>
          <li><strong className="text-white">Copy the UTR.</strong> In your UPI app, open the payment and copy the 12-digit UTR (also called UPI Ref No.).</li>
          <li><strong className="text-white">Open Support in the app</strong> and choose the recharge or deposit option.</li>
          <li><strong className="text-white">Send the UTR, amount, time and a screenshot.</strong> Once matched, the chips are added to your wallet.</li>
        </ol>
        <p>
          Step-by-step help with the support chat is in our{" "}
          <Link href="/blog/teen-patti-master-customer-care" className="text-amber-400 underline">customer care guide</Link>.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Tips for a smooth Add Cash every time</h2>
        <ul className="space-y-2 list-disc pl-6">
          <li><strong className="text-white">Use your own UPI ID or bank account,</strong> so deposits and withdrawals match your KYC.</li>
          <li><strong className="text-white">Stay on the payment screen</strong> until you see the success message, then return to the app.</li>
          <li><strong className="text-white">Pay once.</strong> If a payment looks stuck, check your UPI app before paying again.</li>
          <li><strong className="text-white">Keep your OTP and UPI PIN private.</strong> You only ever enter your UPI PIN inside your own UPI app.</li>
          <li><strong className="text-white">Check the current offer</strong> on the Add Cash screen; first-recharge offers are shown there. Our <Link href="/blog/teen-patti-master-welcome-bonus" className="text-amber-400 underline">bonus guide</Link> explains how they work.</li>
        </ul>
        <p>
          Ready to cash out later? Our <Link href="/blog/teen-patti-master-withdrawal" className="text-amber-400 underline">withdrawal guide</Link>{" "}
          covers every step, and <Link href="/blog/teen-patti-master-withdrawal-pending" className="text-amber-400 underline">withdrawal pending or failed</Link>{" "}
          helps if a payout is slow.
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
