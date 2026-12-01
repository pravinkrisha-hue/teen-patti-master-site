import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import InfoPage from "@/app/components/InfoPage";
import { AUTHOR, REVIEWER, SITE_URL, TEAM, organizationSchema, personSchema } from "@/app/siteTeam";
import { SHARE_IMAGE } from "@/app/shareImage";

export const metadata: Metadata = {
  title: "About Us | Techtonis",
  description:
    "Who runs Techtonis, how our guides are written and tested, and how we earn money. Meet our editor Rohan Mehta and tester Sunil Sharma.",
  alternates: { canonical: "/about" },
  openGraph: { type: "website", url: "/about", siteName: "Techtonis", locale: "en_IN", title: "About Us | Techtonis", description: "Who runs Techtonis, how our guides are written and tested, and how we earn money. Meet our editor Rohan Mehta and tester Sunil Sharma.", images: [SHARE_IMAGE] },
  twitter: { card: "summary_large_image", title: "About Us | Techtonis", description: "Who runs Techtonis, how our guides are written and tested, and how we earn money. Meet our editor Rohan Mehta and tester Sunil Sharma.", images: [SHARE_IMAGE] },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  url: `${SITE_URL}/about`,
  name: "About Techtonis",
  mainEntity: {
    ...organizationSchema,
    "@context": undefined,
    employee: TEAM.map(personSchema),
  },
};

export default function AboutPage() {
  return (
    <InfoPage
      title="About Techtonis"
      intro="Techtonis (techtonis.com) is an independent guide to Indian card games and gaming apps. We explain rules, hand rankings, app installation, bonuses and safe-play habits in plain language."
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section>
        <h2>We are independent</h2>
        <p>
          We are <strong>not</strong> the developer, publisher or operator of Teen Patti Master or any other app
          covered on this site. App names and logos belong to their respective owners and are used only to identify
          the apps we write about.
        </p>
      </section>

      <section>
        <h2>What we cover</h2>
        <p>Every guide answers one question clearly, in English and in Hindi where players ask in Hindi:</p>
        <ul>
          <li><strong>Rules and hand rankings:</strong> <Link href="/blog/teen-patti-master-game">how to play</Link>, the <Link href="/blog/teen-patti-sequence-list-english">sequence list</Link>, <Link href="/blog/teen-patti-variations">variations</Link> and <Link href="/blog/teen-patti-probability">odds</Link></li>
          <li><strong>Install and updates:</strong> the <Link href="/blog/teen-patti-master-apk-download">APK download guide</Link>, <Link href="/blog/teen-patti-master-download-guide">install fixes</Link> and the <Link href="/blog/teen-patti-master-old-vs-new">new version</Link></li>
          <li><strong>Bonus and payments:</strong> the <Link href="/blog/teen-patti-master-welcome-bonus">₹51 welcome bonus</Link>, <Link href="/blog/teen-patti-master-withdrawal">withdrawals</Link> and <Link href="/blog/teen-patti-master-add-cash-problem">add cash help</Link></li>
          <li><strong>Account and support:</strong> <Link href="/blog/teen-patti-master-login">login</Link>, <Link href="/blog/teen-patti-master-customer-care">customer care</Link> and <Link href="/blog/teen-patti-master-account-blocked">account help</Link></li>
          <li><strong>Legal status:</strong> <Link href="/blog/is-teen-patti-master-legal">PROGA 2025 explained</Link> in English and <Link href="/blog/is-teen-patti-master-legal-hindi">Hindi</Link></li>
          <li><strong>App reviews and comparisons:</strong> the <Link href="/games/teen-patti-master">Teen Patti Master review</Link> and side-by-side guides such as <Link href="/blog/teen-patti-master-vs-gold">Master vs Gold</Link></li>
          <li><strong>Hindi guides:</strong> start at the <Link href="/hi">Hindi homepage</Link></li>
        </ul>
        <p>
          Every guide shows the date it was last updated, and you can browse them all on the{" "}
          <Link href="/blog">guides page</Link>.
        </p>
      </section>

      <section id="team">
        <h2>Our team</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2">
            <div className="w-16 h-16 relative rounded-full overflow-hidden border border-amber-400/50">
              <Image src={AUTHOR.image} alt={AUTHOR.name} fill sizes="64px" className="object-cover" />
            </div>
            <p className="font-bold text-white"><Link href={`/authors/${AUTHOR.slug}`}>{AUTHOR.name}</Link></p>
            <p className="text-xs text-amber-400">{AUTHOR.role}</p>
            <p className="text-sm">{AUTHOR.bio}</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2">
            <div className="w-16 h-16 rounded-full bg-emerald-900/60 border border-emerald-400/50 flex items-center justify-center text-xl font-black text-emerald-300">
              {REVIEWER.initials}
            </div>
            <p className="font-bold text-white"><Link href={`/authors/${REVIEWER.slug}`}>{REVIEWER.name}</Link></p>
            <p className="text-xs text-emerald-300">{REVIEWER.role}</p>
            <p className="text-sm">{REVIEWER.bio}</p>
          </div>
        </div>
      </section>

      <section id="editorial-policy">
        <h2>How we write and test guides</h2>
        <ul>
          <li>Every guide is written by our editor and then tested by our QA tester before it goes live.</li>
          <li>Apps are installed and checked on real Android phones: download link, install steps, sign-up bonus steps and the payment screens.</li>
          <li>Guides are re-checked when an app changes, and the &quot;Last reviewed&quot; date at the end of each article is updated.</li>
          <li>If you spot an error, tell us on the <Link href="/contact">Contact page</Link> and we will correct it.</li>
        </ul>
      </section>

      <section>
        <h2>How we make money</h2>
        <p>
          Some download buttons on this site are affiliate links. If you install an app through them we may earn a
          commission, at no extra cost to you. These links are marked as sponsored, and they never change what we
          write about an app.
        </p>
      </section>

      <section>
        <h2>Play responsibly</h2>
        <p>
          This site is for adults aged 18 and over. India&apos;s Promotion and Regulation of Online Gaming Act, 2025
          restricts online money games. Read our <Link href="/responsible-gaming">Responsible Gaming</Link> page before playing.
        </p>
      </section>
    </InfoPage>
  );
}
