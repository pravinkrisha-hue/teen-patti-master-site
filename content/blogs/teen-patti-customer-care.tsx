import React from "react";
import Image from "next/image";
import Link from "next/link";
import { AUTHOR, personSchema, publisherRef } from "@/app/siteTeam";

const PAGE_URL = "https://www.techtonis.com/blog/teen-patti-master-customer-care";
const TITLE = "Teen Patti Master Customer Care: How to Get Help";

const channels = [
  {
    name: "In-app support or ticket section",
    detail:
      "The only channel we would trust with account or payment problems. Look for Help, Support, Customer Service or a headset icon in the lobby or profile screen. Tickets raised here are tied to your user ID.",
  },
  {
    name: "Email listed inside the app",
    detail:
      "Some versions show a support email in the Help or About screen. Use only an address shown inside the app itself, never one from a search result, YouTube comment or Telegram group.",
  },
  {
    name: "Phone numbers and WhatsApp \"helplines\"",
    detail:
      "We have not found an official public phone number for Teen Patti Master. Numbers posted on websites and social media claiming to be customer care are the most common route for refund scams.",
  },
];

const issues = [
  {
    issue: "Deposit taken from bank but not added to wallet",
    fix: "Find the UTR (12-digit reference) in your UPI app's transaction history and send it in a ticket with the amount and time. Failed UPI payments are usually reversed to your bank by the bank itself, often within a few working days.",
  },
  {
    issue: "Withdrawal pending or failed",
    fix: "Send the withdrawal order ID, amount and date, and ask for the UTR. See our withdrawal guide for the reasons payouts get rejected. Since India's 2025 Online Gaming Act, payment providers may block money-game payments, so some failures can't be fixed by the app.",
  },
  {
    issue: "OTP not arriving or account locked",
    fix: "Check the number, wait two minutes, restart the phone and try once more. If the account is locked, raise a ticket with your user ID from the profile screen. Our login guide covers each case.",
  },
  {
    issue: "Bonus not credited",
    fix: "Read the bonus terms first: many bonuses need a completed mobile binding or a qualifying deposit, and expire. If you met the terms, send a screenshot of the offer and your user ID.",
  },
];

const faqs = [
  {
    q: "Does Teen Patti Master have a customer care phone number?",
    a: "We have not found an official public phone number. Support is handled inside the app. Treat any phone or WhatsApp number posted online as unofficial.",
  },
  {
    q: "How long does Teen Patti Master support take to reply?",
    a: "It varies from minutes to a few days, depending on the issue and how busy support is. Payment cases that need a bank check take longest. Including your user ID, order ID and screenshots in the first message speeds things up.",
  },
  {
    q: "Someone from 'customer care' asked for my UPI PIN or to install AnyDesk. Is that real?",
    a: "No. Genuine support never asks for your UPI PIN, OTP, password or for remote-access apps like AnyDesk or TeamViewer. Stop the conversation and, if you lost money, report it on 1930 or cybercrime.gov.in and tell your bank.",
  },
  {
    q: "Where do I complain if the app doesn't respond?",
    a: "Keep every ticket and screenshot. If money was taken by fraud, report it on the national cyber crime helpline 1930 or cybercrime.gov.in and raise a dispute with your bank. Note that online money games are banned in India under the 2025 Act, so there may be no regulator for the app itself.",
  },
];

