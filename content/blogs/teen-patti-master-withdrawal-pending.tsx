import React from "react";
import Link from "next/link";
import { updatedMonth } from "./pageInfo";

const SLUG = "teen-patti-master-withdrawal-pending";

const faqs = [
  {
    q: "Why is my Teen Patti Master withdrawal pending?",
    a: "Most pending withdrawals are simply in the queue. First withdrawals and larger amounts are often reviewed by hand, and weekends, bank holidays or UPI downtime add time. Small UPI withdrawals usually arrive within hours.",
  },
  {
    q: "How long should I wait before contacting support?",
    a: "Give it one full working day. If the status still shows pending after that, raise a ticket in the app with your order ID, amount and time.",
  },
  {
    q: "My withdrawal failed. Where did the money go?",
    a: "When a payout fails, the amount usually returns to your game wallet, not your bank. Check your wallet balance, fix the payout details if needed, and withdraw again.",
  },
  {
    q: "The app shows success but the money is not in my bank. What now?",
    a: "Ask support for the UTR, the bank reference number of the payout. Your bank can trace the transfer with that number.",
  },
  {
    q: "Why was my withdrawal rejected?",
    a: "The usual reason is a name mismatch between your bank account or UPI ID and your KYC details. Use a payout account in your own name, finish KYC, and withdraw only your withdrawable balance.",
  },
];

const statuses = [
  ["Pending", "Your request is in the queue", "Wait; most clear within hours"],
  ["Processing", "The payout has been sent to the payment partner", "Wait; the bank is completing the transfer"],
  ["Success", "The transfer is complete", "Check your bank or UPI app; ask support for the UTR if you can't see it"],
  ["Failed", "The transfer did not go through", "Check your wallet: the amount usually returns there. Fix details and withdraw again"],
];

export default function TeenPattiMasterWithdrawalPending() {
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
          Withdrawal help • Updated {updatedMonth(SLUG)}
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          Teen Patti Master Withdrawal Pending or Failed? How to Fix It
        </h1>
        <p className="text-base sm:text-lg text-slate-400">
          A withdrawal that sits on &quot;Pending&quot; is usually just waiting its turn. Here is what each status means, how
          long to wait, and the quick steps that get a stuck or failed payout moving again.
        </p>
        <p className="text-sm">Hindi में पढ़ें:{" "}<Link href="/blog/teen-patti-master-withdrawal-pending-hindi" hrefLang="hi-IN" className="text-amber-400 underline">Teen Patti Master withdrawal pending (हिंदी गाइड)</Link></p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">What each withdrawal status means</h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-sm min-w-[520px]">
            <thead className="bg-slate-900 text-amber-300">
              <tr><th className="p-3">Status</th><th className="p-3">What it means</th><th className="p-3">What to do</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {statuses.map(([s, m, d]) => (
                <tr key={s}><td className="p-3 font-semibold text-white">{s}</td><td className="p-3">{m}</td><td className="p-3">{d}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Withdrawal pending: 4 quick checks</h2>
        <ol className="space-y-3 list-decimal pl-6">
          <li><strong className="text-white">Give it time.</strong> Small UPI withdrawals usually arrive within hours. First withdrawals and larger amounts are often reviewed by hand, and weekends or bank holidays add a little time.</li>
          <li><strong className="text-white">Check your payout details.</strong> The UPI ID or bank account must be in your own name and match your KYC.</li>
          <li><strong className="text-white">Check your balance type.</strong> Only your withdrawable balance can be cashed out; bonus chips are played through first. Our <Link href="/blog/teen-patti-master-welcome-bonus" className="text-amber-400 underline">welcome bonus guide</Link> explains wagering.</li>
          <li><strong className="text-white">After one working day, raise a ticket.</strong> Open Support in the app and share the order ID, amount, date and a screenshot of the status.</li>
        </ol>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Withdrawal failed: how to get it through</h2>
        <ul className="space-y-2 list-disc pl-6">
          <li><strong className="text-white">Look in your game wallet first.</strong> A failed payout usually returns there.</li>
          <li><strong className="text-white">Fix the reason.</strong> The most common one is a name mismatch between your bank or UPI account and your KYC. Use an account in your own name.</li>
          <li><strong className="text-white">Try a different payout method.</strong> If UPI is busy, an IMPS bank transfer to your own account often goes straight through.</li>
          <li><strong className="text-white">Withdraw again</strong> and save the new order ID.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">&quot;Success&quot; but no money in your bank</h2>
        <p>
          Ask in-app support for the <strong className="text-white">UTR</strong>, the bank reference number of your payout. Share
          it with your bank and they can trace exactly where the transfer is. Most of these resolve the same day once the UTR is
          matched.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Message to send support</h2>
        <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 space-y-2 text-sm">
          <p>&quot;Hi, my withdrawal of ₹[amount] on [date] at [time], order ID [order ID], shows [pending / failed]. My payout account is in my name and KYC is complete. Please share the UTR or update the status. Thank you.&quot;</p>
          <p className="text-slate-400">Official support only needs your user ID and order details; your OTP, UPI PIN and password always stay private.</p>
        </div>
        <p>
          For contact steps, see our <Link href="/blog/teen-patti-master-customer-care" className="text-amber-400 underline">customer care guide</Link>.
          For the full withdrawal walkthrough, read <Link href="/blog/teen-patti-master-withdrawal" className="text-amber-400 underline">how to withdraw from Teen Patti Master</Link>{" "}
          (also in <Link href="/blog/teen-patti-master-withdrawal-hindi" className="text-amber-400 underline">Hindi</Link>).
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
