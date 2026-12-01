import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/app/components/InfoPage";
import { CONTACT_EMAIL } from "@/app/siteTeam";
import { PAGE_DATES } from "@/content/pageDates";
import { updatedDay } from "@/content/blogs/pageInfo";
import { SHARE_IMAGE } from "@/app/shareImage";

export const metadata: Metadata = {
  title: "Terms of Use | Techtonis",
  description:
    "The rules for using Techtonis (techtonis.com), including age limits, how you may use our content, links to other sites, and how to contact us.",
  alternates: { canonical: "/terms" },
  openGraph: { type: "website", url: "/terms", siteName: "Techtonis", locale: "en_IN", title: "Terms of Use | Techtonis", description: "The rules for using Techtonis (techtonis.com), including age limits, how you may use our content, links to other sites, and how to contact us.", images: [SHARE_IMAGE] },
  twitter: { card: "summary_large_image", title: "Terms of Use | Techtonis", description: "The rules for using Techtonis (techtonis.com), including age limits, how you may use our content, links to other sites, and how to contact us.", images: [SHARE_IMAGE] },
};

export default function TermsPage() {
  return (
    <InfoPage
      title="Terms of Use"
      intro="These Terms of Use apply to your use of Techtonis at www.techtonis.com (the Site). By using the Site, you agree to these Terms. If you do not agree, please do not use the Site."
      updated={updatedDay(PAGE_DATES["/terms"] ?? "2026-11-18")}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"WebPage","name":"Terms of Use | Techtonis","url":"https://www.techtonis.com/terms","description":"The rules for using Techtonis (techtonis.com), including age limits, how you may use our content, links to other sites, and how to contact us.","inLanguage":"en-IN","isPartOf":{"@type":"WebSite","@id":"https://www.techtonis.com/#website","name":"Techtonis","url":"https://www.techtonis.com"}}) }} />
      <section>
        <h2>1. Who can use the Site</h2>
        <p>
          You must be <strong>18 years or older</strong> to use the Site. By using it, you confirm that you are 18 or
          over and that using the Site is allowed where you live.
        </p>
      </section>

      <section>
        <h2>2. What the Site is</h2>
        <p>
          The Site is an independent information guide about Indian card games and gaming apps. We do not run games,
          accept deposits, hold player funds or process payments. We are not connected to the makers of the apps we
          write about, unless we clearly say so.
        </p>
        <p className="mt-3">
          Please also read our <Link href="/disclaimer">Disclaimer</Link>, which forms part of these Terms.
        </p>
      </section>

      <section>
        <h2>3. Information only, not advice</h2>
        <p>
          Everything on the Site is general information. It is not legal, financial, tax or professional advice. Do not
          rely on it as a substitute for advice from a qualified professional.
        </p>
        <p className="mt-3">
          Apps, bonuses, limits and laws change often. Always check the app&apos;s own terms and the law where you live
          before you use any app.
        </p>
      </section>

      <section>
        <h2>4. Your responsibilities</h2>
        <p>When you use the Site, you agree that you will not:</p>
        <ul className="mt-3">
          <li>use the Site for anything illegal, or to help anyone break the law</li>
          <li>try to hack, overload, scrape at scale or disrupt the Site</li>
          <li>copy or republish our content except as allowed in section 5</li>
          <li>send us spam, harmful code or content that is abusive, false or misleading</li>
          <li>pretend to be us or anyone else</li>
        </ul>
        <p className="mt-3">
          The apps you choose to download and play are your own choice, and each app&apos;s own terms apply when you
          use it.
        </p>
      </section>

      <section>
        <h2>5. Our content</h2>
        <p>
          The text, tables, graphics, images and layout of the Site belong to us or are used with permission. They are
          protected by copyright.
        </p>
        <p className="mt-3">
          You may read, print or share links to our pages for your own personal, non-commercial use. You may quote a
          short extract if you clearly credit &quot;Techtonis (techtonis.com)&quot; and link to the original
          page.
        </p>
        <p className="mt-3">
          You may not copy whole articles, republish our content on another website or app, or use it for commercial
          purposes without our written permission.
        </p>
        <p className="mt-3">
          App names, logos and trademarks belong to their owners. Showing them on the Site does not mean we own them or
          that their owners endorse us.
        </p>
      </section>

      <section>
        <h2>6. Affiliate links and other websites</h2>
        <p>
          Some links on the Site are affiliate links, and we may earn a commission if you use them. See our{" "}
          <Link href="/disclaimer">Disclaimer</Link> for details.
        </p>
        <p className="mt-3">
          The Site links to apps and websites that we do not control. When you leave the Site, their own terms and
          privacy policies apply. We are not responsible for their content, services, payments or practices.
        </p>
      </section>

      <section>
        <h2>7. How we provide the Site</h2>
        <p>
          We work to keep the Site accurate, current and available, and we provide it <strong>&quot;as is&quot;</strong>.
          Apps and offers change between our updates, so each guide shows the date it was last updated, and the
          app&apos;s own terms always apply to that app.
        </p>
      </section>

      <section>
        <h2>8. Limit of our liability</h2>
        <p>To the fullest extent allowed by law, we are not liable for any loss or damage that comes from:</p>
        <ul className="mt-3">
          <li>using, or being unable to use, the Site</li>
          <li>relying on any information on the Site</li>
          <li>any app, website or service linked from the Site</li>
        </ul>
        <p className="mt-3">Nothing in these Terms limits any liability that cannot be limited under law.</p>
      </section>

      <section>
        <h2>9. Privacy</h2>
        <p>
          How we collect and use information is explained in our <Link href="/privacy-policy">Privacy Policy</Link>.
        </p>
      </section>

      <section>
        <h2>10. Changes to the Site and these Terms</h2>
        <p>
          We may change, update or remove any part of the Site at any time. We may also update these Terms. When we do,
          we will change the &quot;Last updated&quot; date at the top of this page. If you keep using the Site after a
          change, you accept the updated Terms.
        </p>
      </section>

      <section>
        <h2>11. Governing law</h2>
        <p>
          These Terms are governed by the laws of India. Any dispute about the Site or these Terms will be handled by
          the courts of India.
        </p>
      </section>

      <section>
        <h2>12. Contact us</h2>
        <p>
          Questions about these Terms? Write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or use our{" "}
          <Link href="/contact">Contact page</Link>.
        </p>
        <p className="mt-3">
          See also: <Link href="/disclaimer">Disclaimer</Link> · <Link href="/privacy-policy">Privacy Policy</Link> ·{" "}
          <Link href="/responsible-gaming">Responsible Gaming</Link> · <Link href="/about">About Us</Link>
        </p>
      </section>
    </InfoPage>
  );
}
