import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/app/components/InfoPage";
import { CONTACT_EMAIL } from "@/app/siteTeam";
import { PAGE_DATES } from "@/content/pageDates";
import { updatedDay } from "@/content/blogs/pageInfo";
import { SHARE_IMAGE } from "@/app/shareImage";

export const metadata: Metadata = {
  title: "Disclaimer | Techtonis",
  description:
    "Techtonis (techtonis.com) is an independent guide. How we earn through affiliate links, how to play smart, and how we keep our guides current.",
  alternates: { canonical: "/disclaimer" },
  openGraph: { type: "website", url: "/disclaimer", siteName: "Techtonis", locale: "en_IN", title: "Disclaimer | Techtonis", description: "Techtonis (techtonis.com) is an independent guide. How we earn through affiliate links, how to play smart, and how we keep our guides current.", images: [SHARE_IMAGE] },
  twitter: { card: "summary_large_image", title: "Disclaimer | Techtonis", description: "Techtonis (techtonis.com) is an independent guide. How we earn through affiliate links, how to play smart, and how we keep our guides current.", images: [SHARE_IMAGE] },
};

export default function DisclaimerPage() {
  return (
    <InfoPage
      title="Disclaimer"
      intro="This page explains what Techtonis (techtonis.com) is, what it is not, and what you should know before using the information on this site."
      updated={updatedDay(PAGE_DATES["/disclaimer"] ?? "2026-11-18")}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"WebPage","name":"Disclaimer | Techtonis","url":"https://www.techtonis.com/disclaimer","description":"Techtonis (techtonis.com) is an independent guide. How we earn through affiliate links, how to play smart, and how we keep our guides current.","inLanguage":"en-IN","isPartOf":{"@type":"WebSite","@id":"https://www.techtonis.com/#website","name":"Techtonis","url":"https://www.techtonis.com"}}) }} />
      <section>
        <h2>We are an independent guide</h2>
        <p>
          Techtonis is an independent information website about Indian card games and gaming apps. We
          write about rules, hand rankings, app installation, bonuses and safe-play habits.
        </p>
        <p className="mt-3">
          We are <strong>not</strong> the developer, publisher, owner or operator of Teen Patti Master or any other app
          mentioned on this site. We do not run any games, hold any player money or process any payments. App names,
          logos and trademarks belong to their owners and are used only to identify the apps we write about.
        </p>
        <p className="mt-3">
          For anything about your account, a deposit or a withdrawal, the app&apos;s own support team is the fastest
          way to get help, because only they can see and update your account.
        </p>
      </section>

      <section>
        <h2>Affiliate links</h2>
        <p>
          Some download buttons and links on this site are affiliate links. If you install or sign up for an app
          through one of them, we may earn a commission. This costs you nothing extra.
        </p>
        <p className="mt-3">
          Affiliate links are marked as sponsored. Earning a commission does not change what we write about an app.
          We always recommend reading each app&apos;s own terms before you sign up.
        </p>
      </section>

      <section>
        <h2>Play smart and stay in control</h2>
        <p>Some apps we write about include real-money tables. A few simple habits keep every session fun:</p>
        <ul className="mt-3">
          <li><strong>Set a budget first.</strong> Decide your amount before you start and play only with spare money.</li>
          <li><strong>Use the official app.</strong> Download from the official link and keep your OTP, UPI PIN and passwords private.</li>
          <li><strong>Take regular breaks.</strong> Card games are best enjoyed as entertainment, a few rounds at a time.</li>
        </ul>
      </section>

      <section>
        <h2>The law in India</h2>
        <p>
          India&apos;s <strong>Promotion and Regulation of Online Gaming Act, 2025</strong> restricts online money
          games, including advertising them and processing payments for them. Some states had their own restrictions
          before this law. Laws, rules and court decisions can change.
        </p>
        <p className="mt-3">
          Please check the rules where you live before playing for money. Nothing on this site is legal advice; for a
          specific question, a qualified lawyer can help. Our guide{" "}
          <Link href="/blog/is-teen-patti-master-legal">Is Teen Patti Master legal in India?</Link> explains the
          2025 Act in plain language.
        </p>
      </section>

      <section>
        <h2>18+ only</h2>
        <p>
          This site is for adults aged 18 and over. We do not knowingly provide content to anyone under 18.
        </p>
      </section>

      <section>
        <h2>Keeping information current</h2>
        <p>
          We test apps and update our guides regularly. Apps update often too, so bonus amounts, limits, features and
          rules can change between our reviews. Each guide shows the date it was last updated, and the app&apos;s own
          terms always apply.
        </p>
        <p className="mt-3">
          All content on this site is for general information only. It is not financial, legal or professional advice.
        </p>
      </section>

      <section>
        <h2>Our liability</h2>
        <p>
          We work hard to keep every guide accurate and up to date. To the extent allowed by law, we are not
          responsible for outcomes that come from using this site, any linked app or any third-party website.
        </p>
        <p className="mt-3">
          Links to other websites are provided for convenience. We do not control those websites and are not
          responsible for their content, products or practices.
        </p>
      </section>

      <section>
        <h2>Responsible play</h2>
        <p>
          Gaming is best enjoyed as entertainment. If you ever want to set limits or take a break, our{" "}
          <Link href="/responsible-gaming">Responsible Gaming</Link> page has simple, practical steps.
        </p>
      </section>

      <section>
        <h2>Contact us</h2>
        <p>
          If you find an error or have a question about this disclaimer, write to{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or use our <Link href="/contact">Contact page</Link>.
        </p>
        <p className="mt-3">
          See also: <Link href="/terms">Terms of Use</Link> · <Link href="/privacy-policy">Privacy Policy</Link> ·{" "}
          <Link href="/about">About Us</Link>
        </p>
      </section>
    </InfoPage>
  );
}