export default function TeenPattiCustomerCare() {
  return (
    <article className="max-w-4xl mx-auto py-6 text-slate-300 font-sans leading-relaxed space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Article",
              headline: TITLE,
              url: PAGE_URL,
              image: "https://www.techtonis.com/teen-patti-master-customer.webp",
              datePublished: "2026-10-05",
              dateModified: "2026-11-28",
              inLanguage: "en-IN",
              author: personSchema(AUTHOR),
              publisher: publisherRef,
            },
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            },
          ]),
        }}
      />

      <header className="space-y-5 border-b border-slate-800 pb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
          Help guide • Support &amp; scams
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">{TITLE}</h1>
        <div className="flex justify-center">
          <Image
            src="/teen-patti-master-customer.webp"
            alt="How to contact Teen Patti Master customer support safely"
            width={512}
            height={512}
            sizes="(max-width: 560px) 100vw, 512px"
            className="w-full max-w-[512px] h-auto rounded-2xl border border-slate-800 shadow-xl"
            priority
          />
        </div>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-300">The short answer</h2>
        <p>
          Contact Teen Patti Master through the <strong>support or ticket section inside the app</strong>, and include your user
          ID, the order ID and screenshots. We have not found an official public phone number, so any &quot;helpline&quot; number
          posted online should be treated as unofficial. Real support never asks for your UPI PIN, OTP or a remote-access app.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Where to contact support</h2>
        <div className="space-y-3">
          {channels.map((c) => (
            <div key={c.name} className="bg-slate-900/70 border border-slate-800 rounded-xl p-4">
              <p className="font-semibold text-white">{c.name}</p>
              <p className="mt-1 text-sm sm:text-base">{c.detail}</p>
            </div>
          ))}
        </div>
        <p className="text-sm text-slate-400">
          Techtonis is an independent guide. We are not Teen Patti Master and can&apos;t access accounts or payments.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">How to raise a ticket, step by step</h2>
        <ol className="space-y-3 list-decimal pl-6">
          <li>Open the app and go to the lobby or your profile.</li>
          <li>Tap <strong className="text-white">Help</strong>, <strong className="text-white">Support</strong> or <strong className="text-white">Customer Service</strong>.</li>
          <li>Pick the closest category: deposit, withdrawal, account or bonus.</li>
          <li>Write one clear sentence: what happened, the amount, and the date and time.</li>
          <li>Attach screenshots: the order status, and your bank or UPI history if money moved.</li>
          <li>Save the ticket number and reply in the same ticket rather than opening new ones.</li>
        </ol>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Common problems and what to send</h2>
        <div className="space-y-3">
          {issues.map((p) => (
            <div key={p.issue} className="bg-slate-900/70 border border-slate-800 rounded-xl p-4">
              <p className="font-semibold text-white">❗ {p.issue}</p>
              <p className="mt-1 text-sm sm:text-base">✅ {p.fix}</p>
            </div>
          ))}
        </div>
        <p>
          Detailed fixes: <Link href="/blog/teen-patti-master-withdrawal" className="text-amber-400 underline">withdrawal problems</Link>,{" "}
          <Link href="/blog/teen-patti-master-login" className="text-amber-400 underline">login and OTP problems</Link> and{" "}
          <Link href="/blog/teen-patti-master-welcome-bonus" className="text-amber-400 underline">bonus terms</Link>.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Fake customer care: the warning signs</h2>
        <ul className="space-y-2 list-disc pl-6">
          <li>They contact you first, on WhatsApp, Telegram or a phone call.</li>
          <li>They ask for your UPI PIN, an OTP, your password or card details.</li>
          <li>They ask you to install AnyDesk, TeamViewer or a &quot;support&quot; app.</li>
          <li>They ask you to pay a fee, tax or &quot;unlock charge&quot; to release a withdrawal.</li>
          <li>They send a payment request and say it is a refund. Accepting a request takes money out; it never puts money in.</li>
        </ul>
        <p>
          If you lost money this way, call the national cyber crime helpline <strong className="text-white">1930</strong> or report
          it at <strong className="text-white">cybercrime.gov.in</strong> as soon as possible, and tell your bank.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Frequently asked questions</h2>
        <div className="space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="bg-slate-900/70 border border-slate-800 rounded-xl p-4">
              <summary className="font-semibold text-white cursor-pointer">{f.q}</summary>
              <p className="mt-2">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <div className="bg-red-950/40 border border-red-500/40 rounded-2xl p-5 text-sm">
        <p>
          <strong className="text-white">18+ only.</strong> Online money games, their advertising and payments for them are banned
          in India under the 2025 Online Gaming Act, and playing for money carries a real risk of losing it. Read our{" "}
          <Link href="/blog/is-teen-patti-master-legal" className="text-amber-400 underline">legal explainer</Link> and{" "}
          <Link href="/responsible-gaming" className="text-amber-400 underline">Responsible Gaming</Link> page.
        </p>
      </div>
    </article>
  );
}
