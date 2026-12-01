import { GAME_FAQS } from "@/content/gameFaqs";
import { GAME_GUIDES } from "@/content/gameGuides";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Breadcrumbs from "../../components/Breadcrumbs";
import { AUTHOR, REVIEWER, LAST_REVIEWED, SITE_NAME, SITE_URL, personSchema, publisherRef } from "../../siteTeam";
import { PAGE_DATES } from "@/content/pageDates";
import HandRankingVisual from "../../components/HandRankingVisual";
import AuthorBox from "../../components/AuthorBox";
import DownloadBar from "../../components/DownloadBar";
import { HINDI_GAMES, hindiTwinOf } from "@/content/games/hindiGames";

// Affiliate Download Link
const MAIN_DOWNLOAD_URL = "https://www.earntp.com/m/ya5rcx?scene=&f=w&p=wa&l=en&tp=m173";

// 1. SEO-Optimized, Humanized & Keyword-Targeted Metadata for all 9 Pages (Zero Design Alteration)
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }> | { slug: string };
}): Promise<Metadata> {
  const resolvedParams = await params;
  const rawSlug = resolvedParams?.slug || "";
  const slug = decodeURIComponent(rawSlug).toLowerCase().trim();

  const hindiPage = Object.hasOwn(HINDI_GAMES, slug) ? HINDI_GAMES[slug] : undefined;
  if (hindiPage) {
    const path = `/games/${slug}`;
    const enPath = `/games/${hindiPage.en}`;
    const image = gamesData[hindiPage.en]?.icon || "/teen-patti-master.webp";
    return {
      title: hindiPage.meta.title,
      description: hindiPage.meta.description,
      alternates: { canonical: path, languages: { "en-IN": enPath, "hi-IN": path, "x-default": enPath } },
      openGraph: { type: "website", url: path, siteName: SITE_NAME, locale: "hi_IN", title: hindiPage.meta.title, description: hindiPage.meta.description, images: [image] },
      twitter: { card: "summary_large_image", title: hindiPage.meta.title, description: hindiPage.meta.description, images: [image] },
    };
  }
  const hiTwin = hindiTwinOf(slug);

  const seoMeta: Record<string, { title: string; description: string }> = {
    "teen-patti-master": {
      title: "Teen Patti Master Review 2026: Features, Game Modes & Rules",
      description: "Teen Patti Master review: what the app offers, game modes, every hand ranking, how to install the APK, the ₹51 welcome bonus, payments and support.",
    },
    "teen-patti-gold": {
      title: "Teen Patti Gold Review: 3-Card Poker Tables & Free Chips",
      description: "Experience the timeless Teen Patti Gold. Learn rules, understand hand rankings, play private rooms with friends, claim daily free rewards.",
    },
    "rummy-circle": {
      title: "Rummy Circle Review: 13-Card Rules, Tournaments & Strategy",
      description: "Master patti 13-card Indian Rummy on Rummy Circle. Discover fair-play tables, pool variants, and proven strategies to win daily cash tournaments.",
    },
    "junglee-rummy": {
      title: "Junglee Rummy Guide: 13-Card Rules, Game Modes & Tips",
      description: "Junglee Rummy guide: 13-card rules, points, pool and deals rummy, pro tips, and how Junglee Rummy compares with Teen Patti Master.",
    },
    "poker-stars-india": {
      title: "PokerStars India: Texas Hold'em & PLO Tournament Guide",
      description: "Experience real-money poker on PokerStars India. Transition from a Teen Patti master to a poker pro with our Hold'em strategies, tournaments, and secure tables.",
    },
    "winzo-games": {
      title: "WinZO Games Guide: Teen Patti, Ludo & 100+ Games",
      description: "WinZO Games guide: Ludo, Carrom, Teen Patti and 100+ game formats explained, how contests work, and tips for new players.",
    },
    "teen-patti-star": {
      title: "Teen Patti Star Review: VIP Tables, Free Chips & Rewards",
      description: "Teen Patti Star review: VIP lounges, hourly free chips, table types and gameplay, plus how it compares with Teen Patti Master.",
    },
    "yono-games": {
      title: "Yono Games Review: Teen Patti, Casino Slots & Jackpots",
      description: "Yono Games review: slots, roulette and Teen Patti tables explained, sign-up bonus terms, risks, and how it compares with Teen Patti Master.",
    },
  };

  const knownMeta = Object.hasOwn(seoMeta, slug) ? seoMeta[slug] : undefined;
  const currentMeta = knownMeta || {
    title: "Teen Patti Master & Online Card Games Hub",
    description: "Explore top rated online card games, APK download guides, rules, and winning strategies.",
  };

  if (!knownMeta) {
    return {
      title: currentMeta.title,
      description: currentMeta.description,
      robots: { index: false, follow: true },
    };
  }

  const canonicalPath = `/games/${slug}`;
  const ogImage = gamesData[slug]?.icon || "/teen-patti-master.webp";

  return {
    title: currentMeta.title,
    description: currentMeta.description,
    alternates: {
      canonical: canonicalPath,
      ...(hiTwin && {
        languages: { "en-IN": canonicalPath, "hi-IN": `/games/${hiTwin}`, "x-default": canonicalPath },
      }),
    },
    openGraph: {
      type: "website",
      url: canonicalPath,
      siteName: SITE_NAME,
      title: currentMeta.title,
      description: currentMeta.description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: currentMeta.title,
      description: currentMeta.description,
      images: [ogImage],
    },
  };
}

const gamesData: Record<string, {
  name: string;
  category: string;
  rating: string;
  size: string;
  icon: string;
  description: string;
  features: string[];
  downloadUrl: string;
}> = {
  "teen-patti-master": {
    name: "Teen Patti Master",
    category: "Teen Patti",
    rating: "",
    size: "",
    icon: "/teen-patti-master.webp",
    description: "India's favourite 3 Patti card game, with classic Blind and Chaal tables plus rummy in one lobby.",
    features: ["Classic Blind & Chaal Tables", "Muflis & AK47 Variations", "Rummy & Quick Games", "UPI Add Cash & Withdraw"],
    downloadUrl: MAIN_DOWNLOAD_URL
  },
  "teen-patti-gold": {
    name: "Teen Patti Gold",
    category: "Teen Patti Gold",
    rating: "4.8",
    size: "38 MB",
    icon: "/teen-patti-gold.webp",
    description: "Play live on private tables with friends featuring a classic premium gold theme.",
    features: ["Private Tables", "Classic Gold Theme", "Smooth Performance", "Free Daily Chips"],
    downloadUrl: MAIN_DOWNLOAD_URL
  },
  "rummy-circle": {
    name: "Rummy Circle",
    category: "Rummy",
    rating: "4.7",
    size: "52 MB",
    icon: "/rummy-cirkal.webp",
    description: "Play 13-card rummy against real players, with daily tournaments and practice tables.",
    features: ["13-Card Formats", "Daily Tournaments", "Fair Play Rules", "Quick Matching"],
    downloadUrl: MAIN_DOWNLOAD_URL
  },
  "junglee-rummy": {
    name: "Junglee Rummy",
    category: "Junglee Rummy",
    rating: "4.6",
    size: "41 MB",
    icon: "/junglee-rummy.webp",
    description: "Popular 13-card rummy app with Points, Pool and Deals formats in a clean, simple layout.",
    features: ["Points, Pool & Deals", "Practice Tables", "13-Card Rummy"],
    downloadUrl: MAIN_DOWNLOAD_URL
  },
  "poker-stars-india": {
    name: "Poker Stars India",
    category: "Poker",
    rating: "4.8",
    size: "60 MB",
    icon: "/poker-stars.webp",
    description: "World-class poker experience featuring Texas Hold’em and tournaments for every skill level.",
    features: ["Texas Hold'em", "Pot Limit Omaha", "Tournaments", "Play Money Tables"],
    downloadUrl: MAIN_DOWNLOAD_URL
  },
  "winzo-games": {
    name: "WinZO Games",
    category: "WINZO Game",
    rating: "4.5",
    size: "95 MB",
    icon: "/winzo-game.webp",
    description: "Over 100+ popular casual games like Ludo, Carrom, Cricket, and card games in one app.",
    features: ["100+ Games in 1 App", "Ludo & Carrom", "Micro Contests"],
    downloadUrl: MAIN_DOWNLOAD_URL
  },
  "teen-patti-star": {
    name: "Teen Patti Star",
    category: "Teen Patti Star",
    rating: "4.8",
    size: "42 MB",
    icon: "/teen-patti-star.webp", // file name without spaces
    description: "Enjoy VIP tables, free daily chips and real-time card action at any hour.",
    features: ["VIP Lounge", "Hourly Chips", "Non-stop Action"],
    downloadUrl: MAIN_DOWNLOAD_URL
  },
  "yono-games": {
    name: "Yono Games",
    category: "YONO Game",
    rating: "4.7",
    size: "58 MB",
    icon: "/yono-game.webp",
    description: "Casino-style slots, roulette and card games together in one colourful app.",
    features: ["Jackpot Slots", "Roulette Tables", "Teen Patti Tables"],
    downloadUrl: MAIN_DOWNLOAD_URL
  }
};

export async function generateStaticParams() {
  return [...Object.keys(gamesData), ...Object.keys(HINDI_GAMES)].map((slug) => ({ slug }));
}

