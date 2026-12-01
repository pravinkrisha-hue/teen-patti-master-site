import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { updatedMonth } from "./pageInfo";

// Page title and description come from content/blogs/blogMeta.ts; these are kept in sync for reference.
export const metadata: Metadata = {
  title: "Teen Patti Master Customer Care: How to Contact Support",
  description:
    "How to contact Teen Patti Master customer care inside the app: live chat steps, fixing a deposit that didn't arrive, withdrawal delays, and how to recognise official support.",
  keywords: [
    "teen patti master customer care",
    "teen patti master support",
    "teen patti master live chat",
    "teen patti master deposit problem",
    "teen patti master withdrawal problem",
    "teen patti master contact",
  ],
  alternates: {
    canonical: "/blog/teen-patti-master-customer-care",
  },
};

const faqs = [
  {
    q: "Does Teen Patti Master customer care have a phone or WhatsApp number?",
    a: "Teen Patti Master support works through the in-app chat and ticket system, so every request is linked to your account and order IDs. There is no public phone or WhatsApp helpline, which means any number posted on social media or other websites is not official.",
  },
  {
    q: "How quickly does Teen Patti Master support reply?",
    a: "The chat assistant replies straight away to common questions, and a support agent usually joins within a few minutes when you need more help.",
  },
  {
    q: "Money left my bank but the chips were not added. When will it be fixed?",
    a: "Copy the 12-digit UTR number from your UPI app and send it in the support chat; once it is matched, the chips are added to your wallet. If the payment failed at the bank's end, your bank returns the money to your account, usually within 24 to 48 hours.",
  },
  {
    q: "What details should I share with support?",
    a: "Your user ID, the order ID or UTR number, the amount, the time and a screenshot. Official support never asks for your password, UPI PIN or OTP.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const thClass = "p-4";
const tableClass = "w-full text-left border border-fuchsia-900/60 rounded-2xl overflow-hidden text-xs sm:text-sm";
const headClass = "bg-[#1b0d30] text-fuchsia-300 font-bold uppercase tracking-wider";
const bodyClass = "divide-y divide-fuchsia-950 bg-[#0f071c]";

export default function TeenPattiCustomerCare() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <article className="space-y-10 text-slate-300 leading-relaxed text-sm sm:text-base font-sans">
        {/* 1. Header */}
        <header className="bg-gradient-to-br from-[#1a0f2e] via-[#100820] to-[#080312] border-2 border-fuchsia-500/40 p-6 sm:p-8 rounded-3xl shadow-[0_0_40px_rgba(217,70,239,0.25)] space-y-6">
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
            <div className="w-[300px] h-[300px] relative rounded-3xl overflow-hidden border-2 border-fuchsia-400 shadow-[0_0_30px_rgba(217,70,239,0.4)] bg-black shrink-0">
              <Image
                src="/teen-patti-master-online.webp"
                alt="Teen Patti Master customer care in-app support"
                width={300}
                height={300}
                className="object-cover w-full h-full"
                priority
              />
            </div>

            <div className="space-y-4 text-center md:text-left flex-1">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white leading-tight font-serif tracking-tight">
                Teen Patti Master Customer Care: How to Get Help Inside the App
              </h1>
              <p className="text-fuchsia-200/70 text-xs sm:text-sm">Updated {updatedMonth("teen-patti-master-customer-care")} • 4 min read • Support guide</p>
              <p className="text-sm">Hindi में पढ़ें:{" "}<Link href="/blog/teen-patti-master-customer-care-hindi" hrefLang="hi-IN" className="text-amber-400 underline">Teen Patti Master customer care (हिंदी गाइड)</Link></p>
              <div className="bg-[#0b0517]/90 border border-fuchsia-500/30 p-4 rounded-2xl">
                <p className="text-fuchsia-100 text-xs sm:text-sm">
                  ✨ <strong>Quick answer:</strong> Teen Patti Master customer care is inside the app. Open{" "}
                  <strong>Support</strong> from the lobby, choose your issue, and share your order ID or UTR number. The chat
                  answers common questions instantly and a support agent joins when you need one.
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* 2. Contents */}
        <section className="overflow-x-auto">
          <table className={tableClass}>
            <thead className={headClass}>
              <tr>
                <th className={thClass} colSpan={2}>📑 On this page</th>
              </tr>
            </thead>
            <tbody className={bodyClass}>
              <tr>
                <td className="p-3.5"><a href="#system" className="text-slate-200 hover:text-fuchsia-400">▶ How support works</a></td>
                <td className="p-3.5"><a href="#livechat" className="text-slate-200 hover:text-fuchsia-400">▶ Contact support in 4 steps</a></td>
              </tr>
              <tr>
                <td className="p-3.5"><a href="#deposit" className="text-slate-200 hover:text-fuchsia-400">▶ Deposit not added</a></td>
                <td className="p-3.5"><a href="#withdrawal" className="text-slate-200 hover:text-fuchsia-400">▶ Withdrawal delays</a></td>
              </tr>
              <tr>
                <td className="p-3.5"><a href="#official" className="text-slate-200 hover:text-fuchsia-400">▶ Recognise official support</a></td>
                <td className="p-3.5"><a href="#faqs" className="text-slate-200 hover:text-fuchsia-400">▶ Frequently asked questions</a></td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* 3. How support works */}
        <section id="system" className="overflow-x-auto">
          <table className={tableClass}>
            <thead className={headClass}>
              <tr>
                <th className={thClass} colSpan={2}>🏛️ 1. How Teen Patti Master customer care works</th>
              </tr>
            </thead>
            <tbody className={bodyClass}>
              <tr>
                <td className="p-4 font-bold text-white w-1/4">In-app help desk</td>
                <td className="p-4 text-slate-300">
                  All support runs through the app&apos;s chat and ticket system, so your request is linked to your account,
                  payments and game history from the start.
                </td>
              </tr>
              <tr>
                <td className="p-4 font-bold text-white">Chat assistant + agents</td>
                <td className="p-4 text-slate-300">
                  The chat assistant answers common questions straight away. For payments or account issues, it passes your chat
                  to a support agent.
                </td>
              </tr>
              <tr>
                <td className="p-4 font-bold text-white">Weak network?</td>
                <td className="p-4 text-slate-300">
                  If tables will not load because of your connection, you can keep practising with{" "}
                  <Link href="/blog/teen-patti-master-offline" className="text-fuchsia-400 hover:underline font-semibold">
                    Teen Patti Master offline mode
                  </Link>{" "}
                  until the signal returns.
                </td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* 4. Steps */}
        <section id="livechat" className="overflow-x-auto">
          <table className={tableClass}>
            <thead className={headClass}>
              <tr>
                <th className={thClass} colSpan={2}>📲 2. Contact Teen Patti Master support in 4 steps</th>
              </tr>
            </thead>
            <tbody className={bodyClass}>
              <tr>
                <td className="p-3.5 font-bold text-fuchsia-300 w-1/5">Step 1</td>
                <td className="p-3.5 text-slate-300">Open the app, log in, and go to the main lobby.</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-fuchsia-300">Step 2</td>
                <td className="p-3.5 text-slate-300">
                  Tap the <strong>Customer Service / Support</strong> button, usually at the top right or next to Settings.
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-fuchsia-300">Step 3</td>
                <td className="p-3.5 text-slate-300">
                  Pick the matching category: <em>Deposit issue</em>, <em>Withdrawal pending</em> or <em>Account security</em>.
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-fuchsia-300">Step 4</td>
                <td className="p-3.5 text-slate-300">
                  Describe the problem in one or two lines and attach a screenshot of the payment receipt. Your ticket number
                  appears straight away, so you can follow its progress.
                </td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* 5. Deposit */}
        <section id="deposit" className="overflow-x-auto">
          <table className={tableClass}>
            <thead className={headClass}>
              <tr>
                <th className={thClass} colSpan={2}>💳 3. Deposit made but chips not added</th>
              </tr>
            </thead>
            <tbody className={bodyClass}>
              <tr>
                <td className="p-4 font-bold text-white w-1/4">Find the UTR</td>
                <td className="p-4 text-slate-300">
                  Open the payment in PhonePe, Google Pay or Paytm and copy the <strong>12-digit UTR number</strong>.
                </td>
              </tr>
              <tr>
                <td className="p-4 font-bold text-white">Send it to support</td>
                <td className="p-4 text-slate-300">
                  Paste the UTR in the support chat with a screenshot. Once the payment is matched, the chips are added to your
                  wallet.
                </td>
              </tr>
              <tr>
                <td className="p-4 font-bold text-white">New player?</td>
                <td className="p-4 text-slate-300">
                  Claim your free welcome chips before your first deposit with our{" "}
                  <Link href="/blog/teen-patti-master-welcome-bonus" className="text-fuchsia-400 underline font-semibold">
                    Teen Patti Master ₹51 bonus guide
                  </Link>
                  .
                </td>
              </tr>
              <tr>
                <td className="p-4 font-bold text-white">More help</td>
                <td className="p-4 text-slate-300">
                  Every deposit situation, from failed UPI payments to daily limits, is covered in our{" "}
                  <Link href="/blog/teen-patti-master-add-cash-problem" className="text-fuchsia-400 underline font-semibold">
                    Teen Patti Master add cash problem guide
                  </Link>
                  .
                </td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* 6. Withdrawal */}
        <section id="withdrawal" className="overflow-x-auto">
          <table className={tableClass}>
            <thead className={headClass}>
              <tr>
                <th className={thClass} colSpan={2}>⚡ 4. Withdrawal delays</th>
              </tr>
            </thead>
            <tbody className={bodyClass}>
              <tr>
                <td className="p-4 font-bold text-white w-1/4">Usual timing</td>
                <td className="p-4 text-slate-300">Most UPI and IMPS withdrawals reach your account within minutes.</td>
              </tr>
              <tr>
                <td className="p-4 font-bold text-white">Late-night delays</td>
                <td className="p-4 text-slate-300">
                  Banks run maintenance late at night, so payouts made then can take longer. If the money has not arrived after
                  24 hours, open a ticket with your <strong>withdrawal order ID</strong>.
                </td>
              </tr>
              <tr>
                <td className="p-4 font-bold text-white">More help</td>
                <td className="p-4 text-slate-300">
                  Our{" "}
                  <Link href="/blog/teen-patti-master-withdrawal" className="text-fuchsia-400 font-semibold hover:underline">
                    Teen Patti Master withdrawal guide
                  </Link>{" "}
                  covers KYC, limits and payouts step by step, and{" "}
                  <Link href="/blog/teen-patti-master-withdrawal-pending" className="text-fuchsia-400 font-semibold hover:underline">
                    withdrawal pending or failed
                  </Link>{" "}
                  explains each status.
                </td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* 7. Official support */}
        <section id="official" className="overflow-x-auto">
          <table className={tableClass}>
            <thead className={headClass}>
              <tr>
                <th className={thClass} colSpan={2}>🛡️ 5. How to recognise official support</th>
              </tr>
            </thead>
            <tbody className={bodyClass}>
              <tr>
                <td className="p-4 font-bold text-white w-1/4">Always inside the app</td>
                <td className="p-4 text-slate-300">
                  Official Teen Patti Master support works only through the in-app chat. Helpline numbers posted on social
                  media or other websites are not official.
                </td>
              </tr>
              <tr>
                <td className="p-4 font-bold text-white">Your details stay private</td>
                <td className="p-4 text-slate-300">
                  Support never asks for your password, UPI PIN or OTP, and never asks you to install screen-sharing apps such as
                  AnyDesk or TeamViewer.
                </td>
              </tr>
              <tr>
                <td className="p-4 font-bold text-white">Official app only</td>
                <td className="p-4 text-slate-300">
                  Install the app from the official link, using our{" "}
                  <Link href="/blog/teen-patti-master-apk-download" className="text-fuchsia-400 underline font-semibold">
                    Teen Patti Master APK download guide
                  </Link>
                  , so the support button connects you to the real team.
                </td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* 8. Related guides */}
        <section className="bg-gradient-to-br from-[#1a0f2e] to-[#080312] p-6 sm:p-8 rounded-3xl border border-fuchsia-500/20 shadow-xl space-y-4">
          <h2 className="text-xl sm:text-2xl font-black text-fuchsia-300 border-b border-fuchsia-900/60 pb-3 flex items-center gap-2.5">
            <span>📚</span> Related Teen Patti Master Guides
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <Link href="/blog/teen-patti-master-apk-download" className="p-4 rounded-2xl bg-[#0f071c] border border-fuchsia-900/40 hover:border-fuchsia-500/60 transition group block">
              <h3 className="font-bold text-fuchsia-300 text-sm group-hover:text-fuchsia-200 flex items-center gap-1.5">
                <span>📥</span> Teen Patti Master APK Download &rarr;
              </h3>
              <p className="text-xs text-slate-400 mt-1">Install the official app in a few simple steps.</p>
            </Link>
            <Link href="/blog/teen-patti-master-welcome-bonus" className="p-4 rounded-2xl bg-[#0f071c] border border-fuchsia-900/40 hover:border-fuchsia-500/60 transition group block">
              <h3 className="font-bold text-fuchsia-300 text-sm group-hover:text-fuchsia-200 flex items-center gap-1.5">
                <span>🎁</span> Claim the ₹51 Welcome Bonus &rarr;
              </h3>
              <p className="text-xs text-slate-400 mt-1">Bind your mobile number and get your sign-up chips.</p>
            </Link>
            <Link href="/blog/teen-patti-master-login" className="p-4 rounded-2xl bg-[#0f071c] border border-fuchsia-900/40 hover:border-fuchsia-500/60 transition group block">
              <h3 className="font-bold text-fuchsia-300 text-sm group-hover:text-fuchsia-200 flex items-center gap-1.5">
                <span>🔑</span> Login &amp; OTP Fixes &rarr;
              </h3>
              <p className="text-xs text-slate-400 mt-1">Get back into your account quickly.</p>
            </Link>
            <Link href="/blog/is-teen-patti-master-legal" className="p-4 rounded-2xl bg-[#0f071c] border border-fuchsia-900/40 hover:border-fuchsia-500/60 transition group block">
              <h3 className="font-bold text-fuchsia-300 text-sm group-hover:text-fuchsia-200 flex items-center gap-1.5">
                <span>⚖️</span> Real Cash Rules in India &rarr;
              </h3>
              <p className="text-xs text-slate-400 mt-1">What India&apos;s 2025 Online Gaming Act means for Teen Patti players.</p>
            </Link>
          </div>
        </section>

        {/* 9. FAQs */}
        <section id="faqs" className="overflow-x-auto">
          <table className={tableClass}>
            <thead className={headClass}>
              <tr>
                <th className={thClass}>❓ 6. Frequently asked questions</th>
              </tr>
            </thead>
            <tbody className={bodyClass}>
              {faqs.map((f, i) => (
                <tr key={f.q}>
                  <td className="p-4">
                    <details className="group">
                      <summary className="font-bold text-white flex justify-between items-center cursor-pointer hover:text-fuchsia-400 transition list-none">
                        <span>Q{i + 1}: {f.q}</span>
                        <span className="text-xl text-fuchsia-400 font-mono ml-2 group-open:rotate-45 transition-transform duration-200">+</span>
                      </summary>
                      <p className="pt-2 text-xs sm:text-sm text-slate-300 border-t border-fuchsia-900/40 mt-2">{f.a}</p>
                    </details>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <footer className="pt-6 border-t border-fuchsia-900/60 text-xs text-slate-400">
          <p>
            Need more help? Start from the{" "}
            <Link href="/" className="text-fuchsia-400 font-bold hover:underline">
              Teen Patti Master homepage
            </Link>{" "}
            for all our guides. Play for fun and within your own limits.
          </p>
        </footer>
      </article>
    </>
  );
}
