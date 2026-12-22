import Image from "next/image";
import Link from "next/link";
import { SOCIAL_LINKS } from "../siteTeam";

export default function Footer() {

  return (
    <>
      <footer className="border-t border-emerald-950 bg-[#040807] text-stone-300 font-sans mt-20">
        <div className="max-w-6xl mx-auto px-6 pt-14 pb-12 grid grid-cols-1 md:grid-cols-5 gap-10">
          
          {/* Column 1 & 2: Brand Identity & Manifesto */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 relative rounded-lg overflow-hidden border border-amber-400/40">
                <Image 
                  src="/teen-patti-master.webp" 
                  alt="Techtonis logo" 
                  fill 
                  sizes="36px"
                  className="object-cover" 
                />
              </div>
              <span className="text-2xl font-black text-amber-400 tracking-wide font-serif">
                Techtonis <span className="text-emerald-400 text-lg">♠</span>
              </span>
            </div>

            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed pr-2">
              An independent guide to Indian card games: Teen Patti Master rules, hand rankings, safe APK installation, bonuses and responsible play. We are not the app publisher.
            </p>

            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-xl bg-stone-900/90 border border-stone-800 hover:border-amber-400/50 hover:text-white transition"
            >
              📥 Teen Patti Master APK Download Guide
            </Link>

            {SOCIAL_LINKS.length > 0 && (
              <p className="text-xs text-stone-400">
                Follow us:{" "}
                {SOCIAL_LINKS.map((l, i) => (
                  <span key={l.url}>
                    {i > 0 && " · "}
                    <a href={l.url} target="_blank" rel="me noopener" className="font-semibold underline hover:text-amber-400 transition">{l.name}</a>
                  </span>
                ))}
              </p>
            )}
          </div>

          {/* Column 3: Game Directories */}
          <div>
            <h3 className="text-white font-extrabold text-xs uppercase tracking-widest mb-4 border-l-2 border-emerald-500 pl-2">
              GAMES
            </h3>
            <ul className="space-y-2.5 text-xs text-stone-400 font-medium">
              <li><Link href="/" className="hover:text-amber-400 transition">Teen Patti</Link></li>
              <li><Link href="/games/rummy-circle" className="hover:text-amber-400 transition">Rummy</Link></li>
              <li><Link href="/games/yono-games" className="hover:text-amber-400 transition">Yono</Link></li>
              <li><Link href="/games/teen-patti-gold" className="hover:text-amber-400 transition">Teen Patti Gold</Link></li>
              <li><Link href="/games/winzo-games" className="hover:text-amber-400 transition">WinZO Games</Link></li>
            </ul>
          </div>

          {/* Column 4: Learning & Strategy */}
          <div>
            <h3 className="text-white font-extrabold text-xs uppercase tracking-widest mb-4 border-l-2 border-emerald-500 pl-2">
              LEARN
            </h3>
            <ul className="space-y-2.5 text-xs text-stone-400 font-medium">
              <li><Link href="/blog" className="hover:text-amber-400 transition">All Guides</Link></li>
              <li><Link href="/blog/card-games-list" className="hover:text-amber-400 transition">Game Rules: All Card Games</Link></li>
              <li><Link href="/hi" prefetch={false} hrefLang="hi-IN" className="hover:text-amber-400 transition">टीन पट्टी मास्टर (हिंदी)</Link></li>
              <li><Link href="/blog/teen-patti-master-kaise-khele" className="hover:text-amber-400 transition">Teen Patti Kaise Khele (हिंदी)</Link></li>
              <li><Link href="/blog/teen-patti-master-game" className="hover:text-amber-400 transition">Hand Rankings &amp; Rules</Link></li>
              <li><Link href="/tools/teen-patti-calculator" className="hover:text-amber-400 transition">Odds Calculator (free)</Link></li>
              <li><Link href="/tools/teen-patti-variation-odds" className="hover:text-amber-400 transition">Variation Odds (AK47, Joker, 4 Card)</Link></li>
              <li><Link href="/tools/hand-rankings-chart" className="hover:text-amber-400 transition">Hand Rankings Chart</Link></li>
              <li><Link href="/blog/teen-patti-variations" className="hover:text-amber-400 transition">Muflis, AK47 &amp; Joker Rules</Link></li>
              <li><Link href="/blog/how-to-play-rummy" className="hover:text-amber-400 transition">Rummy Rules</Link></li>
              <li><Link href="/blog/teen-patti-master-vs-rummy" className="hover:text-amber-400 transition">Rummy Sequences</Link></li>
              <li><Link href="/blog/teen-patti-master-offline" className="hover:text-amber-400 transition">Offline Practice</Link></li>
              <li><Link href="/blog/teen-patti-master-loss-recover" className="hover:text-amber-400 transition">Bankroll Rules</Link></li>
            </ul>
          </div>

          {/* Column 5: Trust, Safety & Site */}
          <div>
            <h3 className="text-white font-extrabold text-xs uppercase tracking-widest mb-4 border-l-2 border-emerald-500 pl-2">
              SITE
            </h3>
            <ul className="space-y-2.5 text-xs text-stone-400 font-medium">
              <li><Link href="/about" className="hover:text-amber-400 transition">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-amber-400 transition">Contact Us</Link></li>
              <li><Link href="/responsible-gaming" className="hover:text-amber-400 transition">Responsible Gaming</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-amber-400 transition">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-amber-400 transition">Terms of Use</Link></li>
              <li><Link href="/disclaimer" className="hover:text-amber-400 transition">Disclaimer</Link></li>
              <li><Link href="/blog/teen-patti-master-customer-care" className="hover:text-amber-400 transition">Customer Care</Link></li>
              <li><Link href="/#faq" className="hover:text-amber-400 transition">Help &amp; FAQ</Link></li>
            </ul>
          </div>

        </div>

        {/* Card Suit Symbols Watermark & Strict Legal Advisory */}
        <div className="border-t border-emerald-950/60 bg-[#020504] py-8 text-stone-400 text-xs px-6">
          <div className="max-w-6xl mx-auto space-y-4 text-center sm:text-left">
            
            <div className="flex justify-center sm:justify-start gap-4 text-emerald-600/50 text-sm tracking-widest select-none">
              <span>♠</span>
              <span>♥</span>
              <span>♦</span>
              <span>♣</span>
            </div>

            <p className="leading-relaxed text-[11px] text-stone-400">
              <strong className="text-amber-400 font-semibold">18+ only.</strong> Techtonis provides information and guides about card games. India&apos;s 2025 Online Gaming Act bans online money games and their advertising — check the current law before playing for money. Play for entertainment only and never to make money or recover losses.
            </p>

            <div className="flex flex-col sm:flex-row justify-between items-center pt-2 border-t border-stone-900 text-[11px] text-stone-400 gap-2">
              <p>© {new Date().getFullYear()} Techtonis. All rights reserved.</p>
              <p className="text-stone-400">Independent guide • Not affiliated with any game publisher</p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}