export default async function GameDetailPage({
  params,
}: {
  params: Promise<{ slug: string }> | { slug: string };
}) {
  const resolvedParams = await params;
  const rawSlug = resolvedParams?.slug || "";
  const slug = decodeURIComponent(rawSlug).toLowerCase().trim();

  // Hindi review pages (/games/<slug>-hindi): their own content component inside the shared guide frame.
  const hindi = Object.hasOwn(HINDI_GAMES, slug) ? HINDI_GAMES[slug] : undefined;
  if (hindi) {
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
          <DownloadBar />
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

  const hiTwin = hindiTwinOf(slug);
  const game = Object.hasOwn(gamesData, slug) ? gamesData[slug] : undefined;

  if (!game) {
    notFound();
  }

  const isGold = slug === "teen-patti-gold";
  // /games/teen-patti-master is the full app review; the Old Version page stays merged into /blog/teen-patti-master-old-vs-new.
  const isMaster = slug === "teen-patti-master";
  // "Updated" month for game pages, from content/pageDates.ts (same date as the sitemap and schema)
  const gamesUpdatedMonth = new Date(`${PAGE_DATES["/games"] ?? LAST_REVIEWED}T00:00:00Z`).toLocaleDateString("en-IN", { month: "long", year: "numeric", timeZone: "UTC" });
  const isRummy = slug === "rummy-circle";
  const isJunglee = slug === "junglee-rummy";
  const isPoker = slug === "poker-stars-india";
  const isWinzo = slug === "winzo-games";
  const isStar = slug === "teen-patti-star";
  const isYono = slug === "yono-games";
  const isOldVersion = false;
  // Only these pages are about the app our download link actually installs
  const sellsOwnApp = isMaster || isOldVersion;

  let pageBg = "bg-slate-950 text-white";
  let linkColor = "text-amber-400 hover:underline";

  if (isGold) {
    pageBg = "bg-[#0c0802] text-amber-100";
    linkColor = "text-yellow-400 hover:text-yellow-300";
  } else if (isRummy) {
    pageBg = "bg-[#03130d] text-emerald-100";
    linkColor = "text-emerald-400 hover:text-emerald-300";
  } else if (isJunglee) {
    pageBg = "bg-[#070b14] text-slate-100";
    linkColor = "text-cyan-400 hover:text-cyan-300";
  } else if (isPoker) {
    pageBg = "bg-[#050914] text-slate-100";
    linkColor = "text-indigo-400 hover:text-indigo-300";
  } else if (isWinzo) {
    pageBg = "bg-[#0f0705] text-orange-50";
    linkColor = "text-orange-400 hover:text-orange-300";
  } else if (isStar) {
    pageBg = "bg-[#0b0514] text-purple-100";
    linkColor = "text-fuchsia-400 hover:text-fuchsia-300";
  } else if (isYono) {
    pageBg = "bg-[#02150a] text-emerald-100";
    linkColor = "text-emerald-400 hover:text-emerald-300";
  } else if (isOldVersion) {
    pageBg = "bg-[#120a05] text-amber-50";
    linkColor = "text-amber-400 hover:text-amber-300";
  }

  return (
    <div className={`min-h-screen ${pageBg} p-4 sm:p-6 md:p-12 font-sans transition-colors duration-300`}>
      <div className="max-w-4xl mx-auto space-y-10">
        
        {/* Navigation Breadcrumb */}
        <Breadcrumbs
          items={[
            { name: "Games", href: "/#games" },
            { name: game.name, href: `/games/${slug}` },
          ]}
        />

        {/* Top Game Card Box */}
        <div className={`rounded-3xl p-6 sm:p-8 ${
          isGold 
            ? "bg-gradient-to-b from-[#1a1204] via-[#140e03] to-[#0f0a02] border-2 border-yellow-500/40 shadow-[0_0_35px_rgba(234,179,8,0.25)]" 
            : isRummy
            ? "bg-gradient-to-b from-[#082218] via-[#051a12] to-[#03130d] border-2 border-emerald-500/40 shadow-[0_0_35px_rgba(16,185,129,0.25)]"
            : isJunglee
            ? "bg-[#0e1626] border border-cyan-500/30 shadow-[0_0_35px_rgba(6,182,212,0.2)]"
            : isPoker
            ? "bg-gradient-to-b from-[#0a1226] via-[#080d1d] to-[#050914] border-2 border-indigo-500/40 shadow-[0_0_40px_rgba(99,102,241,0.25)]"
            : isWinzo
            ? "bg-gradient-to-b from-[#2a0e08] via-[#1c0a06] to-[#120604] border-2 border-orange-500/40 shadow-[0_0_40px_rgba(249,115,22,0.25)]"
            : isStar
            ? "bg-gradient-to-b from-[#1f0b33] via-[#150724] to-[#0d0417] border-2 border-fuchsia-500/40 shadow-[0_0_40px_rgba(217,70,239,0.3)]"
            : isYono
            ? "bg-gradient-to-b from-[#062612] via-[#041d0e] to-[#02150a] border-2 border-emerald-400/50 shadow-[0_0_40px_rgba(16,185,129,0.35)]"
            : isOldVersion
            ? "bg-gradient-to-b from-[#28150a] via-[#1b0d06] to-[#120803] border-2 border-amber-500/50 shadow-[0_0_40px_rgba(245,158,11,0.3)]"
            : "bg-slate-900 border border-slate-800 shadow-2xl"
        }`}>
          <div className="flex items-center gap-5 mb-6">
            <div className={`w-20 h-20 sm:w-24 sm:h-24 relative rounded-2xl overflow-hidden flex-shrink-0 bg-black ${
              isGold 
                ? "border-2 border-yellow-400 shadow-[0_0_15px_rgba(250,204,21,0.5)]" 
                : isRummy
                ? "border-2 border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.5)]"
                : isJunglee
                ? "border-2 border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.5)]"
                : isPoker
                ? "border-2 border-indigo-400 shadow-[0_0_20px_rgba(99,102,241,0.6)]"
                : isWinzo
                ? "border-2 border-orange-500 shadow-[0_0_20px_rgba(249,115,22,0.6)]"
                : isStar
                ? "border-2 border-fuchsia-400 shadow-[0_0_25px_rgba(217,70,239,0.6)]"
                : isYono
                ? "border-2 border-emerald-400 shadow-[0_0_25px_rgba(16,185,129,0.6)]"
                : isOldVersion
                ? "border-2 border-amber-400 shadow-[0_0_25px_rgba(245,158,11,0.6)]"
                : "border border-amber-400/30"
            }`}>
              {/* unoptimized avoids a 400 error from the image optimiser */}
              <Image 
                src={game.icon} 
                alt={game.name} 
                fill 
                unoptimized 
                className="object-cover" 
              />
            </div>
            <div>
              <span className={`text-xs border px-3 py-1 rounded-full font-bold uppercase tracking-wider ${
                isGold 
                  ? "text-yellow-300 bg-yellow-400/10 border-yellow-400/30" 
                  : isRummy
                  ? "text-emerald-300 bg-emerald-400/10 border-emerald-400/30"
                  : isJunglee
                  ? "text-cyan-300 bg-cyan-400/10 border-cyan-400/30"
                  : isPoker
                  ? "text-indigo-300 bg-indigo-500/15 border-indigo-400/30"
                  : isWinzo
                  ? "text-orange-300 bg-orange-500/15 border-orange-500/30"
                  : isStar
                  ? "text-fuchsia-300 bg-fuchsia-500/20 border-fuchsia-400/40"
                  : isYono
                  ? "text-emerald-300 bg-emerald-500/20 border-emerald-400/50"
                  : isOldVersion
                  ? "text-amber-300 bg-amber-500/20 border-amber-400/50"
                  : "text-amber-400 bg-amber-400/10 border-amber-400/20"
              }`}>
                {game.category}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2 tracking-wide font-serif">{game.name}</h2>
              <div className="flex gap-3 text-sm text-gray-400 mt-1 font-semibold">
                <span>Android app</span>
                {isGold && (
                  <>
                    <span>•</span>
                    <span className="text-yellow-400 font-bold">Gold Edition</span>
                  </>
                )}
                {isRummy && (
                  <>
                    <span>•</span>
                    <span className="text-emerald-400 font-bold">13-Card Skill</span>
                  </>
                )}
                {isJunglee && (
                  <>
                    <span>•</span>
                    <span className="text-cyan-400 font-bold">Legal</span>
                  </>
                )}
                {isPoker && (
                  <>
                    <span>•</span>
                    <span className="text-indigo-400 font-bold">International Pro</span>
                  </>
                )}
                {isWinzo && (
                  <>
                    <span>•</span>
                    <span className="text-orange-400 font-bold">100+ Games</span>
                  </>
                )}
                {isStar && (
                  <>
                    <span>•</span>
                    <span className="text-fuchsia-400 font-bold">VIP Lounge</span>
                  </>
                )}
                {isYono && (
                  <>
                    <span>•</span>
                    <span className="text-emerald-400 font-bold">Jackpot Series</span>
                  </>
                )}
                {isOldVersion && (
                  <>
                    <span>•</span>
                    <span className="text-amber-400 font-bold">Classic Edition</span>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className={`border-t pt-5 mb-6 ${
            isGold ? "border-yellow-900/60" : isRummy ? "border-emerald-900/60" : isJunglee ? "border-cyan-900/60" : isPoker ? "border-indigo-900/60" : isWinzo ? "border-orange-900/60" : isStar ? "border-purple-900/60" : isYono ? "border-emerald-800/60" : isOldVersion ? "border-amber-900/60" : "border-slate-800"
          }`}>
            <h3 className="text-lg font-bold text-white mb-2">About Game</h3>
            <p className={`text-sm leading-relaxed font-medium ${
              isGold ? "text-amber-200/90" : isRummy ? "text-emerald-200/90" : isJunglee ? "text-slate-300" : isPoker ? "text-slate-300" : isWinzo ? "text-orange-100/90" : isStar ? "text-purple-200/90" : isYono ? "text-emerald-100/90" : isOldVersion ? "text-amber-100/90" : "text-gray-300"
            }`}>
              {game.description}
            </p>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-bold text-white mb-3">Features</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {game.features.map((feat, i) => (
                <li key={i} className={`p-3 rounded-xl text-sm flex items-center gap-2.5 font-medium ${
                  isGold 
                    ? "bg-yellow-950/40 border border-yellow-800/40 text-yellow-100" 
                    : isRummy
                    ? "bg-emerald-950/40 border border-emerald-800/40 text-emerald-100"
                    : isJunglee
                    ? "bg-[#141e33] border border-cyan-800/40 text-cyan-100"
                    : isPoker
                    ? "bg-[#0d1733] border border-indigo-800/40 text-indigo-100"
                    : isWinzo
                    ? "bg-[#2b120c] border border-orange-800/40 text-orange-100"
                    : isStar
                    ? "bg-[#230d38] border border-fuchsia-800/40 text-fuchsia-100"
                    : isYono
                    ? "bg-[#0a2f18] border border-emerald-700/50 text-emerald-100"
                    : isOldVersion
                    ? "bg-[#2d1508] border border-amber-800/40 text-amber-100"
                    : "bg-slate-800/50 border border-slate-800 text-gray-200"
                }`}>
                  <span className={`font-bold ${isGold || isOldVersion ? "text-amber-400" : isRummy || isYono ? "text-emerald-400" : isJunglee ? "text-cyan-400" : isPoker ? "text-indigo-400" : isWinzo ? "text-orange-400" : isStar ? "text-fuchsia-400" : "text-emerald-400"}`}>✓</span> {feat}
                </li>
              ))}
            </ul>
          </div>

          <a
            href={game.downloadUrl}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className={`block text-center w-full py-4 font-black text-base sm:text-lg rounded-2xl transition transform hover:scale-[1.01] ${
              isGold 
                ? "bg-gradient-to-r from-yellow-500 via-amber-400 to-yellow-600 hover:from-yellow-400 hover:to-amber-500 text-slate-950 shadow-[0_0_25px_rgba(234,179,8,0.5)] border border-yellow-200" 
                : isRummy
                ? "bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 shadow-[0_0_25px_rgba(16,185,129,0.5)] border border-emerald-300"
                : isJunglee
                ? "bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-300 text-slate-950 shadow-[0_0_25px_rgba(245,158,11,0.5)] border border-amber-300"
                : isPoker
                ? "bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-600 hover:from-indigo-400 hover:to-violet-400 text-white shadow-[0_0_30px_rgba(99,102,241,0.5)] border border-indigo-300"
                : isWinzo
                ? "bg-gradient-to-r from-orange-500 via-amber-500 to-red-500 hover:from-orange-400 hover:to-red-400 text-slate-950 shadow-[0_0_30px_rgba(249,115,22,0.5)] border border-orange-300"
                : isStar
                ? "bg-gradient-to-r from-fuchsia-500 via-purple-500 to-pink-500 hover:from-fuchsia-400 hover:to-pink-400 text-white shadow-[0_0_30px_rgba(217,70,239,0.6)] border border-fuchsia-300"
                : isYono
                ? "bg-gradient-to-r from-emerald-400 via-green-500 to-teal-500 hover:from-emerald-300 hover:to-teal-400 text-slate-950 shadow-[0_0_35px_rgba(16,185,129,0.6)] border border-emerald-200"
                : isOldVersion
                ? "bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 hover:from-amber-400 hover:to-yellow-400 text-slate-950 shadow-[0_0_35px_rgba(245,158,11,0.6)] border border-amber-300"
                : "bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 shadow-lg"
            }`}
          >
            {sellsOwnApp ? `Download ${game.name} Now 🚀` : "Try Teen Patti Master 🚀"}
          </a>
          {!sellsOwnApp && (
            <p className="text-xs text-center text-slate-400 mt-3">
              This button installs <strong>Teen Patti Master</strong>, a different 3-card game. We don&apos;t distribute {game.name};
              download it only from its developer&apos;s own website or app store.
            </p>
          )}
        </div>

        {/* 1. TEEN PATTI MASTER ARTICLE */}
        {isMaster && (
          <article className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-8 text-gray-300 leading-relaxed text-sm sm:text-base">
            <header className="space-y-3 border-b border-slate-800 pb-6">
              <h1 className="text-2xl sm:text-4xl font-extrabold text-amber-400 leading-tight">
                Teen Patti Master Review: Features, Game Modes &amp; Hand Rankings
              </h1>
              {hiTwin && (<p className="text-sm text-slate-300">Hindi में पढ़ें:{" "}<Link href={`/games/${hiTwin}`} hrefLang="hi-IN" className="text-amber-400 underline">इस ऐप की हिंदी गाइड</Link></p>)}
              <p className="text-gray-400 text-xs sm:text-sm">
                Updated {gamesUpdatedMonth} • 9 min read • App Review, Rules &amp; Game Modes
              </p>
            </header>

            <div className="bg-gradient-to-r from-amber-950/80 to-slate-950/80 border border-amber-500/40 p-5 rounded-2xl">
              <p className="text-amber-100 text-xs sm:text-sm font-medium">
                ⚡ <strong>Quick Take:</strong> Teen Patti Master is a light Android card game app (about 45–50 MB) with Classic 3 Patti and variations like Muflis and AK47, plus Rummy and quick card games in one lobby. Install the APK, bind your mobile number with an OTP to get the ₹51 welcome bonus, and add cash or withdraw through UPI in your own name.
              </p>
            </div>

            <p>
              For generations, card games have been part of Indian get-togethers, Diwali nights and family reunions. Among them,{" "}
              <strong className="text-white">Teen Patti</strong>, also called &lsquo;Flash&rsquo; or &lsquo;Indian Poker&rsquo;, holds a
              special place, and it has moved smoothly from living rooms to phone screens.
            </p>

            <p>
              <strong className="text-amber-300">Teen Patti Master</strong> is one of India&apos;s best-known 3 Patti apps. This review
              covers what the app offers, how the game works, every hand ranking, how to install it, the ₹51 welcome bonus and the game
              modes in its lobby, whether you are a regular player or learning how a Pure Sequence beats a Colour for the first time.
            </p>

            {/* Quick facts: answer-first summary for readers, Google and AI answers */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border border-slate-800 rounded-2xl overflow-hidden text-xs sm:text-sm min-w-[480px]">
                <caption className="text-left text-base font-bold text-amber-300 pb-2">Teen Patti Master at a glance</caption>
                <tbody className="divide-y divide-slate-800 bg-slate-950/60">
                  <tr><th scope="row" className="p-3 text-white font-semibold w-2/5">Platform</th><td className="p-3">Android app (APK file)</td></tr>
                  <tr><th scope="row" className="p-3 text-white font-semibold">App size</th><td className="p-3">About 45–50 MB (varies by version)</td></tr>
                  <tr><th scope="row" className="p-3 text-white font-semibold">Works on</th><td className="p-3">Android 5.0 and above, including budget phones</td></tr>
                  <tr><th scope="row" className="p-3 text-white font-semibold">Welcome bonus</th><td className="p-3">₹51 on binding your mobile number with an OTP</td></tr>
                  <tr><th scope="row" className="p-3 text-white font-semibold">Game modes</th><td className="p-3">Classic 3 Patti and variations, Rummy, Dragon vs Tiger, Andar Bahar, arcade games, offline practice</td></tr>
                  <tr><th scope="row" className="p-3 text-white font-semibold">Payments</th><td className="p-3">UPI (Google Pay, PhonePe, Paytm) and IMPS bank transfer; minimum withdrawal ₹100</td></tr>
                  <tr><th scope="row" className="p-3 text-white font-semibold">Support</th><td className="p-3">In-app chat and tickets, linked to your user ID</td></tr>
                </tbody>
              </table>
            </div>

            {/* Table of Contents */}
            <nav aria-label="Table of contents" className="bg-slate-950/80 border border-slate-800 p-5 rounded-2xl space-y-2.5">
              <h2 className="text-base font-bold text-amber-300 uppercase tracking-wider">Table of Contents</h2>
              <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-gray-300 font-medium">
                <li><a href="#what-is" className="hover:text-amber-400 transition">What is Teen Patti Master?</a></li>
                <li><a href="#why-popular" className="hover:text-amber-400 transition">Why Teen Patti Master is so popular</a></li>
                <li><a href="#hand-rankings" className="hover:text-amber-400 transition">Hand rankings explained</a></li>
                <li><a href="#how-download" className="hover:text-amber-400 transition">How to download and install the APK</a></li>
                <li><a href="#welcome-bonus" className="hover:text-amber-400 transition">Welcome rewards and the ₹51 bonus</a></li>
                <li><a href="#game-types" className="hover:text-amber-400 transition">Game modes in the lobby</a></li>
                <li><a href="#pro-tips" className="hover:text-amber-400 transition">Pro tips for better play</a></li>
                <li><a href="#legal" className="hover:text-amber-400 transition">Legal status in India</a></li>
                <li><a href="#support" className="hover:text-amber-400 transition">Customer support and help guides</a></li>
                <li><a href="#game-faq" className="hover:text-amber-400 transition">Frequently asked questions</a></li>
              </ul>
            </nav>

            <section id="what-is" className="space-y-3 pt-4">
              <h2 className="text-xl sm:text-2xl font-bold text-amber-400">What is Teen Patti Master?</h2>
              <p>
                Teen Patti Master is a multiplayer card game app for Android. It brings traditional Indian 3-card rules, with Blind,
                Chaal, Side Show and Show, to real-time tables you can join from your phone, alongside Rummy and quick card games in
                the same lobby.
              </p>
              <p>
                The app is light, at about 45–50 MB, so tables load quickly and run smoothly even on modest phones. You can choose
                tables by boot value, play with friends on private tables, or practise offline when your signal is weak.
              </p>
              <p>
                It suits both social players who enjoy free-chip practice and regulars who like competitive tables. For download
                steps and the latest version, see our{" "}
                <Link href="/" className="text-amber-400 underline font-semibold hover:text-amber-300">
                  Teen Patti Master APK download guide
                </Link>.
              </p>
            </section>

            <section id="why-popular" className="space-y-3 pt-4">
              <h2 className="text-xl sm:text-2xl font-bold text-amber-400">Why Teen Patti Master is so popular</h2>
              <p>
                Players compare it with apps like{" "}
                <Link href="/games/teen-patti-gold" className="text-amber-400 underline font-semibold hover:text-amber-300">Teen Patti Gold</Link>{" "}
                and{" "}
                <Link href="/games/rummy-circle" className="text-amber-400 underline font-semibold hover:text-amber-300">Rummy Circle</Link>,
                and Teen Patti Master stands out for a few clear reasons:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-gray-300">
                <li><strong className="text-white">Light and budget-phone friendly:</strong> a small download that runs smoothly on most Android phones, including older and low-RAM models.</li>
                <li><strong className="text-white">RNG card dealing:</strong> shuffles and deals are handled by Random Number Generator (RNG) logic, so every hand is dealt independently.</li>
                <li><strong className="text-white">Smooth on mobile data:</strong> tables play well on 4G, 5G and home Wi-Fi, and offline practice is there when the signal drops.</li>
                <li><strong className="text-white">UPI cashouts:</strong> withdrawals go to Google Pay, PhonePe, Paytm or your bank account, and the Withdraw screen shows any charges before you confirm.</li>
                <li><strong className="text-white">Many games, one lobby:</strong> Classic 3 Patti, variations like Muflis and AK47, Rummy and quick card games without switching apps.</li>
              </ul>
              <p>
                Choosing between apps? Read{" "}
                <Link href="/blog/teen-patti-master-vs-gold" className="text-amber-400 underline font-semibold hover:text-amber-300">Teen Patti Master vs Teen Patti Gold</Link>{" "}
                and{" "}
                <Link href="/blog/teen-patti-master-vs-teen-patti-star" className="text-amber-400 underline font-semibold hover:text-amber-300">Teen Patti Master vs Teen Patti Star</Link>.
              </p>
            </section>

            <section id="hand-rankings" className="space-y-4 pt-4">
              <h2 className="text-xl sm:text-2xl font-bold text-amber-400">Hand rankings explained</h2>
              <p>
                Each player gets three cards, and the best hand wins the pot at the Show. Here are all six hands from highest to
                lowest, with how often each is dealt:
              </p>

              <HandRankingVisual />

              <div className="space-y-3 pt-2">
                <h3 className="font-bold text-white text-base">Every hand in detail</h3>
                <p><strong className="text-amber-300">1. Trail (Trio / Set):</strong> three cards of the same rank. A-A-A is the highest hand in the game, followed by K-K-K and Q-Q-Q, down to 2-2-2.</p>
                <p><strong className="text-amber-300">2. Pure Sequence:</strong> three consecutive cards of the same suit, such as A-K-Q of Spades. A-K-Q is the highest; A-2-3 comes next on most tables.</p>
                <p><strong className="text-amber-300">3. Sequence (Run):</strong> three consecutive cards of mixed suits, such as 9♠ 8♦ 7♥. Between two runs, the higher one wins.</p>
                <p><strong className="text-amber-300">4. Colour (Flush):</strong> three cards of the same suit that are not in sequence, such as K-9-4 of Diamonds. Between two colours, compare the highest card first.</p>
                <p><strong className="text-amber-300">5. Pair:</strong> two cards of the same rank plus one side card, such as J-J-5. With equal pairs, the higher side card wins.</p>
                <p><strong className="text-amber-300">6. High Card:</strong> no pair, sequence or colour, such as A-10-4 of mixed suits. The highest card wins.</p>
              </div>

              <p className="pt-2">
                For every sequence from A-K-Q down to 4-3-2 and the tie rules, see the{" "}
                <Link href="/blog/teen-patti-sequence-list-english" className="text-amber-400 underline font-semibold hover:text-amber-300">
                  Teen Patti sequence list
                </Link>
                , and for the exact odds, the{" "}
                <Link href="/blog/teen-patti-probability" className="text-amber-400 underline font-semibold hover:text-amber-300">
                  Teen Patti probability guide
                </Link>.
              </p>
            </section>

            <section id="how-download" className="space-y-3 pt-4">
              <h2 className="text-xl sm:text-2xl font-bold text-amber-400">How to download and install the APK</h2>
              <p>
                Teen Patti Master comes as an APK file, the standard Android install package. It takes about a minute:
              </p>
              <ol className="list-decimal pl-5 space-y-2 text-gray-300">
                <li><strong className="text-white">Download the APK:</strong> tap the download button on this page or on our <Link href="/" className="text-amber-400 underline font-semibold hover:text-amber-300">homepage</Link> to get the file.</li>
                <li><strong className="text-white">Allow the download:</strong> if your browser shows &quot;File might be harmful&quot;, tap Download anyway. Android shows this message for every APK from outside Google Play.</li>
                <li><strong className="text-white">Allow installs:</strong> go to Settings &gt; Security &amp; Privacy &gt; Install Unknown Apps and turn it on for your browser or file manager.</li>
                <li><strong className="text-white">Install:</strong> open your Downloads folder, tap the APK file and tap Install.</li>
                <li><strong className="text-white">Open and check permissions:</strong> launch the game and review the permissions screen; a card game needs only basic storage and network access.</li>
              </ol>
              <p>
                Requirements and permissions are in our{" "}
                <Link href="/blog/teen-patti-master-apk-download#system-requirements" className="text-amber-400 underline font-semibold hover:text-amber-300">
                  Teen Patti Master system requirements
                </Link>{" "}
                guide, and if Android shows an install message, the{" "}
                <Link href="/blog/teen-patti-master-download-guide" className="text-amber-400 underline font-semibold hover:text-amber-300">install fixes guide</Link>{" "}
                covers each one. On an iPhone? See{" "}
                <Link href="/blog/teen-patti-master-iphone" className="text-amber-400 underline font-semibold hover:text-amber-300">Teen Patti Master on iPhone</Link>.
              </p>
            </section>

            <section id="welcome-bonus" className="space-y-3 pt-4">
              <h2 className="text-xl sm:text-2xl font-bold text-amber-400">Welcome rewards and the ₹51 bonus</h2>
              <p>
                New players get a ₹51 welcome bonus to try the tables before adding their own money, plus daily sign-in rewards.
              </p>
              <div className="bg-slate-950/70 p-5 rounded-2xl border border-slate-800 space-y-2">
                <h3 className="font-bold text-white text-base">How to claim the ₹51 welcome bonus</h3>
                <ol className="list-decimal pl-5 space-y-1 text-gray-300 text-sm">
                  <li>Open the app; a Guest ID is created automatically.</li>
                  <li>Tap the profile icon at the top-left of the lobby.</li>
                  <li>Tap Bind Phone.</li>
                  <li>Enter your 10-digit mobile number, set a password and enter the OTP.</li>
                  <li>Once verified, the ₹51 bonus is added to your wallet.</li>
                </ol>
              </div>
              <p>
                Wagering terms, daily rewards and first-recharge offers are in our{" "}
                <Link href="/blog/teen-patti-master-welcome-bonus" className="text-amber-400 underline font-semibold hover:text-amber-300">
                  Teen Patti Master ₹51 bonus guide
                </Link>{" "}
                (also in{" "}
                <Link href="/blog/teen-patti-master-bonus-hindi" className="text-amber-400 underline font-semibold hover:text-amber-300">Hindi</Link>).
              </p>
            </section>

            <section id="game-types" className="space-y-3 pt-4">
              <h2 className="text-xl sm:text-2xl font-bold text-amber-400">Game modes in the lobby</h2>
              <ul className="list-disc pl-5 space-y-2 text-gray-300">
                <li><strong className="text-white">Classic 3 Patti:</strong> tables for 2 to 6 players with Blind, Chaal, Side Show and a final Show. Variations such as Muflis and AK47 change which hands win; see <Link href="/blog/teen-patti-variations" className="text-amber-400 underline font-semibold hover:text-amber-300">Teen Patti variations</Link>.</li>
                <li><strong className="text-white">Point and Pool Rummy:</strong> arrange 13 cards into sequences and sets. Compare the two games in <Link href="/blog/teen-patti-master-vs-rummy" className="text-amber-400 underline font-semibold hover:text-amber-300">Teen Patti vs Rummy</Link>.</li>
                <li><strong className="text-white">Dragon vs Tiger and Andar Bahar:</strong> quick card rounds that finish in seconds.</li>
                <li><strong className="text-white">Car Roulette and arcade games:</strong> fast games for a break between card sessions.</li>
                <li><strong className="text-white">Offline practice tables:</strong> play against the computer when your network is weak. Read our <Link href="/blog/teen-patti-master-offline" className="text-amber-400 underline font-semibold hover:text-amber-300">offline mode guide</Link>.</li>
              </ul>
            </section>

            <section id="pro-tips" className="space-y-3 pt-4">
              <h2 className="text-xl sm:text-2xl font-bold text-amber-400">Pro tips for better play</h2>
              <p>Good Teen Patti comes down to patience, observation and a clear budget:</p>
              <ol className="list-decimal pl-5 space-y-2 text-gray-300">
                <li><strong className="text-white">Use Blind play early:</strong> playing Blind costs half the bet of a Seen player and keeps opponents guessing.</li>
                <li><strong className="text-white">Don&apos;t overvalue medium pairs:</strong> at a full 6-player table, pairs are often beaten by colours and sequences. Pack early against heavy raises.</li>
                <li><strong className="text-white">Use the Side Show smartly:</strong> ask for a Side Show when the player before you is Seen, to compare cards without raising the pot.</li>
                <li><strong className="text-white">Stay unpredictable:</strong> vary your betting so opponents can&apos;t read your hand strength.</li>
                <li><strong className="text-white">Set a budget first:</strong> decide your amount before you sit down and keep to it.</li>
              </ol>
              <p>
                More table tactics are in{" "}
                <Link href="/blog/teen-patti-master-game#strategy" className="text-amber-400 underline font-semibold hover:text-amber-300">
                  the Teen Patti Master strategy guide
                </Link>{" "}
                and{" "}
                <Link href="/blog/teen-patti-kaise-jeete" className="text-amber-400 underline font-semibold hover:text-amber-300">Teen Patti kaise jeete (Hindi)</Link>.
              </p>
            </section>

            <section id="legal" className="space-y-3 pt-4">
              <h2 className="text-xl sm:text-2xl font-bold text-amber-400">Legal status in India</h2>
              <p>
                India&apos;s Promotion and Regulation of Online Gaming Act, 2025 (PROGA) covers online money games, while free-chip,
                offline and social play are outside that ban. Our{" "}
                <Link href="/blog/is-teen-patti-master-legal" className="text-amber-400 underline font-semibold">PROGA 2025 legal guide</Link>{" "}
                explains the current position, state rules and tax on winnings.
              </p>
            </section>

            <section id="support" className="space-y-3 pt-4">
              <h2 className="text-xl sm:text-2xl font-bold text-amber-400">Customer support and help guides</h2>
              <p>
                Support works inside the app: open Help &amp; Support, pick your issue and share your user ID and order details. For
                a deposit that hasn&apos;t arrived after 10–15 minutes, send the 12-digit UTR from your UPI app. Step-by-step help:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-gray-300">
                <li><Link href="/blog/teen-patti-master-customer-care" className="text-amber-400 underline font-semibold hover:text-amber-300">Teen Patti Master customer care</Link>: contacting support in the app</li>
                <li><Link href="/blog/teen-patti-master-add-cash-problem" className="text-amber-400 underline font-semibold hover:text-amber-300">Add cash problem</Link>: payment made but chips not added</li>
                <li><Link href="/blog/teen-patti-master-withdrawal-pending" className="text-amber-400 underline font-semibold hover:text-amber-300">Withdrawal pending or failed</Link>: what each status means</li>
                <li><Link href="/blog/teen-patti-master-login" className="text-amber-400 underline font-semibold hover:text-amber-300">Login problem</Link> and <Link href="/blog/teen-patti-master-account-blocked" className="text-amber-400 underline font-semibold hover:text-amber-300">account blocked</Link>: getting back into your account</li>
              </ul>
            </section>

          </article>
        )}

        {/* 2. TEEN PATTI GOLD ARTICLE */}
        {isGold && (
          <article className="bg-[#140e04] border border-yellow-500/30 rounded-3xl p-6 sm:p-10 shadow-[0_0_40px_rgba(202,138,4,0.15)] space-y-8 text-amber-100/90 leading-relaxed text-sm sm:text-base">
            <header className="space-y-3 border-b border-yellow-900/60 pb-6">
              <span className="text-[11px] font-black uppercase tracking-widest text-yellow-400 bg-yellow-950 border border-yellow-500/40 px-3.5 py-1 rounded-full inline-block">
                Exclusive Game Review &amp; Guide
              </span>
              <h1 className="text-2xl sm:text-4xl font-black text-yellow-400 leading-tight font-serif tracking-tight">
                Teen Patti Gold Review: Features, Gameplay and Rewards
              </h1>
              {hiTwin && (<p className="text-sm text-slate-300">Hindi में पढ़ें:{" "}<Link href={`/games/${hiTwin}`} hrefLang="hi-IN" className="text-amber-400 underline">इस ऐप की हिंदी गाइड</Link></p>)}
              <p className="text-yellow-200/60 text-xs sm:text-sm">
                Independent Analysis • 12 min read • Classic Indian 3-Card Poker
              </p>
            </header>

            <div className="bg-gradient-to-r from-yellow-950/90 to-amber-950/70 border border-yellow-500/40 p-5 rounded-2xl">
              <p className="text-yellow-200 text-xs sm:text-sm font-medium">
                ⚡ <strong>Quick Take:</strong> Teen Patti Gold brings the authentic family table card experience directly onto mobile screens. It combines timeless 3-card ranking rules with rich social multiplayer tables, private rooms, and daily chip rewards.
              </p>
            </div>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-yellow-400 font-serif">What Is Teen Patti Gold?</h2>
              <p>
                The <strong>Teen Patti Gold</strong> is an online Indian card game rendition of classic Teen Patti. The game is a simple three-card format that has gained immense popularity in mobile gaming spaces, mixing familiar card rules with modern social features.
              </p>
              <p>
                Traditional Teen Patti is mostly played among friends and family, particularly at festive social gatherings like Diwali. Digital versions take that same basic concept and present it on smartphones and online tables. Players can enjoy various game formats and interact with other card enthusiasts through an intuitive digital interface.
              </p>
              <p>
                New players should begin with the basic rules to understand the fundamentals. Once comfortable, experienced players can explore the diverse tables, game variants, private rooms, and social functions that this special gold version offers.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-yellow-400 font-serif">Teen Patti Gold Game Play &amp; Hand Rankings</h2>
              <p>
                The basic premise of Teen Patti is to be dealt 3 cards and then compare the resulting hand according to the ranking system in use. Players need to know how strong the different combinations are before they sit down at the table:
              </p>

              {/* Hand Rankings Table */}
              <div className="overflow-x-auto my-4">
                <table className="w-full text-left border border-yellow-800/80 rounded-2xl overflow-hidden text-xs sm:text-sm">
                  <thead className="bg-[#241703] text-yellow-300 font-bold uppercase">
                    <tr>
                      <th className="p-3">Rank</th>
                      <th className="p-3">Hand Combination</th>
                      <th className="p-3">Definition</th>
                      <th className="p-3">Example</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-yellow-900/60 bg-[#100b02]">
                    <tr>
                      <td className="p-3 font-bold text-yellow-400">1</td>
                      <td className="p-3 font-semibold text-white">Trail / Trio / Set</td>
                      <td className="p-3 text-yellow-200/70">Three cards of the same numerical rank</td>
                      <td className="p-3 text-yellow-300">A-A-A down to 2-2-2</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-yellow-400">2</td>
                      <td className="p-3 font-semibold text-white">Pure Sequence</td>
                      <td className="p-3 text-yellow-200/70">Three cards of the same suit in sequential order</td>
                      <td className="p-3 text-yellow-300">A-2-3 or A-K-Q of Hearts</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-yellow-400">3</td>
                      <td className="p-3 font-semibold text-white">Sequence (Run)</td>
                      <td className="p-3 text-yellow-200/70">Three consecutive cards of mixed suits</td>
                      <td className="p-3 text-yellow-300">9♠ - 8♦ - 7♥</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-yellow-400">4</td>
                      <td className="p-3 font-semibold text-white">Colour (Flush)</td>
                      <td className="p-3 text-yellow-200/70">Three cards of the same suit, not in sequence</td>
                      <td className="p-3 text-yellow-300">K♦ - 9♦ - 4♦</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-yellow-400">5</td>
                      <td className="p-3 font-semibold text-white">Pair</td>
                      <td className="p-3 text-yellow-200/70">Two cards with the same numerical rank</td>
                      <td className="p-3 text-yellow-300">J-J-5</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-yellow-400">6</td>
                      <td className="p-3 font-semibold text-white">High Card</td>
                      <td className="p-3 text-yellow-200/70">Any hand that does not qualify for higher combinations</td>
                      <td className="p-3 text-yellow-300">A-10-4 (Mixed suits)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-yellow-400 font-serif">Major Highlights of Teen Patti Gold</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="bg-[#1b1304] border border-yellow-800/50 p-5 rounded-2xl space-y-2">
                  <h3 className="text-base font-bold text-yellow-300">👑 Multiple Teen Patti Tables</h3>
                  <p className="text-xs sm:text-sm text-yellow-100/80 leading-relaxed">
                    The tables provide a variety of entry points and game environments. This brings flexibility as players select tables suited to their bankroll comfort.
                  </p>
                </div>
                <div className="bg-[#1b1304] border border-yellow-800/50 p-5 rounded-2xl space-y-2">
                  <h3 className="text-base font-bold text-yellow-300">💬 Social Gaming Experience</h3>
                  <p className="text-xs sm:text-sm text-yellow-100/80 leading-relaxed">
                    Teen Patti has always been a social tradition. Online platforms simulate this experience with player profiles, emojis, chat messages, and interactive private tables.
                  </p>
                </div>
                <div className="bg-[#1b1304] border border-yellow-800/50 p-5 rounded-2xl space-y-2">
                  <h3 className="text-base font-bold text-yellow-300">🎁 Daily Activities &amp; Rewards</h3>
                  <p className="text-xs sm:text-sm text-yellow-100/80 leading-relaxed">
                    Enjoy daily check-ins, mission completions, and promotional spins that keep your practice chip stack consistently replenished without immediate deposits.
                  </p>
                </div>
                <div className="bg-[#1b1304] border border-yellow-800/50 p-5 rounded-2xl space-y-2">
                  <h3 className="text-base font-bold text-yellow-300">⚡ Easy-to-Use Interface</h3>
                  <p className="text-xs sm:text-sm text-yellow-100/80 leading-relaxed">
                    The interface places essential actions—Blind, Chaal, Pack, Show, and balance data—within easy reach, making navigation simple for newcomers.
                  </p>
                </div>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-yellow-400 font-serif">How to Play Teen Patti Gold?</h2>
              <p>
                The gameplay flow is straightforward. Players enter an open table, boot amounts are collected into the central pot, and three cards are dealt face-down to each player.
              </p>
              <p>
                Depending on your approach, you can choose to play <strong>Blind</strong> (wagering before viewing cards at half stake) or view your hand and play <strong>Chaal</strong> (at regular stake). Understanding card hierarchies determines whether to call, raise, or fold.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-yellow-400 font-serif">Download Teen Patti Gold For Android Phone</h2>
              <p>
                Installing the APK file is the usual way to get card apps like this on Android. Download the installation file from the official link on this page.
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-yellow-200/80">
                <li>Verify developer and publisher credentials.</li>
                <li>Inspect requested device permissions (avoid apps requesting contact lists or SMS access).</li>
                <li>Review the platform&apos;s privacy policy and terms of service.</li>
                <li>Ensure the APK package matches file size specifications (~38 MB).</li>
              </ul>
              <div className="bg-red-950/50 border border-red-800/60 p-4 rounded-xl text-xs sm:text-sm text-red-200">
                ⚠️ <strong>Security Note:</strong> Avoid downloading modded APKs that promise unlimited chips or guaranteed hand predictors. These unofficial files pose severe device security risks.
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-yellow-400 font-serif">Login, Game Modes &amp; Rewards</h2>
              <p>
                Players can register using a verified mobile number or guest profile. Beyond classic 3 Patti, Gold platforms frequently introduce exciting table variations including Muflis (Low Hand), AK47 (Jokers), and Hukam.
              </p>
            </section>

          </article>
        )}

        {/* 3. RUMMY CIRCLE ARTICLE */}
        {isRummy && (
          <article className="bg-[#051a12] border border-emerald-500/30 rounded-3xl p-6 sm:p-10 shadow-[0_0_40px_rgba(16,185,129,0.15)] space-y-8 text-emerald-100/90 leading-relaxed text-sm sm:text-base">
            <header className="space-y-3 border-b border-emerald-900/60 pb-6">
              <span className="text-[11px] font-black uppercase tracking-widest text-emerald-400 bg-emerald-950 border border-emerald-500/40 px-3.5 py-1 rounded-full inline-block">
                Exclusive Skill Review &amp; Guide (2026)
              </span>
              <h1 className="text-2xl sm:text-4xl font-black text-emerald-300 leading-tight font-serif tracking-tight">
                Rummy Circle Review 2026: 13-Card Rules and Tournaments
              </h1>
              {hiTwin && (<p className="text-sm text-slate-300">Hindi में पढ़ें:{" "}<Link href={`/games/${hiTwin}`} hrefLang="hi-IN" className="text-amber-400 underline">इस ऐप की हिंदी गाइड</Link></p>)}
              <p className="text-emerald-200/60 text-xs sm:text-sm">
                Published on September 21, 2026 • 13-Card Strategy • Game of Skill Breakdown
              </p>
            </header>

            <div className="bg-gradient-to-r from-emerald-950/90 to-teal-950/70 border border-emerald-500/40 p-5 rounded-2xl">
              <p className="text-emerald-200 text-xs sm:text-sm font-medium">
                ⚡ <strong>Quick Take:</strong> Rummy Circle is a 13-card Indian Rummy app. Each player arranges 13 cards into valid sequences and sets, including at least one pure sequence, across Points and Pool formats and regular tournaments. Practice tables are the easiest way to learn the rules first.
              </p>
            </div>

            <p>
              In India, card games are much more than a pastime: they are part of our festivals, Diwali parties and family gatherings. As these traditional games moved onto phone screens, two formats became the most popular: the planning-based <strong className="text-emerald-300">13-Card Rummy</strong> and the super-fast <strong className="text-amber-300">Teen Patti (3 Patti)</strong>.
            </p>

            {/* 2 SIDE-BY-SIDE CONTENT BOXES */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 my-6">
              <div className="bg-gradient-to-br from-[#0a291d] to-[#041710] border-2 border-emerald-500/40 rounded-2xl p-6 shadow-lg space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🃏</span>
                  <h2 className="text-lg font-black text-emerald-300 font-serif">13-Card Rule Checklist</h2>
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-emerald-100 font-medium">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 font-black">1.</span>
                    <span><strong>1 Pure Sequence:</strong> At least 3 consecutive cards of the same suit, without a joker.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 font-black">2.</span>
                    <span><strong>Second Sequence:</strong> A second sequence is required: pure, or impure using a joker.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 font-black">3.</span>
                    <span><strong>No Wrong Show:</strong> Declaring without a pure sequence is a wrong show, with a flat 80-point penalty.</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-[#0c241b] to-[#051811] border-2 border-teal-500/40 rounded-2xl p-6 shadow-lg space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">⚡</span>
                  <h3 className="text-lg font-black text-teal-300 font-serif">Quick Speed Comparison</h3>
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-emerald-100 font-medium">
                  <li className="flex items-start gap-2">
                    <span className="text-teal-400 font-black">•</span>
                    <span><strong>Rummy Circle:</strong> 5–15 minutes per deal; rewards planning and memory.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-amber-400 font-black">•</span>
                    <span><strong>Teen Patti Master:</strong> 30-45 second rounds for a quick thrill.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 font-black">•</span>
                    <span><strong>Recommended:</strong> Rummy when you have time, 3 Patti for quick fun.</span>
                  </li>
                </ul>
              </div>
            </div>

            <section className="space-y-3 pt-2">
              <h2 className="text-xl sm:text-2xl font-bold text-emerald-300 font-serif">1. What Is Rummy Circle?</h2>
              <p>
                Rummy Circle is one of India&apos;s best-known online 13-card rummy apps. You play in real time against players from across India, in Points and Pool formats and regular tournaments, and practice tables help you learn the rules first.
              </p>
              <p>
                New to rummy? Read our <Link href="/blog/how-to-play-rummy" className="text-emerald-300 underline font-semibold">how to play rummy</Link> guide, with every 13-card rule and card pictures (also in <Link href="/blog/rummy-kaise-khele" className="text-emerald-300 underline font-semibold">Hindi</Link>).
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-emerald-300 font-serif">2. Skill vs Psychology: Rummy Circle vs Teen Patti Master</h2>
              <div className="overflow-x-auto my-4">
                <table className="w-full text-left border border-emerald-800/80 rounded-2xl overflow-hidden text-xs sm:text-sm">
                  <thead className="bg-[#072418] text-emerald-300 font-bold uppercase">
                    <tr>
                      <th className="p-3">Feature / Parameter</th>
                      <th className="p-3">Rummy Circle (13 Cards)</th>
                      <th className="p-3">Teen Patti Master (3 Cards)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-emerald-900/60 bg-[#04180f]">
                    <tr>
                      <td className="p-3 font-bold text-emerald-400">Number of Cards</td>
                      <td className="p-3 text-emerald-200">13 Cards (2 Decks)</td>
                      <td className="p-3 text-amber-300">3 Cards (1 Deck)</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-emerald-400">Round Time</td>
                      <td className="p-3 text-emerald-200">5 to 15 minutes</td>
                      <td className="p-3 text-amber-300">30 to 60 seconds</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-emerald-400">Gameplay Basis</td>
                      <td className="p-3 text-emerald-200">Planning &amp; Grouping</td>
                      <td className="p-3 text-amber-300">Psychology &amp; Bluffing</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

          </article>
        )}

        {/* 4. JUNGLEE RUMMY ARTICLE */}
        {isJunglee && (
          <article className="space-y-8 text-slate-300 leading-relaxed text-sm sm:text-base">
            <h1 className="text-2xl sm:text-4xl font-black text-cyan-300 leading-tight font-serif tracking-tight">
              Junglee Rummy Guide: 13-Card Rules, Game Modes &amp; Pro Tips
            </h1>
            {hiTwin && (<p className="text-sm text-slate-300">Hindi में पढ़ें:{" "}<Link href={`/games/${hiTwin}`} hrefLang="hi-IN" className="text-amber-400 underline">इस ऐप की हिंदी गाइड</Link></p>)}
            <div className="bg-gradient-to-r from-cyan-950/70 to-slate-900 border border-cyan-500/30 p-5 rounded-2xl">
              <p className="text-cyan-200 text-xs sm:text-sm font-medium">
                ⚡ <strong>Quick Take:</strong> Junglee Rummy combines pure 13-card mathematical sequence building with RNG algorithms, offering practice tables, daily tournaments and smooth transitions for Teen Patti Master enthusiasts.
              </p>
            </div>

            <section className="bg-gradient-to-br from-[#0e1626] to-[#121c30] p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-xl space-y-4">
              <h2 className="text-2xl font-black text-amber-300 border-b border-slate-800 pb-3">
                The Landscape of Real-Money Skill Gaming in India
              </h2>
              <p>
                Digital card gaming in India has entered a remarkable era of convenience, competitive depth, and technical excellence. Modern mobile technologies bring classic 13-card Indian Rummy and fast-paced 3-card table action directly to smartphones.
              </p>
              <p>
                Indian Rummy rewards skill, memory and probability more than luck, and players who stay disciplined improve quickly. India&apos;s 2025 Online Gaming Act restricts online money games, so read our <Link href="/blog/is-teen-patti-master-legal" className="text-amber-400 underline font-semibold">legal guide</Link> before playing for money.
              </p>
            </section>

            <section className="bg-[#0e1626] p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-xl space-y-6">
              <h2 className="text-2xl font-black text-amber-300 border-b border-slate-800 pb-3">
                Exploring Junglee Rummy: The Pinnacle of 13-Card Entertainment
              </h2>
              <p>
                Junglee Rummy replicates authentic Indian Rummy rules, with casual tables, larger prize pools and RNG card dealing.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-[#141f36] p-5 rounded-2xl border border-amber-500/20 space-y-2">
                  <h3 className="font-bold text-amber-400 text-base">Points Rummy</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Fastest format where each point holds a pre-decided cash value. Ideal for quick games and rapid showdowns.
                  </p>
                </div>
                <div className="bg-[#141f36] p-5 rounded-2xl border border-cyan-500/20 space-y-2">
                  <h3 className="font-bold text-cyan-400 text-base">Pool Rummy</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Includes 101 and 201 Pool variants testing endurance and defense. The last surviving competitor takes the prize.
                  </p>
                </div>
                <div className="bg-[#141f36] p-5 rounded-2xl border border-emerald-500/20 space-y-2">
                  <h3 className="font-bold text-emerald-400 text-base">Deals Rummy</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Played for a fixed number of deals. The participant holding the highest chip count at the end wins.
                  </p>
                </div>
              </div>
            </section>

            <section className="bg-gradient-to-r from-[#0e1626] via-[#141d33] to-[#0e1626] p-6 sm:p-8 rounded-3xl border border-indigo-500/30 shadow-xl space-y-5">
              <h2 className="text-2xl font-black text-cyan-300">
                Strategic Differences: Rummy vs. Teen Patti Master
              </h2>
              <div className="space-y-4">
                <div className="bg-[#0a0f1d]/70 p-4 rounded-xl border-l-4 border-amber-400">
                  <h3 className="font-bold text-white text-sm sm:text-base">1. Hand Construction vs. Fixed Ranking</h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                    In 13-card rummy, you actively build sequences and sets from discards and draws. In Teen Patti Master, your 3-card hand remains static, shifting the skill towards psychology, bankroll control, and knowing when to pack.
                  </p>
                </div>
                <div className="bg-[#0a0f1d]/70 p-4 rounded-xl border-l-4 border-cyan-400">
                  <h3 className="font-bold text-white text-sm sm:text-base">2. Time Commitment and Decision Pace</h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                    A rummy deal demands calculated deliberation over multiple turns. In contrast, Teen Patti Master rounds conclude rapidly, requiring sharp instincts and swift table awareness.
                  </p>
                </div>
              </div>
            </section>

            <section className="bg-[#0e1626] p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-xl space-y-4">
              <h2 className="text-2xl font-black text-amber-300 border-b border-slate-800 pb-3">
                Step-by-Step Installation Guide
              </h2>
              <ol className="list-decimal list-inside space-y-3 text-sm sm:text-base text-slate-300">
                <li>Download Junglee Rummy from its developer&apos;s own website or app store. (The button on this page installs Teen Patti Master.)</li>
                <li>Open your device <strong>Settings &gt; Security</strong> and enable <strong>&quot;Install from Unknown Sources&quot;</strong>.</li>
                <li>Locate the file in your downloads folder and tap to complete installation.</li>
                <li>Register using your valid 10-digit mobile number and verify via OTP.</li>
                <li>Claim your welcome reward and begin your preferred practice or cash tables!</li>
              </ol>
            </section>

          </article>
        )}

        {/* 5. POKERSTARS INDIA ARTICLE */}
        {isPoker && (
          <article className="space-y-8 text-slate-300 leading-relaxed text-sm sm:text-base">
            <header className="bg-gradient-to-br from-[#0e1838] via-[#0b132b] to-[#070c1e] border-2 border-indigo-500/40 p-6 sm:p-10 rounded-3xl shadow-[0_0_40px_rgba(99,102,241,0.2)] space-y-4">
              <span className="text-[11px] font-black uppercase tracking-widest text-indigo-300 bg-indigo-950/80 border border-indigo-500/40 px-3.5 py-1 rounded-full inline-block">
                Exclusive Pro Card Sports Review &amp; Strategy Guide
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
                PokerStars India Guide: Texas Hold&apos;em, PLO and Poker Strategy
              </h1>
              {hiTwin && (<p className="text-sm text-slate-300">Hindi में पढ़ें:{" "}<Link href={`/games/${hiTwin}`} hrefLang="hi-IN" className="text-amber-400 underline">इस ऐप की हिंदी गाइड</Link></p>)}
              <p className="text-indigo-200/80 text-xs sm:text-sm">
                Independent Analysis • 12 min read • Texas Hold&apos;em, PLO, Hand Rankings &amp; Fair Play
              </p>
              <div className="bg-[#060a17]/80 border border-indigo-500/30 p-4 rounded-2xl mt-4">
                <p className="text-indigo-200 text-xs sm:text-sm">
                  ⚡ <strong>Quick Take:</strong> Digital card games keep growing in India. For a global card sport built on maths and psychology, PokerStars India leads the way, while <strong className="text-amber-400">Teen Patti Master</strong> is the favourite of lakhs of players for quick decisions and fast-paced tables.
                </p>
              </div>
            </header>

            <section className="bg-gradient-to-br from-[#0c1430] to-[#070c1e] p-6 sm:p-8 rounded-3xl border border-indigo-500/20 shadow-xl space-y-4">
              <h2 className="text-2xl font-black text-indigo-300 border-b border-indigo-900/60 pb-3">
                The Rise of Digital Card Games: What Is PokerStars India?
              </h2>
              <p>
                Not long ago, people played cards with family and friends mainly at Diwali and other big festivals. With the development of modern technology and smartphones, the whole culture of card games has moved online. Indian players mostly enjoy two very different formats: deep, calculated mind games like poker, and fast table excitement like 3 Patti.
              </p>
              <p>
                PokerStars India is the Indian version of the world-renowned brand PokerStars, tailored for Indian players. It is built for Indian players, works in Indian Rupees (INR) and connects with Indian banking channels.
              </p>
              <p>
                Unlike chance-based table games, poker rewards skill. The PokerStars India software is designed to be suitable for both professional grinders as well as new starters wanting to try their luck at micro-stakes or high-roller tables.
              </p>
            </section>

            <section className="bg-gradient-to-r from-[#0a1128] via-[#101a3d] to-[#0a1128] p-6 sm:p-8 rounded-3xl border-2 border-indigo-500/30 shadow-xl space-y-4">
              <h2 className="text-2xl font-black text-cyan-300">
                How PokerStars India and Teen Patti Master Fit Together
              </h2>
              <p>
                In the Indian gaming universe, players are increasingly looking for balance on platforms. On one hand, you have to have the math and patience to win tournaments on PokerStars India, while in contrast, <strong className="text-amber-400">Teen Patti Master</strong> is such a dynamic platform where results of the game come in seconds.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="bg-[#060a17]/90 p-5 rounded-2xl border-l-4 border-indigo-400">
                  <h3 className="font-bold text-white mb-1">Deep Mathematical Strategy</h3>
                  <p className="text-xs text-slate-300">
                    Players who enjoy analytical strategy sharpen their calculation skills on PokerStars India.
                  </p>
                </div>
                <div className="bg-[#060a17]/90 p-5 rounded-2xl border-l-4 border-amber-400">
                  <h3 className="font-bold text-white mb-1">Swift Showdown Excitement</h3>
                  <p className="text-xs text-slate-300">
                    When players want quick entertainment and thrilling tables at small stakes, they shift to <strong className="text-amber-400">Teen Patti Master</strong> and enjoy blind bets, chaal and side shows.
                  </p>
                </div>
              </div>
            </section>

            <section className="bg-[#0a1128] p-6 sm:p-8 rounded-3xl border border-indigo-500/20 shadow-xl space-y-6">
              <h2 className="text-2xl font-black text-indigo-300 border-b border-indigo-900/60 pb-3">
                PokerStars India’s Biggest Highlights &amp; Features
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[#0f1b3d] p-5 rounded-2xl border border-indigo-500/20 space-y-2">
                  <h3 className="font-bold text-white text-base">🛡️ Random Number Generator (RNG)</h3>
                  <p className="text-xs text-slate-300">
                    Fair play keeps the game clean. Cards are shuffled by a Random Number Generator, so every deal is random and unbiased.
                  </p>
                </div>
                <div className="bg-[#0f1b3d] p-5 rounded-2xl border border-indigo-500/20 space-y-2">
                  <h3 className="font-bold text-white text-base">🏆 Mega Daily &amp; Weekend Tournaments</h3>
                  <p className="text-xs text-slate-300">
                    Flagship events on Sundays &amp; freezeout tournaments with lakhs &amp; crores in prize pools on a daily basis.
                  </p>
                </div>
                <div className="bg-[#0f1b3d] p-5 rounded-2xl border border-indigo-500/20 space-y-2">
                  <h3 className="font-bold text-white text-base">⚡ Multi-Tabling Support</h3>
                  <p className="text-xs text-slate-300">
                    You can open up to four tables at a time and thus maximise your hand volume and win rates.
                  </p>
                </div>
                <div className="bg-[#0f1b3d] p-5 rounded-2xl border border-indigo-500/20 space-y-2">
                  <h3 className="font-bold text-white text-base">🤖 Pro Anti-Cheating System</h3>
                  <p className="text-xs text-slate-300">
                    Artificial Intelligence (AI) is watching each player’s betting pattern, so there is no possibility of bot accounts, collusion, or team play.
                  </p>
                </div>
              </div>
            </section>

            <section className="bg-[#0a1128] p-6 sm:p-8 rounded-3xl border border-indigo-500/20 shadow-xl space-y-5">
              <h2 className="text-2xl font-black text-indigo-300 border-b border-indigo-900/60 pb-3">
                The Main Poker Formats on the Platform
              </h2>
              <div className="space-y-3">
                <div className="bg-[#0f1a38] p-4 rounded-xl border border-indigo-500/20">
                  <h3 className="font-bold text-indigo-200">1. No Limit Texas Hold’em (NLHE)</h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1">
                    The most famous poker game in the world. Each player is dealt two private cards (hole cards) and five community cards are dealt on the table. Players bet across four rounds (Pre-flop, Flop, Turn and River).
                  </p>
                </div>
                <div className="bg-[#0f1a38] p-4 rounded-xl border border-indigo-500/20">
                  <h3 className="font-bold text-indigo-200">2. Pot Limit Omaha (PLO)</h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1">
                    The reason for excitement in PLO is that every player has four hole cards. By the rules, you must use exactly two of your four cards and three of the five board cards.
                  </p>
                </div>
                <div className="bg-[#0f1a38] p-4 rounded-xl border border-indigo-500/20">
                  <h3 className="font-bold text-indigo-200">3. Spin &amp; Go’s</h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1">
                    If you want a quick thrill like <strong className="text-amber-400">Teen Patti Master</strong>, Spin &amp; Go is the format for you. It is a 3-player hyper-turbo sit-and-go where the prize pool can multiply from 2x up to 10,000x.
                  </p>
                </div>
              </div>
            </section>

            <section className="bg-[#0a1128] p-6 sm:p-8 rounded-3xl border border-indigo-500/20 shadow-xl space-y-4">
              <h2 className="text-2xl font-black text-indigo-300 border-b border-indigo-900/60 pb-3">
                Poker Hand Rankings: Highest to Lowest
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left border border-indigo-900/80 rounded-2xl overflow-hidden text-xs sm:text-sm">
                  <thead className="bg-[#050a1c] text-indigo-300 font-bold uppercase">
                    <tr>
                      <th className="p-3">Rank</th>
                      <th className="p-3">Hand Combination</th>
                      <th className="p-3">Description</th>
                      <th className="p-3">Example</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-indigo-950 bg-[#080e24]">
                    <tr>
                      <td className="p-3 font-bold text-indigo-400">1</td>
                      <td className="p-3 font-semibold text-white">Royal Flush</td>
                      <td className="p-3 text-slate-400">A-K-Q-J-10 of the same suit</td>
                      <td className="p-3 text-indigo-300">Unbeatable hand</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-indigo-400">2</td>
                      <td className="p-3 font-semibold text-white">Straight Flush</td>
                      <td className="p-3 text-slate-400">Any five consecutive cards of same suit</td>
                      <td className="p-3 text-indigo-300">9-8-7-6-5 of Spades</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-indigo-400">3</td>
                      <td className="p-3 font-semibold text-white">Four of a Kind (Quads)</td>
                      <td className="p-3 text-slate-400">Four cards of identical numerical rank</td>
                      <td className="p-3 text-indigo-300">K-K-K-K-4</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-indigo-400">4</td>
                      <td className="p-3 font-semibold text-white">Full House</td>
                      <td className="p-3 text-slate-400">3 cards of one rank + 2 cards of another</td>
                      <td className="p-3 text-indigo-300">K-K-K-4-4</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-indigo-400">5</td>
                      <td className="p-3 font-semibold text-white">Flush</td>
                      <td className="p-3 text-slate-400">Five cards of the same suit, not in sequence</td>
                      <td className="p-3 text-indigo-300">A-J-8-6-2 of Diamonds</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-indigo-400">6</td>
                      <td className="p-3 font-semibold text-white">Straight</td>
                      <td className="p-3 text-slate-400">Five consecutive cards of mixed suits</td>
                      <td className="p-3 text-indigo-300">10-9-8-7-6</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-indigo-400">7</td>
                      <td className="p-3 font-semibold text-white">Three of a Kind (Set / Trips)</td>
                      <td className="p-3 text-slate-400">Three cards of identical face value</td>
                      <td className="p-3 text-indigo-300">7-7-7-A-3</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-indigo-400">8</td>
                      <td className="p-3 font-semibold text-white">Two Pair</td>
                      <td className="p-3 text-slate-400">Two separate matching pairs</td>
                      <td className="p-3 text-indigo-300">J-J and 5-5</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-indigo-400">9</td>
                      <td className="p-3 font-semibold text-white">One Pair</td>
                      <td className="p-3 text-slate-400">Two cards of identical rank</td>
                      <td className="p-3 text-indigo-300">10-10-K-8-3</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-indigo-400">10</td>
                      <td className="p-3 font-semibold text-white">High Card</td>
                      <td className="p-3 text-slate-400">No combination completed, highest card wins</td>
                      <td className="p-3 text-indigo-300">A-Q-9-5-2</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="bg-gradient-to-br from-[#0c1430] to-[#070c1e] p-6 sm:p-8 rounded-3xl border border-indigo-500/20 shadow-xl space-y-4">
              <h2 className="text-2xl font-black text-indigo-300 border-b border-indigo-900/60 pb-3">
                Winning Strategies To Win on PokerStars India
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-slate-300">
                <li><strong className="text-white">Use Your Position:</strong> The Button and Cutoff are the strongest seats in poker, because you act after seeing what everyone else has done.</li>
                <li><strong className="text-white">Bankroll Discipline:</strong> Never sit at one table with your whole balance. Strong players in <strong className="text-amber-400">Teen Patti Master</strong> and poker put only 2% to 5% of their balance into any single game.</li>
                <li><strong className="text-white">Stay Calm (Tilt Control):</strong> Bad beats are part of every card game. Instead of making big bets out of frustration, stay calm and stick to your strategy.</li>
                <li><strong className="text-white">Know Your Pot Odds:</strong> Before you call, check how big the pot is. Weighing risk against reward helps you avoid unnecessary losses.</li>
              </ul>
            </section>

            <section className="bg-[#0a1128] p-6 sm:p-8 rounded-3xl border border-indigo-500/20 shadow-xl space-y-4">
              <h2 className="text-2xl font-black text-indigo-300 border-b border-indigo-900/60 pb-3">
                How to Install an App on an Android Phone?
              </h2>
              <ol className="list-decimal list-inside space-y-2 text-slate-300">
                <li>Download PokerStars India from its developer&apos;s own website or app store. (The button on this page installs Teen Patti Master.)</li>
                <li>Go to mobile settings and enable the <strong>&quot;Install from Unknown Sources&quot;</strong> permission.</li>
                <li>Locate the APK file in your Downloads folder and proceed with the installation.</li>
                <li>Register your mobile number, enter OTP and setup your profile.</li>
                <li>KYC identity verification is done to enter real-money tournaments.</li>
              </ol>
            </section>

          </article>
        )}

        {/* 6. WINZO GAMES ARTICLE */}
        {isWinzo && (
          <article className="space-y-8 text-orange-100/90 leading-relaxed text-sm sm:text-base">
            <header className="bg-gradient-to-br from-[#33140c] via-[#220c07] to-[#140603] border-2 border-orange-500/40 p-6 sm:p-10 rounded-3xl shadow-[0_0_40px_rgba(249,115,22,0.25)] space-y-4">
              <span className="text-[11px] font-black uppercase tracking-widest text-orange-300 bg-orange-950/80 border border-orange-500/40 px-3.5 py-1 rounded-full inline-block">
                Exclusive Multi-Gaming Review &amp; Master Strategy (2027)
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight font-serif">
                WinZO Games Guide: Teen Patti, Ludo &amp; 100+ Game Formats Explained
              </h1>
              {hiTwin && (<p className="text-sm text-slate-300">Hindi में पढ़ें:{" "}<Link href={`/games/${hiTwin}`} hrefLang="hi-IN" className="text-amber-400 underline">इस ऐप की हिंदी गाइड</Link></p>)}
              <p className="text-orange-200/80 text-xs sm:text-sm">
                Independent Analysis • 14 min read • Ludo, Carrom, Cricket &amp; 100+ Skill Battles
              </p>
              <div className="bg-[#120503]/80 border border-orange-500/30 p-4 rounded-2xl mt-4">
                <p className="text-orange-200 text-xs sm:text-sm">
                  ⚡ <strong>Quick Take:</strong> Digital gaming keeps growing across India, and players love apps that put many games in one place. If you already enjoy <strong className="text-amber-400">Teen Patti Master</strong> and want to show your skills in 100+ other games too, WinZO Games is a great platform to try!
                </p>
              </div>
            </header>

            <section className="bg-gradient-to-br from-[#240e09] to-[#140704] p-6 sm:p-8 rounded-3xl border border-orange-500/20 shadow-xl space-y-4">
              <h2 className="text-2xl font-black text-orange-300 border-b border-orange-900/60 pb-3">
                How do WinZO Games work?
              </h2>
              <p>
                WinZO Games is an all-in-one social gaming application where 100+ games are available on one platform. Normally you would need a separate app for each game, but inside WinZO you can play Carrom, Ludo, Bubble Shooter, Fruit Samurai and card games from one dashboard.
              </p>
              <p>
                The platform focuses on micro-contests and matches that last 2 to 3 minutes. Here the game has no time limit so you can play fast battles in your free time while travelling. Before starting the game on platform, live real players are connected by the match making system with the opponents in which no bot accounts are found at all.
              </p>
            </section>

            <section className="bg-gradient-to-r from-[#1f0b07] via-[#2d110b] to-[#1f0b07] p-6 sm:p-8 rounded-3xl border-2 border-orange-500/30 shadow-xl space-y-4">
              <h2 className="text-2xl font-black text-amber-300">
                WinZO Games Ane Teen Patti Master Vache Na Bandh
              </h2>
              <p>
                <strong className="text-amber-400">Teen Patti Master</strong> has lakhs of players in India&apos;s card gaming community. On Teen Patti Master, you learn blind betting, table reading and psychological risk management, all of which come in very handy in the fast paced contests of WinZO Games.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="bg-[#120503]/90 p-5 rounded-2xl border-l-4 border-amber-400">
                  <h3 className="font-bold text-white mb-1">Premier 3-Card Mastery</h3>
                  <p className="text-xs text-orange-200">
                    The Ghanaian players come to <strong className="text-amber-400">Teen Patti Master</strong> for the time of their lives with the full 3-card table excitement and VIP cash rooms.
                  </p>
                </div>
                <div className="bg-[#120503]/90 p-5 rounded-2xl border-l-4 border-orange-500">
                  <h3 className="font-bold text-white mb-1">Casual Puzzles &amp; Board Variety</h3>
                  <p className="text-xs text-orange-200">
                    For little change, second side, they shift to WinZO Games and make real cash on casual puzzles or board challenges; refreshing variety. Combination player on the Banne platform has the best experience of both card games and casual arcade games.
                  </p>
                </div>
              </div>
            </section>

            <section className="bg-[#210c08] p-6 sm:p-8 rounded-3xl border border-orange-500/20 shadow-xl space-y-6">
              <h2 className="text-2xl font-black text-orange-300 border-b border-orange-900/60 pb-3">
                WinZO Games Key Features
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[#2d120c] p-5 rounded-2xl border border-orange-500/20 space-y-2">
                  <h3 className="font-bold text-white text-base">🎮 100+ Games in One App</h3>
                  <p className="text-xs text-orange-200">
                    You don’t have to fill your mobile storage for different games. All these games come to you in a single light APK.
                  </p>
                </div>
                <div className="bg-[#2d120c] p-5 rounded-2xl border border-orange-500/20 space-y-2">
                  <h3 className="font-bold text-white text-base">👥 Real Players</h3>
                  <p className="text-xs text-orange-200">
                    Smart matchmaking pairs you with real players of a similar skill level.
                  </p>
                </div>
                <div className="bg-[#2d120c] p-5 rounded-2xl border border-orange-500/20 space-y-2">
                  <h3 className="font-bold text-white text-base">⚡ Easy UPI Withdrawals</h3>
                  <p className="text-xs text-orange-200">
                    Winnings can be withdrawn quickly through UPI (PhonePe, Google Pay, Paytm) and net banking.
                  </p>
                </div>
                <div className="bg-[#2d120c] p-5 rounded-2xl border border-orange-500/20 space-y-2">
                  <h3 className="font-bold text-white text-base">🛡️ RNG System</h3>
                  <p className="text-xs text-orange-200">
                    A Random Number Generator (RNG) engine keeps game outcomes fair and unbiased.
                  </p>
                </div>
                <div className="bg-[#2d120c] p-5 rounded-2xl border border-orange-500/20 space-y-2">
                  <h3 className="font-bold text-white text-base">📱 Low Data &amp; Low Battery Usage</h3>
                  <p className="text-xs text-orange-200">
                    The app has a lite design, so it runs smoothly without lag even on 3G/4G networks in smaller towns.
                  </p>
                </div>
                <div className="bg-[#2d120c] p-5 rounded-2xl border border-orange-500/20 space-y-2">
                  <h3 className="font-bold text-white text-base">🌐 Supports 12+ Languages</h3>
                  <p className="text-xs text-orange-200">
                    Gujarati, Hindi, English, Marathi, Bengali and other regional languages completely supported.
                  </p>
                </div>
              </div>
            </section>

            <section className="bg-[#210c08] p-6 sm:p-8 rounded-3xl border border-orange-500/20 shadow-xl space-y-5">
              <h2 className="text-2xl font-black text-orange-300 border-b border-orange-900/60 pb-3">
                Top Games Category to Play For WinZO
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#2b110b] p-4 rounded-xl border border-orange-500/20">
                  <h3 className="font-bold text-amber-300">1. Traditional Indian Board Games</h3>
                  <p className="text-xs text-orange-200 mt-1">
                    <strong>WinZO Ludo:</strong> The traditional ludo board has a different time and score based system, where the points are calculated for each move.<br />
                    <strong>Carrom Freestyle:</strong> It has real life carrom board like dynamic physics and striker controls.<br />
                    <strong>Snakes &amp; Ladders:</strong> A short board game where smart planning helps you reach the top first.
                  </p>
                </div>
                <div className="bg-[#2b110b] p-4 rounded-xl border border-orange-500/20">
                  <h3 className="font-bold text-amber-300">2. Fast Casual &amp; Arcade Games</h3>
                  <p className="text-xs text-orange-200 mt-1">
                    <strong>Metro Surfer:</strong> An endless runner where quick reflexes help you collect coins and dodge obstacles.<br />
                    <strong>Fruit Samurai:</strong> Lightning-fast game where flying fruits ne slice kari ne maximum points banavvani.<br />
                    <strong>Bubble Shooter:</strong> Colour matching puzzle game is best for improving mind concentration.<br />
                    <strong>Knife Up:</strong> Target is arcade game focused on hitting the chhari and has perfect timing.
                  </p>
                </div>
                <div className="bg-[#2b110b] p-4 rounded-xl border border-orange-500/20">
                  <h3 className="font-bold text-amber-300">3. Fast Table Formats &amp; Card Games</h3>
                  <p className="text-xs text-orange-200 mt-1">
                    <strong>Points &amp; Pool Rummy:</strong> Game with 13 cards to form pure sequence and valid sets.<br />
                    <strong>Call Break:</strong> This is a strategic 4-player card game where bidding and working out how many tricks to take are key factors.<br />
                    <strong>Teen Patti Actions:</strong> If you want to play a classic cards format like <strong className="text-amber-400">Teen Patti Master</strong>, small table battles are also available here.
                  </p>
                </div>
                <div className="bg-[#2b110b] p-4 rounded-xl border border-orange-500/20">
                  <h3 className="font-bold text-amber-300">4. Esports &amp; Sports Simulations</h3>
                  <p className="text-xs text-orange-200 mt-1">
                    <strong>Cricket Gunda:</strong> Live cricket battle based on Timing and perfect shot selection.<br />
                    <strong>Archery &amp; Penalty Shootout:</strong> Make scoring sports games by analysing trajectory, wind flow and aim.
                  </p>
                </div>
              </div>
            </section>

            <section className="bg-gradient-to-br from-[#240e09] to-[#140704] p-6 sm:p-8 rounded-3xl border border-orange-500/20 shadow-xl space-y-4">
              <h2 className="text-2xl font-black text-orange-300 border-b border-orange-900/60 pb-3">
                GAME MODES KEVI RITE SPARDHA KARVI?
              </h2>
              <div className="space-y-3">
                <div className="bg-[#1a0805] p-4 rounded-xl border-l-4 border-orange-500">
                  <h3 className="font-bold text-white">WinZO Baazi (Battle Mode)</h3>
                  <p className="text-xs text-orange-200">Pick your favourite game, select entry fee, and start playing live 1-on-1 clash with other players.</p>
                </div>
                <div className="bg-[#1a0805] p-4 rounded-xl border-l-4 border-amber-500">
                  <h3 className="font-bold text-white">WinZO World War</h3>
                  <p className="text-xs text-orange-200">A team battle format where players combine their scores and the team shares the prize.</p>
                </div>
                <div className="bg-[#1a0805] p-4 rounded-xl border-l-4 border-red-500">
                  <h3 className="font-bold text-white">Mega Tournaments &amp; Free Practice Rooms</h3>
                  <p className="text-xs text-orange-200">Daily tournaments where thousands of players compete for the top ranks and big prize pools. With simulated chips, new players can learn the rules and physics of the game without any risk at all.</p>
                </div>
              </div>
            </section>

            <section className="bg-[#210c08] p-6 sm:p-8 rounded-3xl border border-orange-500/20 shadow-xl space-y-4">
              <h2 className="text-2xl font-black text-orange-300 border-b border-orange-900/60 pb-3">
                How to Download the WinZO Games APK
              </h2>
              <p className="text-xs text-orange-200">Follow these simple steps to download and install the app:</p>
              <ol className="list-decimal list-inside space-y-2 text-orange-200 text-xs sm:text-sm">
                <li>Download WinZO Games from its developer&apos;s own website or app store. (The button on this page installs Teen Patti Master.)</li>
                <li>Your browser may show a <strong>&quot;File might be harmful&quot;</strong> warning; tap <strong>Download Anyway</strong>.</li>
                <li>Open Phone <strong>Settings &gt; Security</strong> and turn on the permission of <strong>&quot;Install Unknown Apps&quot;</strong>.</li>
                <li>Open the APK file from your Downloads folder and tap Install.</li>
                <li>Open the app, choose your language and enter your 10-digit mobile number.</li>
                <li>Verify the OTP, claim your welcome bonus chips and enter the game lobby!</li>
              </ol>
            </section>

            <section className="bg-gradient-to-br from-[#240e09] to-[#140704] p-6 sm:p-8 rounded-3xl border border-orange-500/20 shadow-xl space-y-4">
              <h2 className="text-2xl font-black text-orange-300 border-b border-orange-900/60 pb-3">
                Tips to Win on WinZO
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-orange-200 text-xs sm:text-sm">
                <li><strong className="text-white">Specialise First:</strong> Don&apos;t jump into all 100+ games at once; master 2 or 3 games (like Ludo or Carrom) first.</li>
                <li><strong className="text-white">Learn the Scoring Rules:</strong> Winning alone doesn&apos;t decide your score; watch the bonus multipliers and manage your time.</li>
                <li><strong className="text-white">Bankroll Discipline:</strong> <strong className="text-amber-400">Teen Patti Master</strong> players know this rule well: use only 2% to 5% of your balance in each match.</li>
                <li><strong className="text-white">Practise on Free Tables:</strong> Play a free round first to get used to the touch controls and timing.</li>
              </ul>
            </section>

            <section className="bg-gradient-to-br from-[#240e09] to-[#140704] p-6 sm:p-8 rounded-3xl border border-orange-500/20 shadow-xl space-y-4">
              <h2 className="text-2xl font-black text-orange-300 border-b border-orange-900/60 pb-3">
                Legal Status and Fair Play
              </h2>
              <p className="text-xs sm:text-sm text-orange-200">
                WinZO games reward skill, strategy and quick thinking. According to the app, transactions use SSL encryption and KYC verification is required, and players must be 18 or older. India&apos;s 2025 Online Gaming Act restricts online money games, so read our <Link href="/blog/is-teen-patti-master-legal" className="text-amber-400 underline font-semibold">legal guide</Link> before playing for money.
              </p>
            </section>

          </article>
        )}

        {/* 7. TEEN PATTI STAR ARTICLE */}
        {isStar && (
          <article className="space-y-8 text-purple-100/90 leading-relaxed text-sm sm:text-base">
            <header className="bg-gradient-to-br from-[#2a0e44] via-[#1a082c] to-[#0e0419] border-2 border-fuchsia-500/40 p-6 sm:p-10 rounded-3xl shadow-[0_0_40px_rgba(217,70,239,0.25)] space-y-4">
              <span className="text-[11px] font-black uppercase tracking-widest text-fuchsia-300 bg-fuchsia-950/80 border border-fuchsia-500/40 px-3.5 py-1 rounded-full inline-block">
                Exclusive VIP Lounge &amp; Card Mastery Guide (2026 Edition)
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight font-serif">
                Teen Patti Star Review: VIP Tables, Free Chips and Card Strategy
              </h1>
              {hiTwin && (<p className="text-sm text-slate-300">Hindi में पढ़ें:{" "}<Link href={`/games/${hiTwin}`} hrefLang="hi-IN" className="text-amber-400 underline">इस ऐप की हिंदी गाइड</Link></p>)}
              <p className="text-fuchsia-200/80 text-xs sm:text-sm">
                Independent Analysis • 15 min read • Hand Rankings, Muflis, AK47 &amp; Daily Rewards
              </p>
              <div className="bg-[#120421]/90 border border-fuchsia-500/30 p-4 rounded-2xl mt-4">
                <p className="text-fuchsia-200 text-xs sm:text-sm">
                  ⚡ <strong>Quick Take:</strong> Online card gaming in India has transformed into an elite competitive sport. If you enjoy classic gaming on <strong className="text-amber-400">Teen Patti Master</strong> and desire high-stakes VIP lounges, rapid table matchmaking, and hourly chip rewards, <strong>Teen Patti Star</strong> is your ultimate premier destination!
                </p>
              </div>
            </header>

            <section className="bg-gradient-to-br from-[#1d0a30] to-[#0f041a] p-6 sm:p-8 rounded-3xl border border-fuchsia-500/20 shadow-xl space-y-4">
              <h2 className="text-2xl font-black text-fuchsia-300 border-b border-purple-900/60 pb-3">
                What is Teen Patti Star?
              </h2>
              <p>
                Teen Patti Star is a newer, real-time multiplayer mobile card gaming platform engineered specifically for Android devices. Grounded in the classic principles of traditional Indian Teen Patti (often called &quot;Flash&quot; or &quot;3 Patti&quot;), the application digitizes the tension, bluffing dynamics, and strategic depth of physical felt tables into a smooth handheld experience.
              </p>
              <p>
                A critical design challenge in mobile gaming involves balancing rich graphical fidelity with system performance. While many apps suffer from bloated file sizes and intrusive ads, Teen Patti Star operates on a lightweight 42 MB installation footprint. This helps with faster loading, zero battery drain, and flawless matchmaking against human competitors without bots.
              </p>
            </section>

            <section className="bg-gradient-to-r from-[#1b082e] via-[#260c3f] to-[#1b082e] p-6 sm:p-8 rounded-3xl border-2 border-fuchsia-500/30 shadow-xl space-y-4">
              <h2 className="text-2xl font-black text-amber-300">
                The Strategic Synergy: Teen Patti Star &amp; Teen Patti Master
              </h2>
              <p>
                Dedicated card enthusiasts rarely limit themselves to a single application. Instead, seasoned card players strategically balance their table time between complementary apps. The relationship between <strong>Teen Patti Star</strong> and <strong className="text-amber-400">Teen Patti Master</strong> illustrates this multi-platform synergy perfectly:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="bg-[#120421]/90 p-5 rounded-2xl border-l-4 border-amber-400">
                  <h3 className="font-bold text-white mb-1">Teen Patti Master (Macro Tournaments)</h3>
                  <p className="text-xs text-purple-200">
                    Offers massive community tournaments, long-form multi-table matches, broad casual lobbies, and foundational bankroll discipline.
                  </p>
                </div>
                <div className="bg-[#120421]/90 p-5 rounded-2xl border-l-4 border-fuchsia-500">
                  <h3 className="font-bold text-white mb-1">Teen Patti Star (VIP &amp; Speed Showdowns)</h3>
                  <p className="text-xs text-purple-200">
                    Focuses on high-stakes VIP lounges, rapid matchmaking, hourly free chip refills, and private customised rooms.
                  </p>
                </div>
              </div>
            </section>

            <section className="bg-[#190829] p-6 sm:p-8 rounded-3xl border border-fuchsia-500/20 shadow-xl space-y-6">
              <h2 className="text-2xl font-black text-fuchsia-300 border-b border-purple-900/60 pb-3">
                Key Design Highlights of Teen Patti Star
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[#240c3b] p-5 rounded-2xl border border-fuchsia-500/20 space-y-2">
                  <h3 className="font-bold text-white text-base">👑 Exclusive VIP Lounge</h3>
                  <p className="text-xs text-purple-200">
                    High-stakes tables with custom boot entries, premium table animations, and expedited single-round cashout limits.
                  </p>
                </div>
                <div className="bg-[#240c3b] p-5 rounded-2xl border border-fuchsia-500/20 space-y-2">
                  <h3 className="font-bold text-white text-base">🎁 Hourly Free Chips &amp; Spins</h3>
                  <p className="text-xs text-purple-200">
                    Never run out of table balance with recurring hourly chip drops, daily login streaks, and high-multiplier prize wheels.
                  </p>
                </div>
                <div className="bg-[#240c3b] p-5 rounded-2xl border border-fuchsia-500/20 space-y-2">
                  <h3 className="font-bold text-white text-base">🛡️ RNG Fair Play</h3>
                  <p className="text-xs text-purple-200">
                    Cards are dealt by a Random Number Generator, so every shuffle is independent of the one before it.
                  </p>
                </div>
                <div className="bg-[#240c3b] p-5 rounded-2xl border border-fuchsia-500/20 space-y-2">
                  <h3 className="font-bold text-white text-base">⚡ Instant Direct Banking Pipelines</h3>
                  <p className="text-xs text-purple-200">
                    Liquidate winnings directly into verified Indian bank accounts or UPI IDs (PhonePe, Google Pay, Paytm) within 5 to 15 minutes.
                  </p>
                </div>
              </div>
            </section>

            <section className="bg-[#190829] p-6 sm:p-8 rounded-3xl border border-fuchsia-500/20 shadow-xl space-y-4">
              <h2 className="text-2xl font-black text-fuchsia-300 border-b border-purple-900/60 pb-3">
                Core Game Variations Available in the Lobby
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left border border-fuchsia-900/80 rounded-2xl overflow-hidden text-xs sm:text-sm">
                  <thead className="bg-[#120421] text-fuchsia-300 font-bold uppercase">
                    <tr>
                      <th className="p-3">Variant</th>
                      <th className="p-3">Core Rule Mechanic</th>
                      <th className="p-3">Winning Strategy</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-purple-950 bg-[#160626]">
                    <tr>
                      <td className="p-3 font-bold text-fuchsia-400">Classic 3 Patti</td>
                      <td className="p-3 text-white">Standard 3-card poker with blind &amp; seen rounds</td>
                      <td className="p-3 text-purple-200">Tight play, bluffing in late position</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-fuchsia-400">Muflis (Low Hand)</td>
                      <td className="p-3 text-white">Inverted rankings; lowest card combination wins</td>
                      <td className="p-3 text-purple-200">Bet aggressively with 2-3-5, fold high pairs</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-fuchsia-400">AK47</td>
                      <td className="p-3 text-white">All Aces, Kings, 4s, and 7s act as Wild Jokers</td>
                      <td className="p-3 text-purple-200">High-risk, build Pure Sequences and Trios</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-fuchsia-400">Hukam</td>
                      <td className="p-3 text-white">Dealer flips one center card; matching ranks are wild</td>
                      <td className="p-3 text-purple-200">Fast probability recalculation based on table card</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="bg-[#190829] p-6 sm:p-8 rounded-3xl border border-fuchsia-500/20 shadow-xl space-y-4">
              <h2 className="text-2xl font-black text-fuchsia-300 border-b border-purple-900/60 pb-3">
                3-Card Hand Rankings (Highest to Lowest)
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left border border-fuchsia-900/80 rounded-2xl overflow-hidden text-xs sm:text-sm">
                  <thead className="bg-[#120421] text-fuchsia-300 font-bold uppercase">
                    <tr>
                      <th className="p-3">Rank</th>
                      <th className="p-3">Hand Combination</th>
                      <th className="p-3">Structural Definition</th>
                      <th className="p-3">Strongest Example</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-purple-950 bg-[#160626]">
                    <tr>
                      <td className="p-3 font-bold text-fuchsia-400">1</td>
                      <td className="p-3 font-semibold text-white">Trail / Trio / Set</td>
                      <td className="p-3 text-purple-200">Three cards of identical numerical rank</td>
                      <td className="p-3 text-fuchsia-300">A-A-A (Down to 2-2-2)</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-fuchsia-400">2</td>
                      <td className="p-3 font-semibold text-white">Pure Sequence</td>
                      <td className="p-3 text-purple-200">Three consecutive cards of the same suit</td>
                      <td className="p-3 text-fuchsia-300">A-2-3 or A-K-Q of Hearts</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-fuchsia-400">3</td>
                      <td className="p-3 font-semibold text-white">Run / Sequence</td>
                      <td className="p-3 text-purple-200">Three consecutive cards of mixed suits</td>
                      <td className="p-3 text-fuchsia-300">9♠ - 8♦ - 7♥</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-fuchsia-400">4</td>
                      <td className="p-3 font-semibold text-white">Color / Flush</td>
                      <td className="p-3 text-purple-200">Three non-consecutive cards of same suit</td>
                      <td className="p-3 text-fuchsia-300">K♦ - 9♦ - 4♦</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-fuchsia-400">5</td>
                      <td className="p-3 font-semibold text-white">Pair</td>
                      <td className="p-3 text-purple-200">Two matching ranks with an unmatched kicker</td>
                      <td className="p-3 text-fuchsia-300">J-J-5</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-fuchsia-400">6</td>
                      <td className="p-3 font-semibold text-white">High Card</td>
                      <td className="p-3 text-purple-200">Unmatched, non-consecutive cards</td>
                      <td className="p-3 text-fuchsia-300">A-10-4 (Mixed suits)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="bg-[#190829] p-6 sm:p-8 rounded-3xl border border-fuchsia-500/20 shadow-xl space-y-4">
              <h2 className="text-2xl font-black text-fuchsia-300 border-b border-purple-900/60 pb-3">
                How to Download &amp; Install Teen Patti Star APK
              </h2>
              <ol className="list-decimal list-inside space-y-2 text-purple-200 text-xs sm:text-sm">
                <li>Download Teen Patti Star from its developer&apos;s own website or app store. (The button on this page installs Teen Patti Master.)</li>
                <li>When prompted with <strong>&quot;File might be harmful&quot;</strong>, tap <strong>Download Anyway</strong>.</li>
                <li>Go to phone <strong>Settings &gt; Security</strong> and toggle ON <strong>&quot;Install Unknown Apps&quot;</strong>.</li>
                <li>Locate the downloaded 42 MB APK in your Downloads folder and tap <strong>Install</strong>.</li>
                <li>Launch the app, enter your 10-digit mobile number, verify via OTP, and collect your instant free chips!</li>
              </ol>
            </section>

            <section className="bg-gradient-to-br from-[#1d0a30] to-[#0f041a] p-6 sm:p-8 rounded-3xl border border-fuchsia-500/20 shadow-xl space-y-4">
              <h2 className="text-2xl font-black text-fuchsia-300 border-b border-purple-900/60 pb-3">
                Advanced Winning Strategies: Elevate Your Table Edge
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-purple-200 text-xs sm:text-sm">
                <li><strong className="text-white">Master the Strategic Blind:</strong> Blind bets cost half the stake of Seen players. Use blind turns to build psychological pressure and force weak hands out.</li>
                <li><strong className="text-white">Avoid the Medium Pair Trap:</strong> In 6-player tables, medium pairs (like 6-6-J) often lose against sequences and flushes. Fold early against aggressive re-raises.</li>
                <li><strong className="text-white">Sideshow Optimization:</strong> When holding a moderate sequence, request a sideshow with the previous seen player to eliminate intermediate competition without inflating the main pot.</li>
                <li><strong className="text-white">The 3% to 5% Bankroll Rule:</strong> Just as seasoned pros manage their bankrolls on <strong className="text-amber-400">Teen Patti Master</strong>, never risk more than 3% to 5% of your total balance on a single table session.</li>
              </ul>
            </section>

          </article>
        )}

        {/* 8. YONO GAMES ARTICLE */}
        {isYono && (
          <article className="space-y-8 text-emerald-100/90 leading-relaxed text-sm sm:text-base">
            <header className="bg-gradient-to-br from-[#063318] via-[#042411] to-[#02150a] border-2 border-emerald-400/50 p-6 sm:p-10 rounded-3xl shadow-[0_0_40px_rgba(16,185,129,0.3)] space-y-4">
              <span className="text-[11px] font-black uppercase tracking-widest text-emerald-300 bg-emerald-950/80 border border-emerald-400/40 px-3.5 py-1 rounded-full inline-block">
                Casino, Slots &amp; Card Hub (2026 Guide)
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight font-serif">
                Yono Games Review: Casino Slots, Jackpots &amp; Teen Patti Tables Explained
              </h1>
              {hiTwin && (<p className="text-sm text-slate-300">Hindi में पढ़ें:{" "}<Link href={`/games/${hiTwin}`} hrefLang="hi-IN" className="text-amber-400 underline">इस ऐप की हिंदी गाइड</Link></p>)}
              <p className="text-emerald-300/80 text-xs sm:text-sm">
                Independent Analysis • 12 min read • Jackpot Slots, Roulette &amp; Fair Play
              </p>
              <div className="bg-[#031c0e]/90 border border-emerald-400/40 p-4 rounded-2xl mt-4">
                <p className="text-emerald-200 text-xs sm:text-sm">
                  ⚡ <strong>Quick Take:</strong> For players who enjoy casino-style games and jackpots, <strong>Yono Games</strong> has become one of India&apos;s most popular platforms. If you have learned table discipline on <strong className="text-amber-400">Teen Patti Master</strong>, you will enjoy Yono Games&apos; jackpot slots and lively roulette tables!
                </p>
              </div>
            </header>

            <section className="bg-gradient-to-br from-[#052814] to-[#02150a] p-6 sm:p-8 rounded-3xl border border-emerald-500/20 shadow-xl space-y-4">
              <h2 className="text-2xl font-black text-emerald-300 border-b border-emerald-800/60 pb-3">
                What is Yono Games and How Does It Operate?
              </h2>
              <p>
                Yono Games is an all-in-one digital casino and arcade gaming app engineered specifically for Indian smartphone enthusiasts. Bringing the electrifying atmosphere of international casino floors straight to mobile screens, the platform combines high-volatility slot machines, wheel spinners, arcade prediction contests, and classic Indian card games into a unified, secure dashboard.
              </p>
              <p>
                The platform is renowned for its lightweight 58 MB design, delivering smooth spinning reels, high-definition audio-visual effects, and quick, reliable transactions. Unlike generic casual applications loaded with third-party ads, Yono Games keeps the experience clean and smooth from lobby to table.
              </p>
            </section>

            <section className="bg-gradient-to-r from-[#042110] via-[#07361a] to-[#042110] p-6 sm:p-8 rounded-3xl border-2 border-emerald-400/40 shadow-xl space-y-4">
              <h2 className="text-2xl font-black text-amber-300">
                The Winning Connection: Yono Games &amp; Teen Patti Master
              </h2>
              <p>
                In India&apos;s evolving online gaming scene, smart players maintain strategic balance across specialized apps. While <strong className="text-amber-400">Teen Patti Master</strong> serves as the premier hub for pure three-card strategy, calculated bluffing, and tournament grinds, <strong>Yono Games</strong> provides the ultimate adrenaline shift with high-multiplier jackpots and lightning-fast casino games:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="bg-[#031a0d]/90 p-5 rounded-2xl border-l-4 border-amber-400">
                  <h3 className="font-bold text-white mb-1">Teen Patti Master (Table Strategy)</h3>
                  <p className="text-xs text-emerald-200">
                    Teaches essential card reading, blind risk control, table psychology, and bankroll discipline across multi-player tables.
                  </p>
                </div>
                <div className="bg-[#031a0d]/90 p-5 rounded-2xl border-l-4 border-emerald-400">
                  <h3 className="font-bold text-white mb-1">Yono Games (Jackpot Acceleration)</h3>
                  <p className="text-xs text-emerald-200">
                    Provides massive payout multipliers, lucky wheel spins, progressive slots, and instant sub-minute cashout cycles.
                  </p>
                </div>
              </div>
            </section>

            <section className="bg-[#031d0f] p-6 sm:p-8 rounded-3xl border border-emerald-500/20 shadow-xl space-y-6">
              <h2 className="text-2xl font-black text-emerald-300 border-b border-emerald-800/60 pb-3">
                Key Features of Yono Games
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[#083319] p-5 rounded-2xl border border-emerald-500/20 space-y-2">
                  <h3 className="font-bold text-white text-base">🎰 Massive Progressive Slots</h3>
                  <p className="text-xs text-emerald-200">
                    Enjoy high RTP (Return to Player) themed slots featuring mega multipliers, scatter bonuses, and free spin triggers.
                  </p>
                </div>
                <div className="bg-[#083319] p-5 rounded-2xl border border-emerald-500/20 space-y-2">
                  <h3 className="font-bold text-white text-base">🎁 Instant Sign-up &amp; Daily Rewards</h3>
                  <p className="text-xs text-emerald-200">
                    Claim instant promotional credits upon mobile binding, alongside daily login mystery chests and spin wheels.
                  </p>
                </div>
                <div className="bg-[#083319] p-5 rounded-2xl border border-emerald-500/20 space-y-2">
                  <h3 className="font-bold text-white text-base">🛡️ RNG Transparency</h3>
                  <p className="text-xs text-emerald-200">
                    All reels, roulette stops, and card deals are dictated by Random Number Generators ensuring fair gameplay.
                  </p>
                </div>
                <div className="bg-[#083319] p-5 rounded-2xl border border-emerald-500/20 space-y-2">
                  <h3 className="font-bold text-white text-base">⚡ Fast UPI Cashout Channels</h3>
                  <p className="text-xs text-emerald-200">
                    Withdraw winnings directly via UPI (Google Pay, PhonePe, Paytm) or IMPS bank transfer within minutes after KYC.
                  </p>
                </div>
              </div>
            </section>

            <section className="bg-[#031d0f] p-6 sm:p-8 rounded-3xl border border-emerald-500/20 shadow-xl space-y-4">
              <h2 className="text-2xl font-black text-emerald-300 border-b border-emerald-800/60 pb-3">
                Popular Game Categories on Yono Games
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left border border-emerald-800/80 rounded-2xl overflow-hidden text-xs sm:text-sm">
                  <thead className="bg-[#02150a] text-emerald-300 font-bold uppercase">
                    <tr>
                      <th className="p-3">Category</th>
                      <th className="p-3">Top Titles</th>
                      <th className="p-3">Core Attraction</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-emerald-900/60 bg-[#062413]">
                    <tr>
                      <td className="p-3 font-bold text-emerald-400">Jackpot Slots</td>
                      <td className="p-3 text-white">777 Vegas, Fortune Tiger, Dragon Gold</td>
                      <td className="p-3 text-emerald-200">Wild multipliers, bonus re-spins</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-emerald-400">Casino Tables</td>
                      <td className="p-3 text-white">European Roulette, Baccarat, Andar Bahar</td>
                      <td className="p-3 text-emerald-200">Real-time betting grid, statistics tracking</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-emerald-400">Card Skill Games</td>
                      <td className="p-3 text-white">Teen Patti, Points Rummy</td>
                      <td className="p-3 text-emerald-200">Fast action inspired by <strong className="text-amber-400">Teen Patti Master</strong></td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-emerald-400">Arcade Challenges</td>
                      <td className="p-3 text-white">Mines, Crash, Aviator Style</td>
                      <td className="p-3 text-emerald-200">High-intensity cashout timing decisions</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="bg-[#031d0f] p-6 sm:p-8 rounded-3xl border border-emerald-500/20 shadow-xl space-y-4">
              <h2 className="text-2xl font-black text-emerald-300 border-b border-emerald-800/60 pb-3">
                How to Download &amp; Install Yono Games APK
              </h2>
              <ol className="list-decimal list-inside space-y-2 text-emerald-200 text-xs sm:text-sm">
                <li>Download Yono Games from its developer&apos;s own website or app store. (The button on this page installs Teen Patti Master.)</li>
                <li>If prompted with <strong>&quot;File might be harmful&quot;</strong>, tap <strong>Download Anyway</strong>.</li>
                <li>Go to phone <strong>Settings &gt; Security</strong> and enable <strong>&quot;Install Unknown Apps&quot;</strong>.</li>
                <li>Locate the 58 MB installer in your Downloads folder and tap <strong>Install</strong>.</li>
                <li>Launch the app, register with your 10-digit mobile number, verify via OTP, and collect your welcome chips!</li>
              </ol>
            </section>

            <section className="bg-gradient-to-br from-[#052814] to-[#02150a] p-6 sm:p-8 rounded-3xl border border-emerald-500/20 shadow-xl space-y-4">
              <h2 className="text-2xl font-black text-emerald-300 border-b border-emerald-800/60 pb-3">
                Pro Strategies: Maximizing Payouts on Yono Games
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-emerald-200 text-xs sm:text-sm">
                <li><strong className="text-white">Strict 3% Bankroll Allocation:</strong> Never stake excessive capital on single slot spins or roulette cycles. Limit bets to 2% to 3% of your balance, just like disciplined players on <strong className="text-amber-400">Teen Patti Master</strong>.</li>
                <li><strong className="text-white">Study RTP Percentages:</strong> Choose slot games with proven high RTP ratings (&gt;96%) to ensure long-term balance sustainability.</li>
                <li><strong className="text-white">Leverage Practice Tokens:</strong> Familiarize yourself with paylines, wild symbols, and scatter triggers using demo credits before playing cash tables.</li>
                <li><strong className="text-white">Lock Profits Early:</strong> Once your session yields a 40% to 50% gain, initiate a withdrawal directly to your bank account to secure your profits.</li>
              </ul>
            </section>

          </article>
        )}

        {/* 9. TEEN PATTI MASTER OLD VERSION ARTICLE */}

        {/* Extra how-to guide for game pages that were short (content/gameGuides.ts) */}
        {GAME_GUIDES[slug] && (
          <section className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-6 text-slate-200">
            {GAME_GUIDES[slug].map((g) => (
              <div key={g.h} className="space-y-3">
                <h2 className="text-xl sm:text-2xl font-bold text-white">{g.h}</h2>
                {g.p?.map((t) => (
                  <p key={t} className="leading-relaxed">{t}</p>
                ))}
                {g.steps && (
                  <ol className="list-decimal pl-6 space-y-2">
                    {g.steps.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ol>
                )}
                {g.list && (
                  <ul className="space-y-2">
                    {g.list.map((i) => (
                      <li key={i.term}>
                        <strong className="text-amber-300">{i.term}:</strong> {i.text}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </section>
        )}

        {/* FAQ section + FAQPage schema, both from content/gameFaqs.ts so they always match */}
        {GAME_FAQS[slug] && (
          <section aria-labelledby="game-faq" className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4 text-white">
            <h2 id="game-faq" className="text-xl sm:text-2xl font-bold">{game.name}: Frequently Asked Questions</h2>
            <div className="space-y-3">
              {GAME_FAQS[slug].map((f) => (
                <details key={f.q} className="group bg-slate-950/60 border border-slate-800 rounded-xl">
                  <summary className="p-4 font-semibold cursor-pointer list-none flex justify-between items-center gap-3">
                    <span>{f.q}</span>
                    <span className="text-amber-400 text-xl group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="px-4 pb-4 text-sm text-slate-300 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: GAME_FAQS[slug].map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
                }),
              }}
            />
          </section>
        )}

        {/* Article schema + links to the other app pages and key guides (game pages used to be link dead-ends) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Article",
              headline: `${game.name} Guide`,
              description: game.description,
              url: `${SITE_URL}/games/${slug}`,
              mainEntityOfPage: `${SITE_URL}/games/${slug}`,
              image: `${SITE_URL}${game.icon}`,
              dateModified: PAGE_DATES["/games"] ?? LAST_REVIEWED,
              author: personSchema(AUTHOR),
              reviewedBy: personSchema(REVIEWER),
              publisher: publisherRef,
            }),
          }}
        />
        <nav aria-label="Other app guides" className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4 text-white">
          <h2 className="text-lg font-bold">Other App Guides</h2>
          <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm">
            {Object.entries(gamesData)
              .filter(([s]) => s !== slug)
              .map(([s, g]) => (
                <li key={s}>
                  <Link href={`/games/${s}`} className="text-amber-300 hover:text-amber-200 hover:underline">{g.name}</Link>
                </li>
              ))}
          </ul>
          <p className="text-sm text-slate-400">
            Before installing any app, read{" "}
            <Link href="/blog/teen-patti-master-apk-download" className="text-amber-400 hover:underline">how to tell a safe APK from a fake</Link>,{" "}
            <Link href="/blog/teen-patti-master-download-guide" className="text-amber-400 hover:underline">install fixes</Link> and the{" "}
            <Link href="/blog/teen-patti-master-game" className="text-amber-400 hover:underline">Teen Patti rules</Link>. All guides:{" "}
            <Link href="/blog" className="text-amber-400 hover:underline">Teen Patti Master Guides</Link>.
          </p>
        </nav>

      </div>
    </div>
  );
}