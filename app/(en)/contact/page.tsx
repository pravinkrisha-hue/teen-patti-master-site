import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/app/components/InfoPage";
import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from "@/app/siteTeam";
import { SHARE_IMAGE } from "@/app/shareImage";

export const metadata: Metadata = {
  title: "Contact Us | Techtonis",
  description:
    "Contact the Techtonis editorial team to report an error in a guide, ask a question or send a business enquiry.",
  alternates: { canonical: "/contact" },
  openGraph: { type: "website", url: "/contact", siteName: "Techtonis", locale: "en_IN", title: "Contact Us | Techtonis", description: "Contact the Techtonis editorial team to report an error in a guide, ask a question or send a business enquiry.", images: [SHARE_IMAGE] },
  twitter: { card: "summary_large_image", title: "Contact Us | Techtonis", description: "Contact the Techtonis editorial team to report an error in a guide, ask a question or send a business enquiry.", images: [SHARE_IMAGE] },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  url: `${SITE_URL}/contact`,
  name: "Contact Techtonis",
  mainEntity: {
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    email: CONTACT_EMAIL,
    contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: CONTACT_EMAIL, availableLanguage: ["English", "Hindi"] },
  },
};

export default function ContactPage() {
  return (
    <InfoPage
      title="Contact Us"
      intro="Found a mistake in a guide, a broken download link, or have a question? Write to us and our team will reply, usually within 2 working days."
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="bg-slate-900 border border-amber-500/40 rounded-2xl p-6 text-center space-y-2">
        <p className="text-sm text-slate-400">Email</p>
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-2xl font-bold">{CONTACT_EMAIL}</a>
        <p className="text-xs text-slate-400">We reply in English or Hindi.</p>
      </section>

      <section>
        <h2>What we can help with</h2>
        <ul>
          <li>Corrections to a guide, wrong information or a broken link</li>
          <li>Questions about the content on this site</li>
          <li>Advertising and business enquiries</li>
          <li>Privacy requests about your data (see our <Link href="/privacy-policy">Privacy Policy</Link>)</li>
        </ul>
      </section>

      <section>
        <h2>Help with your game account</h2>
        <p>
          We are an independent guide, not the app operator. For your game account, wallet, deposits or withdrawals,
          the app&apos;s own in-app support is the fastest way to get help, because only they can see your account. Our{" "}
          <Link href="/blog/teen-patti-master-customer-care">customer care guide</Link> shows exactly where to find it.
        </p>
      </section>

      <section>
        <h2>Quick answers in our guides</h2>
        <p>Most questions we receive are already answered step by step:</p>
        <ul>
          <li><Link href="/blog/teen-patti-master-add-cash-problem">Add cash problem</Link>: payment made but chips not added</li>
          <li><Link href="/blog/teen-patti-master-withdrawal-pending">Withdrawal pending or failed</Link>: what each status means</li>
          <li><Link href="/blog/teen-patti-master-login">Login problem</Link>: OTP not coming, lost guest ID, changed number</li>
          <li><Link href="/blog/teen-patti-master-account-blocked">Account blocked</Link>: how to restore access</li>
          <li><Link href="/blog/teen-patti-master-welcome-bonus">₹51 welcome bonus</Link>: claim steps and wagering</li>
          <li><Link href="/blog/teen-patti-master-download-guide">App not installed</Link>: fixes for every install message</li>
        </ul>
      </section>
    </InfoPage>
  );
}
