import Image from "next/image";
import Link from "next/link";
import GameSearchGrid, { type GameCard } from "./components/GameSearchGrid";
import { DOWNLOAD_URL } from "./components/DownloadBar";
import { organizationSchema } from "./siteTeam";

// Server component: only the game search box ships JavaScript (see GameSearchGrid).
export default function Home() {
  const games: GameCard[] = [
    {
      id: 1,
      slug: 'teen-patti-master',
      name: 'Teen Patti Master',
      category: 'Teen Patti',
      icon: '/teen-patti-master.webp',
      description: "3 Patti card app with Blind and Chaal tables, variations and private rooms. Our guide covers rules, APK checks and the 2025 legal position."
    },
    {
      id: 2,
      slug: 'teen-patti-gold',
      name: 'Teen Patti Gold',
      category: 'Teen Patti Gold',
      icon: '/teen-patti-gold.webp',
      description: "Long-running Teen Patti app with private tables and a gold theme. Our guide covers its versions, rules and safety checks."
    },
    {
      id: 3,
      slug: 'rummy-circle',
      name: 'Rummy Circle',
      category: 'Rummy',
      icon: '/rummy-cirkal.webp',
      description: "13-card Indian Rummy app. Our guide covers Points, Pool and Deals rules and how the 2025 law affects cash play."
    },
    {
      id: 4,
      slug: 'junglee-rummy',
      name: 'Junglee Rummy',
      category: 'Junglee Rummy',
      icon: '/junglee-rummy.webp',
      description: "13-card Rummy platform. Our guide covers its game formats, account safety and what changed under the 2025 law."
    },
    {
      id: 5,
      slug: 'poker-stars-india',
      name: 'Poker Stars India',
      category: 'Poker',
      icon: '/poker-stars.webp',
      description: "Texas Hold'em and Omaha poker app. Our guide covers game formats, hand rankings and the legal position in India."
    },
    {
      id: 6,
      slug: 'winzo-games',
      name: 'WinZO Games',
      category: 'WINZO Game',
      icon: '/winzo-game.webp',
      description: "Multi-game app with Ludo, Carrom, card and casual games. Our guide covers what is inside and what changed after 2025."
    },
    {
      id: 7,
      slug: 'teen-patti-star',
      name: 'Teen Patti Star',
      category: 'Teen Patti Star',
      icon: '/teen-patti-star.webp',
      description: "Teen Patti app with VIP tables and daily free chips. Our guide compares it with Teen Patti Master and covers safety checks."
    },
    {
      id: 8,
      slug: 'yono-games',
      name: 'Yono Games',
      category: 'YONO Game',
      icon: '/yono-game.webp',
      description: "App with slots, roulette and card games. Our guide explains how its games work and the risks of chance-based money games."
    },
    {
      id: 9,
      slug: 'teen-patti-old-version',
      name: 'Teen Patti Old Version',
      category: 'Teen Patti Old',
      icon: '/teen-patti-master-old-version.webp',
      description: "Why players look for older Teen Patti builds, the risks of installing an old APK, and how to update safely."
    }
  ];

  const seoBlogPosts = [
    {
      id: 107,
      slug: 'is-teen-patti-master-legal',
      title: 'Is Teen Patti Master Legal in India?',
      category: 'LEGAL',
      symbol: '⚖️',
      readTime: '5 min read',
      excerpt: 'What the 2025 Online Gaming Act bans, what it means for players, and ways to enjoy Teen Patti legally.',
      cardBg: 'bg-red-50 hover:bg-red-100/90 border-red-300',
      badgeBg: 'bg-red-600 text-white',
      titleColor: 'text-red-950'
    },
    {
      id: 108,
      slug: 'teen-patti-vs-poker',
      title: 'Teen Patti vs Poker: Key Differences',
      category: 'COMPARISON',
      symbol: '♠️',
      readTime: '6 min read',
      excerpt: 'Three cards vs five, why a sequence beats a colour, and Blind betting explained.',
      cardBg: 'bg-slate-50 hover:bg-slate-100/90 border-slate-300',
      badgeBg: 'bg-slate-600 text-white',
      titleColor: 'text-slate-950'
    },
    {
      id: 109,
      slug: 'teen-patti-history',
      title: 'History of Teen Patti',
      category: 'CULTURE',
      symbol: '📜',
      readTime: '6 min read',
      excerpt: 'From Three Card Brag to Diwali tables and apps — where Teen Patti really comes from.',
      cardBg: 'bg-orange-50 hover:bg-orange-100/90 border-orange-300',
      badgeBg: 'bg-orange-600 text-white',
      titleColor: 'text-orange-950'
    },
    {
      id: 110,
      slug: 'teen-patti-probability',
      title: 'Teen Patti Probability & Odds',
      category: 'MATHS',
      symbol: '📊',
      readTime: '6 min read',
      excerpt: 'Exact odds of every hand out of 22,100 — and why a sequence beats a colour.',
      cardBg: 'bg-cyan-50 hover:bg-cyan-100/90 border-cyan-300',
      badgeBg: 'bg-cyan-600 text-white',
      titleColor: 'text-cyan-950'
    },
    {
      id: 111,
      slug: 'teen-patti-ghar-par-kaise-khele',
      title: 'Ghar Par Teen Patti Kaise Khele? (दिवाली)',
      category: 'हिंदी गाइड',
      symbol: '🪔',
      readTime: '6 min read',
      excerpt: 'परिवार के साथ बिना पैसे के — पॉइंट, चिप्स या तीलियों से पूरी बाज़ी कैसे सेट करें।',
      cardBg: 'bg-yellow-50 hover:bg-yellow-100/90 border-yellow-300',
      badgeBg: 'bg-yellow-600 text-white',
      titleColor: 'text-yellow-950'
    },
    {
      id: 100,
      slug: 'teen-patti-master-kaise-khele',
      title: 'Teen Patti Master Kaise Khele? (हिंदी गाइड)',
      category: 'हिंदी गाइड',
      symbol: '🃏',
      readTime: '6 min read',
      excerpt: 'आसान हिंदी में सीखें: boot, Blind और Chaal, Side Show, Show और पत्तों की पूरी रैंकिंग।',
      cardBg: 'bg-orange-50 hover:bg-orange-100/90 border-orange-300',
      badgeBg: 'bg-orange-600 text-white',
      titleColor: 'text-orange-950'
    },
    {
      id: 101,
      slug: 'teen-patti-master-withdrawal',
      title: 'Teen Patti Master Withdrawal Guide',
      category: 'MONEY',
      symbol: '💸',
      readTime: '7 min read',
      excerpt: 'UPI and bank withdrawal steps, KYC, bonus vs withdrawable balance, and fixes for pending or failed payouts.',
      cardBg: 'bg-teal-50 hover:bg-teal-100/90 border-teal-300',
      badgeBg: 'bg-teal-600 text-white',
      titleColor: 'text-teal-950'
    },
    {
      id: 102,
      slug: 'teen-patti-master-login',
      title: 'Teen Patti Master Login Problem? Fixes',
      category: 'LOGIN HELP',
      symbol: '🔐',
      readTime: '7 min read',
      excerpt: 'OTP not coming, stuck loading screen, blocked account or lost guest ID — find your fix in minutes.',
      cardBg: 'bg-sky-50 hover:bg-sky-100/90 border-sky-300',
      badgeBg: 'bg-sky-600 text-white',
      titleColor: 'text-sky-950'
    },
    {
      id: 103,
      slug: 'teen-patti-sequence-list',
      title: 'Teen Patti Sequence List (हिंदी)',
      category: 'हिंदी गाइड',
      symbol: '🃏',
      readTime: '7 min read',
      excerpt: 'ट्रेल से हाई कार्ड तक हर हाथ की रैंकिंग, पूरी सीक्वेंस लिस्ट और बराबरी के नियम।',
      cardBg: 'bg-rose-50 hover:bg-rose-100/90 border-rose-300',
      badgeBg: 'bg-rose-600 text-white',
      titleColor: 'text-rose-950'
    },
    {
      id: 104,
      slug: 'teen-patti-kaise-jeete',
      title: 'Teen Patti Kaise Jeete? 7 असली टिप्स',
      category: 'हिंदी गाइड',
      symbol: '🏆',
      readTime: '6 min read',
      excerpt: 'कब Pack करें, Blind का सही इस्तेमाल, Side Show और पैसे पर काबू — बिना झूठे वादों के।',
      cardBg: 'bg-amber-50 hover:bg-amber-100/90 border-amber-300',
      badgeBg: 'bg-amber-600 text-white',
      titleColor: 'text-amber-950'
    },
    {
      id: 105,
      slug: 'teen-patti-variations',
      title: 'Teen Patti Variations: Muflis, AK47, Joker',
      category: 'RULES',
      symbol: '🎴',
      readTime: '6 min read',
      excerpt: 'How Muflis, AK47, Joker and 4 Card tables change which hands win.',
      cardBg: 'bg-violet-50 hover:bg-violet-100/90 border-violet-300',
      badgeBg: 'bg-violet-600 text-white',
      titleColor: 'text-violet-950'
    },
    {
      id: 106,
      slug: 'teen-patti-master-vs-teen-patti-star',
      title: 'Teen Patti Master vs Teen Patti Star',
      category: 'COMPARISON',
      symbol: '⚖️',
      readTime: '6 min read',
      excerpt: 'Game modes, free chips vs real money, bonus conditions and safety compared honestly.',
      cardBg: 'bg-lime-50 hover:bg-lime-100/90 border-lime-300',
      badgeBg: 'bg-lime-600 text-white',
      titleColor: 'text-lime-950'
    },
    {
      id: 1,
      slug: 'teen-patti-master-apk-download',
      title: 'Teen Patti Master APK: Safe or Fake?',
      category: 'SAFETY CHECK',
      symbol: '🛡️',
      readTime: '7 min read',
      excerpt: '6 checks to tell the real app from a fake copy, the red flags of payment scams, and how to keep your UPI money safe.',
      cardBg: 'bg-emerald-50 hover:bg-emerald-100/90 border-emerald-300',
      badgeBg: 'bg-emerald-600 text-white',
      titleColor: 'text-emerald-950'
    },
    {
      id: 2,
      slug: 'teen-patti-master-51-bonus',
      title: 'Teen Patti Master ₹51 Bonus Claim Guide',
      category: 'FREE BONUS',
      symbol: '💵',
      readTime: '4 min read',
      excerpt: 'Step-by-step guide to claiming your ₹51 instant mobile sign-up bonus without any deposit.',
      cardBg: 'bg-lime-50 hover:bg-lime-100/90 border-lime-300',
      badgeBg: 'bg-lime-600 text-white',
      titleColor: 'text-lime-950'
    },
    {
      id: 3,
      slug: 'teen-patti-master-offline',
      title: 'Teen Patti Master Offline: Play Game Without Internet',
      category: 'OFFLINE MODE',
      symbol: '📶',
      readTime: '5 min read',
      excerpt: 'Learn how to play Teen Patti Master offline with AI practice bots when you have no mobile internet connection.',
      cardBg: 'bg-teal-50 hover:bg-teal-100/90 border-teal-300',
      badgeBg: 'bg-teal-600 text-white',
      titleColor: 'text-teal-950'
    },
    {
      id: 5,
      slug: 'teen-patti-master-update-kaise-kare',
      title: 'Teen Patti Master Update Kaise Kare? (हिंदी)',
      category: 'UPDATE 2027',
      symbol: '🔄',
      readTime: '7 min read',
      excerpt: 'पुराना वर्ज़न बिना बैलेंस खोए अपडेट करने के 3 तरीके, 2027 फेक APK से बचाव और अपडेट के बाद की समस्याओं का हल।',
      cardBg: 'bg-purple-50 hover:bg-purple-100/90 border-purple-300',
      badgeBg: 'bg-purple-600 text-white',
      titleColor: 'text-purple-950'
    },
    {
      id: 6,
      slug: 'teen-patti-master-real-cash-game',
      title: 'Teen Patti Master Real Cash Game',
      category: 'REAL MONEY',
      symbol: '💰',
      readTime: '6 min read',
      excerpt: 'Essential tips and rules for playing real cash games responsibly. Win real prizes with tested smart moves.',
      cardBg: 'bg-amber-50 hover:bg-amber-100/90 border-amber-300',
      badgeBg: 'bg-amber-600 text-white',
      titleColor: 'text-amber-950'
    },
    {
      id: 8,
      slug: 'teen-patti-master-customer-care',
      title: 'Teen Patti Master Customer Care',
      category: '24/7 SUPPORT',
      symbol: '🎧',
      readTime: '3 min read',
      excerpt: 'Need instant support for withdrawals or game errors? Access the verified WhatsApp and helpline support channels.',
      cardBg: 'bg-cyan-50 hover:bg-cyan-100/90 border-cyan-300',
      badgeBg: 'bg-cyan-700 text-white',
      titleColor: 'text-cyan-950'
    },
    {
      id: 9,
      slug: 'teen-patti-master-casino',
      title: 'Teen Patti Master Casino Games',
      category: 'CASINO LOBBY',
      symbol: '🎰',
      readTime: '5 min read',
      excerpt: 'Explore all popular casino slots, lucky roulette, dragon vs tiger, and live cards inside the Master app.',
      cardBg: 'bg-orange-50 hover:bg-orange-100/90 border-orange-300',
      badgeBg: 'bg-orange-600 text-white',
      titleColor: 'text-orange-950'
    },
    {
      id: 11,
      slug: 'teen-patti-master-online',
      title: 'Teen Patti Master Online Table Play',
      category: 'LIVE TABLES',
      symbol: '🌐',
      readTime: '5 min read',
      excerpt: 'How to enter live multiplayer tables, choose the right boot value, and play against real verified players without bot interruptions.',
      cardBg: 'bg-sky-50 hover:bg-sky-100/90 border-sky-300',
      badgeBg: 'bg-sky-700 text-white',
      titleColor: 'text-sky-950'
    },
    {
      id: 12,
      slug: 'teen-patti-master-game',
      title: 'Teen Patti Master Game Overview',
      category: 'CORE RULES',
      symbol: '🃏',
      readTime: '4 min read',
      excerpt: 'A beginner-friendly breakdown of 3-card poker rules, standard blind rounds, pot limitations, and when to request a show.',
      cardBg: 'bg-amber-50 hover:bg-amber-100/90 border-amber-300',
      badgeBg: 'bg-amber-700 text-white',
      titleColor: 'text-amber-950'
    },
    {
      id: 13,
      slug: 'teen-patti-master-download-guide',
      title: 'Teen Patti Master App Not Installed? Fixes',
      category: 'INSTALL HELP',
      symbol: '🛠️',
      readTime: '7 min read',
      excerpt: 'Fix every install error: App not installed, package invalid, parse error, unknown apps blocked, Play Protect and low storage.',
      cardBg: 'bg-indigo-50 hover:bg-indigo-100/90 border-indigo-300',
      badgeBg: 'bg-indigo-700 text-white',
      titleColor: 'text-indigo-950'
    },
    {
      id: 14,
      slug: 'teen-patti-master-old-vs-new',
      title: 'Teen Patti Master Old vs New Version',
      category: 'COMPARISON',
      symbol: '⚖',
      readTime: '6 min read',
      excerpt: 'Which version suits your phone better? We compare battery consumption, table responsiveness, and payment gateway stability.',
      cardBg: 'bg-violet-50 hover:bg-violet-100/90 border-violet-300',
      badgeBg: 'bg-violet-700 text-white',
      titleColor: 'text-violet-950'
    },
    {
      id: 15,
      slug: 'teen-patti-master-vs-gold',
      title: 'Teen Patti Master vs Teen Patti Gold',
      category: 'SHOWDOWN',
      symbol: '🏆',
      readTime: '5 min read',
      excerpt: 'Comparing the two giants of Indian card games: analyze bonus frequencies, private room perks, and daily chip rewards.',
      cardBg: 'bg-yellow-50 hover:bg-yellow-100/90 border-yellow-400',
      badgeBg: 'bg-yellow-700 text-white',
      titleColor: 'text-yellow-950'
    },
    {
      id: 17,
      slug: 'teen-patti-master-secrets',
      title: 'Teen Patti Master Pro Secrets',
      category: 'TIPS & TRICKS',
      symbol: '🗝️',
      readTime: '6 min read',
      excerpt: 'Master the art of folding bad hands early, bluffing conservatively on blind turns, and spotting aggressive table patterns.',
      cardBg: 'bg-purple-50 hover:bg-purple-100/90 border-purple-300',
      badgeBg: 'bg-purple-700 text-white',
      titleColor: 'text-purple-950'
    },
    {
      id: 18,
      slug: 'teen-patti-master-loss-recover',
      title: 'Teen Patti Master Loss Recovery Strategy',
      category: 'BANKROLL DISCIPLINE',
      symbol: '🛡️',
      readTime: '5 min read',
      excerpt: 'A practical, disciplined approach to protecting your wallet balance, avoiding revenge playing, and resetting your gaming mindset.',
      cardBg: 'bg-rose-50 hover:bg-rose-100/90 border-rose-300',
      badgeBg: 'bg-rose-700 text-white',
      titleColor: 'text-rose-950'
    },
    {
      id: 19,
      slug: 'teen-patti-master-faq',
      title: 'Teen Patti Master FAQ',
      category: 'FACT CHECK',
      symbol: '🔍',
      readTime: '4 min read',
      excerpt: 'Busting common internet myths about win predictors, bot rooms, withdrawal verification, and genuine RNG mechanics.',
      cardBg: 'bg-cyan-50 hover:bg-cyan-100/90 border-cyan-300',
      badgeBg: 'bg-cyan-700 text-white',
      titleColor: 'text-cyan-950'
    },
    {
      id: 20,
      slug: 'teen-patti-master-welcome-bonus',
      title: 'Teen Patti Master Welcome Bonus Guide',
      category: 'FREE REWARDS',
      symbol: '🎁',
      readTime: '4 min read',
      excerpt: 'Claim sign-up rewards, free spin wheels, daily check-in coins, and milestone cashback directly in your registered account.',
      cardBg: 'bg-pink-50 hover:bg-pink-100/90 border-pink-300',
      badgeBg: 'bg-pink-700 text-white',
      titleColor: 'text-pink-950'
    },
    {
      id: 21,
      slug: 'teen-patti-master-explained',
      title: 'Teen Patti Master Explained Completely',
      category: 'DETAILED LOOK',
      symbol: '📖',
      readTime: '6 min read',
      excerpt: 'From card sequence hierarchies to VIP loyalty levels, understand every single feature available inside the lobby.',
      cardBg: 'bg-slate-100 hover:bg-slate-200 border-slate-300',
      badgeBg: 'bg-slate-800 text-white',
      titleColor: 'text-slate-950'
    },
    {
      id: 22,
      slug: 'teen-patti-master-vungo',
      title: 'Teen Patti Vungo Download & Safe Bonus',
      category: 'CASUAL APPS',
      symbol: '🌟',
      readTime: '4 min read',
      excerpt: 'An objective review of the Vungo card edition, checking download safety, genuine payout speeds, and beginner chip bonuses.',
      cardBg: 'bg-teal-50 hover:bg-teal-100/90 border-teal-300',
      badgeBg: 'bg-teal-700 text-white',
      titleColor: 'text-teal-950'
    },
    {
      id: 23,
      slug: 'teen-patti-master-yono-game-apk',
      title: 'Teen Patti Master Yono Game APK Features',
      category: 'YONO SLOTS',
      symbol: '🎰',
      readTime: '5 min read',
      excerpt: 'Explore the slot machines, arcade mini-games, and 3-card poker tables hosted inside the trending Yono Game app.',
      cardBg: 'bg-fuchsia-50 hover:bg-fuchsia-100/90 border-fuchsia-300',
      badgeBg: 'bg-fuchsia-700 text-white',
      titleColor: 'text-fuchsia-950'
    },
    {
      id: 24,
      slug: 'teen-patti-master-vs-yono-game',
      title: 'Teen Patti Master vs Yono Games',
      category: 'HEAD TO HEAD',
      symbol: '⚔️',
      readTime: '5 min read',
      excerpt: 'Which platform provides smoother gameplay, transparent cashouts, and superior loyalty rewards for dedicated card enthusiasts?',
      cardBg: 'bg-orange-50 hover:bg-orange-100/90 border-orange-300',
      badgeBg: 'bg-orange-700 text-white',
      titleColor: 'text-orange-950'
    },
    {
      id: 25,
      slug: 'teen-patti-master-vs-rummy',
      title: 'Teen Patti Master vs Rummy',
      category: 'SKILL VS LUCK',
      symbol: '🧠',
      readTime: '6 min read',
      excerpt: 'Analyze the mathematical dynamics: when does 13-card rummy calculation offer an edge compared to quick 3-card psychological play?',
      cardBg: 'bg-lime-50 hover:bg-lime-100/90 border-lime-300',
      badgeBg: 'bg-lime-700 text-white',
      titleColor: 'text-lime-950'
    },
    {
      id: 26,
      slug: 'teen-patti-master-king',
      title: 'Teen Patti Master King',
      category: 'PRO MASTERY',
      symbol: '👑',
      readTime: '7 min read',
      excerpt: 'Proven habits of tournament finalists: read opponents without seeing cards, control boot amounts, and maintain strict table limits.',
      cardBg: 'bg-amber-100 hover:bg-amber-200 border-amber-400',
      badgeBg: 'bg-amber-800 text-white',
      titleColor: 'text-amber-950'
    },
    {
      id: 29,
      slug: 'teen-patti-gold-new-vs-old',
      title: 'Teen Patti Gold: New vs Old Version Verdict',
      category: 'VERDICT',
      symbol: '🎯',
      readTime: '5 min read',
      excerpt: 'A complete technical test on startup speeds, frame rates, memory consumption, and battery preservation across Android smartphones.',
      cardBg: 'bg-red-50 hover:bg-red-100/90 border-red-300',
      badgeBg: 'bg-red-700 text-white',
      titleColor: 'text-red-950'
    },
  ];

  const faqList = [
    {
      id: 1,
      badge: "THE APP",
      q: "What is Teen Patti Master, and is it on the Play Store?",
      a: "Teen Patti Master is a third-party Teen Patti (3 Patti) app for Android. It is not listed on Google Play, so it is installed from an APK file. Techtonis is an independent guide, not the app's publisher, and we cannot vouch for any APK file. Check the file with our APK safety checklist before you install it."
    },
    {
      id: 2,
      badge: "BONUS",
      q: "How does the ₹51 sign-up bonus work?",
      a: "The app has advertised a ₹51 credit for binding a mobile number with OTP (profile, then 'Bind Mobile'). The app sets the amount and terms, and they change often. Bonus balance usually cannot be withdrawn until its wagering conditions are met, so read the in-app terms first."
    },
    {
      id: 3,
      badge: "SECURITY",
      q: "Why does Android say 'File may be harmful' when I download the APK?",
      a: "Android shows this warning for every APK downloaded through a browser, because Google Play has not checked the file. The warning does not mean the file is malware, and its absence would not prove the file is safe. Only install a file you trust, and scan it first with Play Protect or VirusTotal."
    },
    {
      id: 4,
      badge: "FAIR PLAY",
      q: "Is the card dealing in Teen Patti Master fair?",
      a: "The app says it shuffles and deals with a random number generator (RNG). We have not found a published independent audit of it, so we cannot confirm that claim. Treat every app's fairness claims with caution."
    },
    {
      id: 5,
      badge: "PAYMENTS",
      q: "Can I still withdraw money from Teen Patti Master?",
      a: "Under India's 2025 Online Gaming Act, banks and payment apps may not process payments for online money games, so deposits and withdrawals can fail or be switched off. Where withdrawals still work, they go from the 'Withdraw' screen to a UPI ID or bank account after KYC. Our withdrawal guide covers the steps and common problems."
    },
    {
      id: 6,
      badge: "LIMITS",
      q: "What is the minimum withdrawal, and are there fees?",
      a: "The app sets its own minimum withdrawal and any fees, and both have changed over time. Check the current figures on the Withdraw screen before you add money."
    },
    {
      id: 7,
      badge: "GAME MODES",
      q: "Which game modes does Teen Patti Master have?",
      a: "Besides classic 3 Patti with Blind and Chaal, Teen Patti apps usually offer variations such as Muflis, AK47 and Joker, plus other games like Andar Bahar and Dragon vs Tiger. The exact list depends on the app version."
    },
    {
      id: 8,
      badge: "PRIVATE ROOM",
      q: "Can I play on a private table with friends?",
      a: "Most Teen Patti apps let you create a private table, choose the boot amount and share a room code with friends. The menu name and steps vary by app version."
    },
    {
      id: 9,
      badge: "RULES",
      q: "What is the difference between Blind and Chaal in Teen Patti?",
      a: "Blind means betting without looking at your three cards; a blind player bets at least the current stake. Chaal means betting after you have seen your cards; a seen player must bet at least twice the current blind stake."
    },
    {
      id: 10,
      badge: "RANKINGS",
      q: "What are the Teen Patti hand rankings?",
      a: "From highest to lowest: Trail (three of a kind), Pure Sequence, Sequence, Colour, Pair and High Card. A Sequence beats a Colour because it is rarer in three-card hands: 720 of the 22,100 possible hands are sequences, against 1,096 colours."
    },
    {
      id: 11,
      badge: "LEGAL",
      q: "Is Teen Patti Master legal in India?",
      a: "India's Promotion and Regulation of Online Gaming Act, 2025 bans online money games, their advertising and payments for them, whether based on skill or chance. Free and social card games are not covered by that ban. The rules and their enforcement can change, so check the current position before playing for money."
    },
    {
      id: 12,
      badge: "SUPPORT",
      q: "What should I do if a withdrawal fails?",
      a: "Note the transaction or order ID, check your bank or UPI app, then raise it with the app's in-app support. Since the 2025 Act, payment providers can block money-game transactions, so some failed payouts cannot be fixed by the app itself."
    },
    {
      id: 13,
      badge: "OPTIMIZE",
      q: "How do I stop the app lagging or disconnecting?",
      a: "Close heavy background apps before you play, keep at least 1 GB of free storage, use a stable 4G/5G or Wi-Fi connection, and clear the app's cache from Android settings now and then."
    },
    {
      id: 14,
      badge: "ACCOUNTS",
      q: "Can I have more than one account on one phone?",
      a: "Most Teen Patti apps allow one account per device and phone number, and may block accounts made with cloned apps. Check the app's own terms."
    },
    {
      id: 15,
      badge: "DISCIPLINE",
      q: "How do I protect my money if I play?",
      a: "Only play with money you can afford to lose, set a daily loss limit and a time limit before you start, and stop rather than chase losses. If playing stops being fun, see our responsible gaming page."
    }
  ];


  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-amber-400 selection:text-slate-950">
      
      {/* 0. SEO JSON-LD Rich Structured Data Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": "https://www.techtonis.com/#website",
              "url": "https://www.techtonis.com/",
              "name": "Techtonis",
              "alternateName": ["techtonis.com"],
              "inLanguage": "en-IN",
              "publisher": { "@id": "https://www.techtonis.com/#organization" }
            },
            organizationSchema,
            {
              "@context": "https://schema.org",
              "@type": "WebPage",
              "@id": "https://www.techtonis.com/#webpage",
              "url": "https://www.techtonis.com",
              "name": "Teen Patti Master 2026: APK Safety, Rules & Legal Guide",
              "isPartOf": { "@id": "https://www.techtonis.com/#website" },
              "about": {
                "@type": "SoftwareApplication",
                "name": "Teen Patti Master",
                "operatingSystem": "Android",
                "applicationCategory": "GameApplication"
              },
              "reviewedBy": { "@type": "Person", "name": "Sunil Sharma", "jobTitle": "QA Tester" }
            },
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": faqList.map((faq) => ({
                "@type": "Question",
                "name": faq.q,
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": faq.a
                }
              }))
            }
          ])
        }}
      />

      {/* 1. Header & Navigation */}
      <nav className="bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-6 py-4 flex justify-between items-center sticky top-0 z-50">
        <Link href="/" className="text-2xl font-black text-amber-400 tracking-wide flex items-center gap-3">
          <div className="w-8 h-8 relative overflow-hidden rounded-md flex-shrink-0">
            <Image 
              src="/teen-patti-master.webp" 
              alt="Techtonis logo" 
              fill 
              sizes="32px"
              className="object-cover" 
            />
          </div>
          <span>Tech<span className="text-white">tonis</span></span>
        </Link>
        <div className="hidden md:flex space-x-6 text-sm font-semibold text-gray-300">
          <Link href="/" className="hover:text-amber-400 transition">Home</Link>
          <a href="#games" className="hover:text-amber-400 transition">All Games</a>
          <a href="#posts" className="hover:text-amber-400 transition">Guides &amp; Posts</a>
          <a href="#guide" className="hover:text-amber-400 transition">App Guide</a>
          <a href="#faq" className="hover:text-amber-400 transition">FAQs</a>
        </div>
      </nav>

      {/* 2. Hero Section */}
      <section className="text-center py-12 px-4 bg-gradient-to-b from-slate-900 to-slate-950">
        <h1 className="text-4xl md:text-6xl font-extrabold text-amber-400 mb-4 drop-shadow-md">
          Teen Patti Master Guide 2026: APK Safety, Rules &amp; Is It Legal?
        </h1>
        <p className="text-gray-100 text-base md:text-lg max-w-2xl mx-auto mb-8">
          An independent guide to Teen Patti Master: how to spot a fake APK, learn the rules in English or Hindi, read bonus terms honestly, and understand what India&apos;s 2025 online gaming law means for you.
        </p>
        <p className="-mt-5 mb-6 text-sm">
          <Link href="/hi" hrefLang="hi-IN" className="text-amber-300 hover:underline">टीन पट्टी मास्टर — हिंदी में पढ़ें →</Link>
        </p>

        <div className="max-w-2xl mx-auto bg-slate-900/70 border border-slate-800 rounded-2xl p-5 text-left text-sm text-gray-300 leading-relaxed">
          <p>
            <strong className="text-white">Quick answer:</strong> Teen Patti Master is a third-party Android app for 3 Patti that is not on
            Google Play, so it installs from an APK file. Since India&apos;s 2025 Online Gaming Act, online money games, their promotion
            and payments for them are banned, so cash play carries legal and financial risk. Learning the{" "}
            <Link href="/blog/teen-patti-master-game" className="text-amber-300 underline">rules</Link>, the{" "}
            <Link href="/blog/teen-patti-probability" className="text-amber-300 underline">odds of each hand</Link> and the{" "}
            <Link href="/blog/teen-patti-variations" className="text-amber-300 underline">variations</Link> is free and legal.
          </p>
        </div>

        <div className="flex flex-col items-center mt-6">
          <a
            href={DOWNLOAD_URL}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="px-6 py-2.5 text-sm font-bold text-slate-950 bg-gradient-to-r from-amber-500 to-yellow-400 rounded-full shadow hover:scale-105 transition"
          >
            Download Teen Patti Master
          </a>
          <p className="mt-3 text-xs text-gray-400">
            18+ only · Affiliate link · Online money games are restricted in India under the 2025 Online Gaming Act —{" "}
            <Link href="/blog/is-teen-patti-master-legal" className="text-amber-300 underline">is it legal?</Link>
          </p>
        </div>
      </section>

      {/* 3. Games grid with search (client island) */}
      <GameSearchGrid games={games} />

      {/* 4. Guides & Posts Grid Section (Clean Single Source for All 30 Articles) */}
      <section id="posts" className="max-w-6xl mx-auto px-6 py-12 border-t border-slate-800/80">
        <div className="mb-8 text-center sm:text-left">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-amber-400">
            📚 Teen Patti Guides, Rules &amp; Explainers ({seoBlogPosts.length})
          </h2>
          <p className="text-gray-400 text-sm mt-1">
            Every guide answers one question. Pick a topic to open the full article.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* All posts stay in the HTML so Google can crawl every article; extras are only visually hidden */}
          {seoBlogPosts.slice(0, 7).map((post) => <PostCard key={post.id} post={post} />)}
        </div>

        <details className="mt-12 group/more">
          <summary className="list-none text-center cursor-pointer">
            <span className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl font-bold text-sm sm:text-base text-emerald-950 bg-[#FAF9F6] border-2 border-[#2D735C] hover:bg-[#E5F0EA] shadow-md hover:shadow-xl transition-all duration-300">
              <span className="group-open/more:hidden">Read All Blog Posts 📚 →</span>
              <span className="hidden group-open/more:inline">Show Less Articles ↑</span>
            </span>
          </summary>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {seoBlogPosts.slice(7).map((post) => <PostCard key={post.id} post={post} />)}
          </div>
        </details>
        <div className="text-center">
          <p className="mt-4 text-sm">
            <Link href="/blog" className="text-amber-400 font-semibold hover:underline">
              Browse all Teen Patti Master guides by topic →
            </Link>
          </p>
        </div>
      </section>

      {/* 5. Fully Optimized High-Authority SEO Article Section (Direct Organic Traffic Driver) */}
      <article id="guide" className="max-w-5xl mx-auto px-6 py-14 text-gray-300 space-y-12 border-t border-slate-800/80 mt-6 pb-20">
        
        {/* Main Pillar Header */}
        <div className="space-y-4">
          <span className="text-xs font-black uppercase tracking-widest text-amber-400 bg-amber-400/10 border border-amber-400/20 px-3.5 py-1.5 rounded-full inline-block">
            2026 Guide
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
            Teen Patti Master APK: <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-200">What to Know Before You Install</span>
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-gray-300">
            <strong>Teen Patti Master</strong> is a third-party Android app for 3 Patti, India&apos;s three-card game. It isn&apos;t on Google Play, so it installs from an APK file. This guide covers what the app offers, how to check an APK before installing it, the hand rankings, and what India&apos;s 2025 Online Gaming Act means for real-money play.
          </p>
          <p className="text-sm sm:text-base leading-relaxed text-gray-400">
            New to the game? Start with the hand rankings below. Already playing? Read the <Link href="/blog/is-teen-patti-master-legal" className="text-amber-300 underline">legal explainer</Link> and the <Link href="/blog/teen-patti-master-apk-download" className="text-amber-300 underline">APK safety checklist</Link> first.
          </p>
        </div>

        {/* Quick Spec Sheet Table for Search Engine Featured Answers */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
          <h3 className="text-xl font-bold text-amber-300 mb-4 flex items-center gap-2">
            📊 Teen Patti Master at a Glance
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <tbody className="divide-y divide-slate-800 text-gray-300">
                <tr className="hover:bg-slate-800/40">
                  <td className="py-3 font-semibold text-gray-400">App</td>
                  <td className="py-3 text-white font-medium">Teen Patti Master (third-party app, not by Techtonis)</td>
                </tr>
                <tr className="hover:bg-slate-800/40">
                  <td className="py-3 font-semibold text-gray-400">Where it installs from</td>
                  <td className="py-3">APK file (not listed on Google Play)</td>
                </tr>
                <tr className="hover:bg-slate-800/40">
                  <td className="py-3 font-semibold text-gray-400">Sign-up bonus</td>
                  <td className="py-3">₹51 advertised for binding a mobile number; the app&apos;s terms and wagering rules apply</td>
                </tr>
                <tr className="hover:bg-slate-800/40">
                  <td className="py-3 font-semibold text-gray-400">Withdrawal limits &amp; fees</td>
                  <td className="py-3">Set by the app and subject to change; check the Withdraw screen</td>
                </tr>
                <tr className="hover:bg-slate-800/40">
                  <td className="py-3 font-semibold text-gray-400">Legal status in India</td>
                  <td className="py-3">Online money games banned under the 2025 Act — <Link href="/blog/is-teen-patti-master-legal" className="text-amber-300 underline">details</Link></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Key Features Section */}
        <div className="space-y-6">
          <h3 className="text-2xl sm:text-3xl font-bold text-white">
            What the App Offers, and What We Can&apos;t Confirm
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl hover:border-amber-400/40 transition">
              <h4 className="text-lg font-bold text-amber-300 mb-2">📱 Android-Only App</h4>
              <p className="text-sm text-gray-400 leading-relaxed">
                The app is built for Android and installs from an APK file. File size and performance change from version to version, so check the size of the file you download against the app&apos;s own listing.
              </p>
            </div>
            <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl hover:border-amber-400/40 transition">
              <h4 className="text-lg font-bold text-amber-300 mb-2">🛡️ RNG Claim</h4>
              <p className="text-sm text-gray-400 leading-relaxed">
                The app says a random number generator (RNG) shuffles and deals the cards. We haven&apos;t found a published independent audit, so we can&apos;t confirm how fair the deals are.
              </p>
            </div>
            <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl hover:border-amber-400/40 transition">
              <h4 className="text-lg font-bold text-amber-300 mb-2">💳 Payments After the 2025 Act</h4>
              <p className="text-sm text-gray-400 leading-relaxed">
                Withdrawals have gone to UPI or bank accounts after KYC. Under the 2025 Act, banks and payment apps may block money-game payments, so deposits and withdrawals can fail.
              </p>
            </div>
            <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl hover:border-amber-400/40 transition">
              <h4 className="text-lg font-bold text-amber-300 mb-2">👥 Private Tables &amp; Live Chat</h4>
              <p className="text-sm text-gray-400 leading-relaxed">
                Create customized rooms with set boot limits. Invite friends with an easy 6-digit code to play together with interactive emojis and live tables.
              </p>
            </div>
          </div>
        </div>

        {/* Step-by-Step Installation Optimized for Featured Snippets */}
        <div className="space-y-6">
          <h3 className="text-2xl sm:text-3xl font-bold text-white">
            How to Safely Download &amp; Install Teen Patti Master APK
          </h3>
          <p className="text-sm sm:text-base text-gray-300">
            These are the steps most Android phones follow. Run the checks in our <Link href="/blog/teen-patti-master-apk-download" className="text-amber-300 underline">APK safety checklist</Link> before step 3.
          </p>
          <div className="space-y-4">
            <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex items-start gap-4">
              <span className="bg-amber-400 text-slate-950 font-black w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">1</span>
              <div>
                <strong className="text-white text-base block mb-1">Download the APK file</strong>
                <p className="text-sm text-gray-400">Download the <code>.apk</code> file and scan it with Play Protect or VirusTotal before opening it.</p>
              </div>
            </div>
            <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex items-start gap-4">
              <span className="bg-amber-400 text-slate-950 font-black w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">2</span>
              <div>
                <strong className="text-white text-base block mb-1">Enable Unknown Sources</strong>
                <p className="text-sm text-gray-400">Go to your Android <em>Settings &gt; Security (or Apps)</em> and toggle &apos;Install Unknown Apps&apos; ON for your browser.</p>
              </div>
            </div>
            <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex items-start gap-4">
              <span className="bg-amber-400 text-slate-950 font-black w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">3</span>
              <div>
                <strong className="text-white text-base block mb-1">Complete Installation</strong>
                <p className="text-sm text-gray-400">Open your Downloads folder, tap the APK file, and click &apos;Install&apos;.</p>
              </div>
            </div>
            <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex items-start gap-4">
              <span className="bg-amber-400 text-slate-950 font-black w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">4</span>
              <div>
                <strong className="text-white text-base block mb-1">Bind your phone number</strong>
                <p className="text-sm text-gray-400">Open the app, go to your profile, select &apos;Bind Mobile&apos; and verify with OTP. This links the account to your number, which you need to recover it later.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Hand Rankings Hierarchy Table */}
        <div className="space-y-5">
          <h3 className="text-2xl sm:text-3xl font-bold text-white">
            3 Patti Hand Rankings Hierarchy
          </h3>
          <p className="text-sm text-gray-400">
            Understanding hand strengths is essential for strategic betting and blind play. Here is the ranking from highest to lowest:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border border-slate-800 rounded-xl overflow-hidden">
              <thead className="bg-slate-800 text-amber-300 uppercase text-xs">
                <tr>
                  <th className="p-3">Rank</th>
                  <th className="p-3">Hand Name</th>
                  <th className="p-3">Description</th>
                  <th className="p-3">Winning Example</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 bg-slate-900/60 text-gray-300">
                <tr>
                  <td className="p-3 font-bold text-amber-400">#1</td>
                  <td className="p-3 font-semibold text-white">Trail / Trio (Set)</td>
                  <td className="p-3 text-gray-400">Three cards of the identical face rank</td>
                  <td className="p-3 text-amber-300 font-mono">A-A-A (Highest), K-K-K</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-amber-400">#2</td>
                  <td className="p-3 font-semibold text-white">Pure Sequence</td>
                  <td className="p-3 text-gray-400">Three consecutive cards of the same suit</td>
                  <td className="p-3 text-amber-300 font-mono">A♠ - K♠ - Q♠</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-amber-400">#3</td>
                  <td className="p-3 font-semibold text-white">Sequence (Run)</td>
                  <td className="p-3 text-gray-400">Three consecutive cards of mixed suits</td>
                  <td className="p-3 text-amber-300 font-mono">10♦ - 9♠ - 8♥</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-amber-400">#4</td>
                  <td className="p-3 font-semibold text-white">Color / Flush</td>
                  <td className="p-3 text-gray-400">Three cards of the same suit (non-sequential)</td>
                  <td className="p-3 text-amber-300 font-mono">K♣ - 9♣ - 3♣</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-amber-400">#5</td>
                  <td className="p-3 font-semibold text-white">Pair</td>
                  <td className="p-3 text-gray-400">Two cards of identical rank</td>
                  <td className="p-3 text-amber-300 font-mono">J♥ - J♦ - 5♠</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-amber-400">#6</td>
                  <td className="p-3 font-semibold text-white">High Card</td>
                  <td className="p-3 text-gray-400">Standard hand with no combinations</td>
                  <td className="p-3 text-amber-300 font-mono">A♦ - 10♣ - 4♥</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Responsible Gaming Callout */}
        <div className="bg-slate-900/90 border border-slate-800 p-6 sm:p-8 rounded-3xl space-y-4">
          <h4 className="text-xl font-bold text-amber-400 flex items-center gap-2">
            🛡️ Responsible Gaming &amp; Bankroll Protection
          </h4>
          <p className="text-sm text-gray-300 leading-relaxed">
            Card gaming should strictly remain a casual entertainment pastime. To maintain safe and enjoyable sessions:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-400">
            <li className="flex items-center gap-2 bg-slate-950/60 p-3 rounded-xl border border-slate-800">
              <span className="text-emerald-400 font-bold">✓</span> Never play with funds needed for essentials.
            </li>
            <li className="flex items-center gap-2 bg-slate-950/60 p-3 rounded-xl border border-slate-800">
              <span className="text-emerald-400 font-bold">✓</span> Never stake more than 5% of balance per round.
            </li>
            <li className="flex items-center gap-2 bg-slate-950/60 p-3 rounded-xl border border-slate-800">
              <span className="text-emerald-400 font-bold">✓</span> Minimum age requirement is strictly 18+.
            </li>
            <li className="flex items-center gap-2 bg-slate-950/60 p-3 rounded-xl border border-slate-800">
              <span className="text-emerald-400 font-bold">✓</span> Set time limits and avoid chasing losses.
            </li>
          </ul>
        </div>
      </article>

      {/* 6. FAQ Accordion Section */}
      <section id="faq" className="max-w-5xl mx-auto px-6 py-16 border-t border-slate-800/80">
        <div className="text-center mb-12">
          <span className="text-[11px] font-black uppercase tracking-widest text-emerald-400 bg-emerald-950/80 border border-emerald-500/30 px-4 py-1.5 rounded-full inline-block mb-3">
            Help &amp; Guidelines
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-200">Questions</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3 max-w-2xl mx-auto leading-relaxed">
            Straight answers about the APK, bonus terms, withdrawals, the rules and the law.
          </p>
        </div>

        <div className="space-y-3">
          {faqList.map((faq) => (
            <details
              key={faq.id}
              className="group rounded-2xl border transition-all duration-300 overflow-hidden bg-slate-900/80 border-slate-800 hover:border-slate-700 open:bg-[#0c1613] open:border-amber-400/60"
            >
              <summary className="list-none w-full text-left px-6 py-4 flex items-center justify-between gap-4 cursor-pointer">
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hidden sm:inline-block">
                    {faq.badge}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-stone-200 group-open:text-amber-300">
                    {faq.id}. {faq.q}
                  </h3>
                </div>
                <span className="w-8 h-8 rounded-full flex items-center justify-center text-base font-black flex-shrink-0 transition-all duration-300 select-none bg-slate-800 text-amber-400 border border-slate-700 group-open:rotate-45 group-open:bg-amber-400 group-open:text-slate-950">
                  +
                </span>
              </summary>
              <div className="px-6 pb-5 pt-2 text-sm sm:text-base text-slate-300 leading-relaxed border-t border-slate-800/60 bg-black/20">
                <p>{faq.a}</p>
              </div>
            </details>
          ))}
        </div>
      </section>


    </div>
  );
}

type Post = {
  id: number;
  slug: string;
  title: string;
  category: string;
  symbol: string;
  readTime: string;
  excerpt: string;
  cardBg: string;
  badgeBg: string;
  titleColor: string;
};

function PostCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={`${post.cardBg} rounded-2xl p-6 border transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-1.5 flex flex-col justify-between group`}
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          <span className={`${post.badgeBg} text-[11px] font-black px-3 py-1 rounded-full uppercase tracking-wider`}>
            {post.category}
          </span>
          <span className="text-2xl group-hover:scale-125 transition-transform duration-200">
            {post.symbol}
          </span>
        </div>

        <h3 className={`text-lg font-extrabold ${post.titleColor} mb-2 leading-snug font-serif`}>
          {post.title}
        </h3>

        <p className="text-gray-700 text-xs sm:text-sm leading-relaxed mb-4">
          {post.excerpt}
        </p>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-black/10 text-xs font-bold text-gray-600">
        <span>{post.readTime}</span>
        <span className="text-slate-900 group-hover:translate-x-1 transition-transform">Read Article →</span>
      </div>
    </Link>
  );
}
