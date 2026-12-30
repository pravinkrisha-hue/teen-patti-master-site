import Link from "next/link";
import { HINDI_SLUGS, blogTitle } from "@/content/blogs/blogMeta";

// Homepage link hub for the rules, rummy and Hindi guides plus the free tools, so the strongest page on the site
// links straight to every newer guide.
const RULES = ["teen-patti-variations", "muflis-teen-patti", "ak47-teen-patti", "joker-teen-patti", "999-teen-patti", "teen-patti-best-of-four", "teen-patti-sequence-list-english", "teen-patti-terms", "teen-patti-side-show", "teen-patti-blind-vs-seen", "teen-patti-bluffing-tips", "teen-patti-faceoff-potluck-revolving-joker"];
const RUMMY = ["how-to-play-rummy", "pure-sequence-rummy", "pool-rummy", "how-to-win-rummy", "points-rummy", "deals-rummy", "rummy-joker-rules", "rummy-points-calculation", "rummy-terms"];
const OTHER_GAMES = ["card-games-list", "call-break-rules", "29-card-game-rules", "court-piece-rules", "mendicot-rules", "seep-card-game-rules", "hazari-card-game-rules", "bluff-card-game-rules", "3-2-5-card-game-rules", "28-card-game-rules", "bhabhi-card-game-rules", "card-games-for-2-players", "playing-cards-names", "andar-bahar-rules", "how-to-play-poker", "ludo-rules"];
const TOOLS = [
  { href: "/tools/teen-patti-calculator", title: "Teen Patti Odds Calculator", text: "Pick 3 cards and see your hand, your chance to win and how it ranks among all 22,100 hands." },
  { href: "/tools/hand-rankings-chart", title: "Hand Rankings Chart", text: "All six hands from Trail to High Card with odds. Free to share and embed." },
  { href: "/tools/teen-patti-variation-odds", title: "Variation Odds", text: "Counted hand odds for popular Teen Patti variations, with a free data download." },
];

function LinkList({ slugs }: { slugs: string[] }) {
  return (
    <ul className="space-y-2 text-sm">
      {slugs.map((s) => (
        <li key={s}>
          <Link href={`/blog/${s}`} className="text-amber-300 hover:text-amber-200 hover:underline">
            {blogTitle(s)}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function MoreGuides() {
  const hindi = [...HINDI_SLUGS];
  return (
    <section id="more-guides" className="max-w-6xl mx-auto px-6 py-12 border-t border-slate-800/80 space-y-10">
      <div className="grid gap-6 md:grid-cols-3">
        {TOOLS.map((t) => (
          <Link
            key={t.href}
            href={t.href}
            className="block bg-gradient-to-br from-emerald-950/80 to-slate-900 border border-emerald-800/60 hover:border-amber-400 rounded-2xl p-6 transition"
          >
            <span className="text-[11px] font-black uppercase tracking-widest text-emerald-300">Free tool</span>
            <h2 className="text-xl font-extrabold text-white mt-1">{t.title} →</h2>
            <p className="text-sm text-slate-300 mt-2">{t.text}</p>
          </Link>
        ))}
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        <div className="space-y-3">
          <h2 className="text-xl font-bold text-amber-300">Teen Patti rules &amp; variations</h2>
          <LinkList slugs={RULES} />
        </div>
        <div className="space-y-3">
          <h2 className="text-xl font-bold text-amber-300">Rummy rules &amp; tips</h2>
          <LinkList slugs={RUMMY} />
        </div>
        <div className="space-y-3">
          <h2 className="text-xl font-bold text-amber-300">Other card games &amp; Ludo</h2>
          <LinkList slugs={OTHER_GAMES} />
        </div>
      </div>

      <div className="space-y-3" lang="hi">
        <h2 className="text-xl font-bold text-amber-300">हिंदी गाइड</h2>
        <p className="text-sm flex flex-wrap gap-x-4 gap-y-1">
          <Link href="/tools/teen-patti-calculator-hindi" hrefLang="hi-IN" className="text-amber-300 hover:underline">Odds calculator (हिंदी)</Link>
          <Link href="/tools/hand-rankings-chart-hindi" hrefLang="hi-IN" className="text-amber-300 hover:underline">हाथों का chart (हिंदी)</Link>
          <Link href="/games/teen-patti-master-hindi" hrefLang="hi-IN" className="text-amber-300 hover:underline">Teen Patti Master review (हिंदी)</Link>
        </p>
        <ul className="flex flex-wrap gap-2 text-sm">
          {hindi.map((s) => (
            <li key={s}>
              <Link
                href={`/blog/${s}`}
                hrefLang="hi-IN"
                className="inline-block bg-slate-900 border border-slate-800 hover:border-amber-400 rounded-full px-3 py-1.5 text-slate-200 hover:text-white"
              >
                {blogTitle(s).replace(/\s*\((हिंदी|हिंदी गाइड)\)\s*$/, "")}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
