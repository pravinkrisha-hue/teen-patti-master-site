import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import InfoPage from "../../components/InfoPage";
import { SHARE_IMAGE } from "../../shareImage";
import { SITE_NAME, SITE_URL, TEAM, authorUrl, personSchema } from "../../siteTeam";
import { BLOG_CLUSTERS, blogTitle } from "@/content/blogs/blogMeta";

export const dynamicParams = false;

export function generateStaticParams() {
  return TEAM.map((m) => ({ slug: m.slug }));
}

const findMember = (slug: string) => TEAM.find((m) => m.slug === slug);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const member = findMember((await params).slug);
  if (!member) return {};
  const title = `${member.name}, ${member.role} | ${SITE_NAME}`;
  return {
    title: { absolute: title },
    description: `${member.name} is the ${member.role} at ${SITE_NAME}. ${member.bio}`.slice(0, 160),
    alternates: { canonical: `/authors/${member.slug}` },
    openGraph: { type: "profile", url: `/authors/${member.slug}`, siteName: SITE_NAME, locale: "en_IN", title, images: [member.image ?? SHARE_IMAGE] },
  };
}

export default async function AuthorPage({ params }: { params: Promise<{ slug: string }> }) {
  const member = findMember((await params).slug);
  if (!member) notFound();

  const isEditor = member.slug === TEAM[0].slug;
  // Every guide is written by the editor and tested by the reviewer, so both pages list the core guides.
  const featured = BLOG_CLUSTERS.flatMap((c) => c.slugs.slice(0, 2));

  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: authorUrl(member),
    name: `${member.name} — ${SITE_NAME}`,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    mainEntity: personSchema(member),
  };

  return (
    <InfoPage title={member.name} intro={`${member.role} at ${SITE_NAME}.`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="flex gap-5 items-start">
        {member.image ? (
          <div className="w-24 h-24 relative rounded-full overflow-hidden border border-amber-400/50 flex-shrink-0">
            <Image src={member.image} alt={member.name} fill sizes="96px" className="object-cover" priority />
          </div>
        ) : (
          <div className="w-24 h-24 rounded-full bg-emerald-900/60 border border-emerald-400/50 flex items-center justify-center text-3xl font-black text-emerald-300 flex-shrink-0">
            {member.initials}
          </div>
        )}
        <p>{member.bio}</p>
      </section>

      <section>
        <h2>What {member.name.split(" ")[0]} covers</h2>
        <ul>
          {member.expertise.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2>{isEditor ? "How Rohan writes a guide" : "How Sunil tests a guide"}</h2>
        {isEditor ? (
          <p>
            Rohan writes every guide to our <Link href="/about#editorial-policy">editorial policy</Link>: answer the
            reader&apos;s question first, show the numbers behind any claim about odds, and never call an APK file
            &quot;official&quot; or &quot;safe&quot; when we can&apos;t verify it. Each guide is then tested by our reviewer
            before it goes live.
          </p>
        ) : (
          <p>
            Sunil installs the apps we cover on real Android phones, follows each guide step by step, and checks install
            warnings, bonus steps and payment screens before a guide is published or updated. Where we can&apos;t verify
            something, the guide says so.
          </p>
        )}
      </section>

      {member.sameAs.length > 0 && (
        <section>
          <h2>Elsewhere</h2>
          <ul>
            {member.sameAs.map((u) => (
              <li key={u}>
                <a href={u} rel="me noopener" target="_blank">{u.replace(/^https?:\/\//, "")}</a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h2>{isEditor ? "Guides by Rohan" : "Guides tested by Sunil"}</h2>
        <ul>
          {featured.map((s) => (
            <li key={s}>
              <Link href={`/blog/${s}`}>{blogTitle(s)}</Link>
            </li>
          ))}
        </ul>
        <p>
          <Link href="/blog">See all guides →</Link>
        </p>
      </section>
    </InfoPage>
  );
}
