import Link from "next/link";
import type { Metadata } from "next";
import Breadcrumbs from "./Breadcrumbs";
import AuthorBox from "./AuthorBox";
import DownloadBar from "./DownloadBar";
import { SITE_NAME } from "../siteTeam";
import { PAGE_DATES } from "@/content/pageDates";
import { HINDI_GAMES } from "@/content/games/hindiGames";

export function hindiGameMetadata(slug: string): Metadata {
  const { en, image, meta } = HINDI_GAMES[slug];
  const path = `/games/${slug}`;
  const enPath = `/games/${en}`;
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: path, languages: { "en-IN": enPath, "hi-IN": path, "x-default": enPath } },
    openGraph: { type: "website", url: path, siteName: SITE_NAME, locale: "hi_IN", title: meta.title, description: meta.description, images: [image] },
    twitter: { card: "summary_large_image", title: meta.title, description: meta.description, images: [image] },
  };
}

// Hindi review pages (/games/<slug>-hindi): their own content component inside the shared guide frame.
export default function HindiGamePage({ slug }: { slug: string }) {
  const hindi = HINDI_GAMES[slug];
  const HindiPage = hindi.Comp;
  return (
    <div className="min-h-screen bg-slate-950 text-white py-10 px-4 sm:px-6 md:px-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        <Breadcrumbs
          items={[
            { name: "Games", href: "/#games" },
            { name: hindi.meta.title, href: `/games/${slug}` },
          ]}
        />
        <DownloadBar hindi />
        <div lang="hi">
          <HindiPage />
        </div>
        <AuthorBox reviewed={PAGE_DATES["/games"]} />
        <nav aria-label="और हिंदी गाइड" className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 space-y-2">
          <h2 className="text-lg font-bold text-white">दूसरे ऐप्स की हिंदी गाइड</h2>
          <ul className="grid sm:grid-cols-2 gap-2 text-sm">
            {Object.entries(HINDI_GAMES)
              .filter(([s]) => s !== slug)
              .map(([s, g]) => (
                <li key={s}>
                  <Link href={`/games/${s}`} className="text-amber-300 hover:underline">{g.label}</Link>
                </li>
              ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
