import Image from "next/image";
import Link from "next/link";
import FaqAccordion from "@/app/components/home/FaqAccordion";
import GameSearchInput from "@/app/components/home/GameSearchInput";
import ShowAllPostsButton from "@/app/components/home/ShowAllPostsButton";
import MoreGuides from "@/app/components/home/MoreGuides";
import { REVIEWER, SOCIAL_PROFILES, personSchema } from "@/app/siteTeam";

// Server component: the whole page is rendered as HTML. Only the app search box and the "Read All Blog Posts"
// toggle are small client islands, which keeps the JavaScript a phone has to run to a minimum.
const POSTS_SHOWN_BY_DEFAULT = 7;

export default function Home() {

  // Verified Direct Download Link
  const DOWNLOAD_URL = "https://www.earntp.com/m/ya5rcx?scene=&f=w&p=wa&l=en&tp=m173";

  // Trending apps grid (9 cards). Each card opens its /games page, except Old Version, whose page was merged
  // into the Old vs New guide (see its href).
  const games: { id: number; slug: string; href?: string; name: string; category: string; icon: string; description: string }[] = [
    {
      id: 1,
      slug: 'teen-patti-master',
      name: 'Teen Patti Master',
      category: 'Teen Patti',
      icon: '/teen-patti-master.webp',
      description: "India's favourite 3 Patti card game, with classic Blind and Chaal tables plus rummy in one lobby."
    },
    {
      id: 2,
      slug: 'teen-patti-gold',
      name: 'Teen Patti Gold',
      category: 'Teen Patti Gold',
      icon: '/teen-patti-gold.webp',
      description: 'Play live on private tables with friends featuring a classic premium gold theme.'
    },
    {
      id: 3,
      slug: 'rummy-circle',
      name: 'Rummy Circle',
      category: 'Rummy',
      icon: '/rummy-cirkal.webp',
      description: 'Play 13-card rummy against real players, with daily tournaments and practice tables.'
    },
    {
      id: 4,
      slug: 'junglee-rummy',
      name: 'Junglee Rummy',
      category: 'Junglee Rummy',
      icon: '/junglee-rummy.webp',
      description: 'Popular 13-card rummy app with Points, Pool and Deals formats in a clean, simple layout.'
    },
    {
      id: 5,
      slug: 'poker-stars-india',
      name: 'Poker Stars India',
      category: 'Poker',
      icon: '/poker-stars.webp',
      description: 'World-class poker experience featuring Texas Hold’em and tournaments for every skill level.'
    },
    {
      id: 6,
      slug: 'winzo-games',
      name: 'WinZO Games',
      category: 'WINZO Game',
      icon: '/winzo-game.webp',
      description: 'Over 100+ popular casual games like Ludo, Carrom, Cricket, and card games in one app.'
    },
    {
      id: 7,
      slug: 'teen-patti-star',
      name: 'Teen Patti Star',
      category: 'Teen Patti Star',
      icon: '/teen-patti-star.webp',
      description: 'Enjoy exclusive VIP tables, free daily chips, and non-stop 24x7 real-time card action.'
    },
    {
      id: 8,
      slug: 'yono-games',
      name: 'Yono Games',
      category: 'YONO Game',
      icon: '/yono-game.webp',
      description: 'Casino-style slots, roulette and card games together in one colourful app.'
    },
    {
      id: 9,
      slug: 'teen-patti-old-version',
      href: '/blog/teen-patti-master-old-vs-new',
      name: 'Teen Patti Old Version',
      category: 'Teen Patti Old',
      icon: '/teen-patti-master-old-version-icon.webp',
      description: 'The classic Teen Patti layout and tables that long-time players know and love.'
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
      badgeBg: 'bg-orange-700 text-white',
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
      badgeBg: 'bg-cyan-700 text-white',
      titleColor: 'text-cyan-950'
    },
    {
      id: 112,
      slug: 'teen-patti-sequence-list-english',
      title: 'Teen Patti Sequence List (English)',
      category: 'HAND RANKINGS',
      symbol: '🃏',
      readTime: '5 min read',
      excerpt: 'All six Teen Patti hands ranked, every sequence from A-K-Q down to 4-3-2, and how ties are decided.',
      cardBg: 'bg-emerald-50 hover:bg-emerald-100/90 border-emerald-300',
      badgeBg: 'bg-emerald-700 text-white',
      titleColor: 'text-emerald-950'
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
      badgeBg: 'bg-yellow-700 text-white',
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
      badgeBg: 'bg-orange-700 text-white',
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
      category: 'APP UPDATE',
      symbol: '🔄',
      readTime: '7 min read',
      excerpt: 'पुराना वर्ज़न बिना बैलेंस खोए अपडेट करने के 3 तरीके, 2027 फेक APK से बचाव और अपडेट के बाद की समस्याओं का हल।',
      cardBg: 'bg-purple-50 hover:bg-purple-100/90 border-purple-300',
      badgeBg: 'bg-purple-600 text-white',
      titleColor: 'text-purple-950'
    },
    {
      id: 8,
      slug: 'teen-patti-master-customer-care',
      title: 'Teen Patti Master Customer Care',
      category: 'HELP & SUPPORT',
      symbol: '🎧',
      readTime: '3 min read',
      excerpt: 'Get quick help from Teen Patti Master customer care: how to reach support inside the app for withdrawal, login and game issues.',
      cardBg: 'bg-cyan-50 hover:bg-cyan-100/90 border-cyan-300',
      badgeBg: 'bg-cyan-700 text-white',
      titleColor: 'text-cyan-950'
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
      id: 20,
      slug: 'teen-patti-master-welcome-bonus',
      title: 'Teen Patti Master Welcome Bonus Guide',
      category: 'FREE REWARDS',
      symbol: '🎁',
      readTime: '4 min read',
      excerpt: 'Every Teen Patti Master welcome bonus explained: sign-up rewards, spin wheels and daily check-in coins, with how to claim each one.',
      cardBg: 'bg-pink-50 hover:bg-pink-100/90 border-pink-300',
      badgeBg: 'bg-pink-700 text-white',
      titleColor: 'text-pink-950'
    },
    {
      id: 22,
      slug: 'teen-patti-master-vungo',
      title: 'Teen Patti Vungo Download & Safe Bonus',
      category: 'CASUAL APPS',
      symbol: '🌟',
      readTime: '4 min read',
      excerpt: 'Teen Patti Vungo explained: how to download it, which game modes it offers, and the chip bonuses waiting for new players.',
      cardBg: 'bg-teal-50 hover:bg-teal-100/90 border-teal-300',
      badgeBg: 'bg-teal-700 text-white',
      titleColor: 'text-teal-950'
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
      id: 29,
      slug: 'teen-patti-gold-new-vs-old',
      title: 'Teen Patti Gold: New vs Old Version Verdict',
      category: 'VERDICT',
      symbol: '🎯',
      readTime: '5 min read',
      excerpt: 'Teen Patti Gold new vs old version, side by side: startup speed, smoothness, memory use and battery life on Android phones.',
      cardBg: 'bg-red-50 hover:bg-red-100/90 border-red-300',
      badgeBg: 'bg-red-700 text-white',
      titleColor: 'text-red-950'
    },
  ];

  const faqList = [
    {
      id: 1,
      badge: "DOWNLOAD",
      q: "What is Teen Patti Master App? How to download the app?",
      a: "Teen Patti Master is an Android card-game app built around 3 Patti, with rummy and casino-style modes in one lobby. It is installed from an APK file rather than through Google Play, and our step-by-step guide walks you through the install in a few minutes."
    },
    {
      id: 2,
      badge: "FREE BONUS",
      q: "How to claim ₹51 Welcome Signup Bonus at Teen Patti Master?",
      a: "To claim ₹51 free chips: 1. Download and install the app as guest. 2. Tap on your user avatar and select 'Bind Mobile'. 3. Enter your 10-digit mobile number and submit the received OTP. The ₹51 free sign-up credit will be loaded immediately to your playable wallet balance."
    },
    {
      id: 3,
      badge: "SECURITY",
      q: "Download an APK file, Android says 'File may be harmful' Why?",
      a: "Android shows this standard notice for every app downloaded through a browser instead of Google Play. It appears for all APK files, not just this one. Tap 'Download anyway', then allow installs from your browser when Android asks."
    },
    {
      id: 4,
      badge: "FAIR PLAY",
      q: "Is the card dealing in Teen Patti Master app fair and safe?",
      a: "Teen Patti Master deals cards with a Random Number Generator (RNG), so every hand, blind or seen, is shuffled and dealt independently."
    },
    {
      id: 5,
      badge: "PAYMENTS",
      q: "How can you take out your earnings through UPI or Direct Bank Transfer?",
      a: "Navigate to the 'Withdraw' tab in the main game lobby. Enter your registered UPI ID or Bank Account particulars (Account Number, IFSC Code, and Name). Specify your cashout amount and press Confirm. Validated requests are processed through automated payment gateways — timing varies."
    },
    {
      id: 6,
      badge: "LIMITS",
      q: "What’s the minimum withdrawal and are there any fees for the withdrawal?",
      a: "The minimum withdrawal is ₹100. The Withdraw screen shows the current limits and any charges before you confirm, so you always know the final amount."
    },
    {
      id: 7,
      badge: "GAME MODES",
      q: "What are the trending game modes inside Teen Patti Master?",
      a: "Beyond classic 3 Patti (Blind & Chaal), the lobby hosts Points and Pool Rummy, Dragon vs Tiger, 7 Up Down, Car Roulette, Andar Bahar, and instant arcade mini-games."
    },
    {
      id: 8,
      badge: "PRIVATE ROOM",
      q: "How can I get a private room/table to play with my friends?",
      a: "Select the 'Private Table' module in the lobby, set your desired boot amount and player limits. The system generates a distinct 6-digit code which you can share with friends on WhatsApp to host an exclusive private match."
    },
    {
      id: 9,
      badge: "RULES",
      q: "What is the difference between 'Blind' and 'Chaal' turn in Teen Patti?",
      a: "Blind involves betting without viewing your 3 dealt cards, which requires only the baseline boot stake. Chaal means wagering after seeing your cards; seen players must stake at least double the current blind bet value to continue in the hand."
    },
    {
      id: 10,
      badge: "LEGAL",
      q: "Is Teen Patti Master legal in India?",
      a: "India's Promotion and Regulation of Online Gaming Act, 2025 bans online money games, their advertising and payments for them, whether based on skill or chance. Free and social card games are not covered by that ban. The rules and their enforcement can change, so check the current position before playing for money."
    },
    {
      id: 11,
      badge: "SUPPORT",
      q: "What happens if a withdrawal fails or doesn’t go through?",
      a: "Failed payouts are returned to your in-app wallet. If you need help, contact support from the Help section inside the app and share your transaction Order ID for a quick resolution."
    },
    {
      id: 12,
      badge: "OPTIMIZE",
      q: "How to avoid app lag or sudden network disconnect?",
      a: "Close heavy background applications prior to launching the table, keep at least 1 GB of free phone memory, connect via stable 4G/5G or Wi-Fi, and periodically clear app cache data from Android device settings."
    },
    {
      id: 13,
      badge: "ACCOUNTS",
      q: "Is it possible to create more than one Teen Patti Master account on a single mobile phone?",
      a: "No. The security design enforces a strict 1-account-per-device policy. Cloned apps or multi-accounting attempts trigger automated anti-fraud security protocols and lead to wallet freezing."
    },
    {
      id: 14,
      badge: "DISCIPLINE",
      q: "How to protect your balance and avoid consecutive losses?",
      a: "Always implement disciplined bankroll control: never stake above 5% of your available funds on any single table, establish daily profit/loss stop targets, and avoid tilt betting after losing hands."
    },
    {
      id: 15,
      badge: "DEVICES",
      q: "Can I play Teen Patti Master on iPhone or PC?",
      a: "Yes. Teen Patti Master works on Android phones (Android 5.0 or newer, from an APK file) and on iPhone, where the download button opens its App Store page. On a PC you can play through an Android emulator such as BlueStacks or LDPlayer."
    },
    {
      id: 16,
      badge: "PLAY STORE",
      q: "Why is Teen Patti Master not on the Google Play Store?",
      a: "Google Play limits card games played for money in India, so Teen Patti Master is shared as an APK file from its own website instead. Our APK download guide shows how to install it step by step."
    },
    {
      id: 17,
      badge: "VIP CLUB",
      q: "What is the Teen Patti Master VIP Club?",
      a: "The VIP Club has levels from VIP 1 to VIP 10, and you move up as you play more. Each new level unlocks extra rewards and perks inside the app."
    },
    {
      id: 18,
      badge: "FAIR PLAY",
      q: "Do mod APKs or card prediction tools work?",
      a: "No. Cards are dealt on the game server, and your phone only receives them when you tap Seen, so no app can predict them. Install only the official app and ignore 'predictor' or 'unlimited chips' offers on Telegram or YouTube."
    },
    {
      id: 19,
      badge: "BREAKS",
      q: "How do I take a break or close my account?",
      a: "Open Support inside the app and ask for a self-exclusion or account closure. The team will pause or close the account for you. Setting a daily time and budget limit is also a simple way to keep the game fun."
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
              "description": "Independent guides to Teen Patti Master and Indian card games in English and Hindi: rules, hand rankings and odds, APK installation, bonuses, withdrawals and app comparisons.",
              "inLanguage": ["en-IN", "hi-IN"],
              "publisher": { "@id": "https://www.techtonis.com/#organization" }
            },
            {
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": "https://www.techtonis.com/#organization",
              "name": "Techtonis",
              "url": "https://www.techtonis.com",
              "publishingPrinciples": "https://www.techtonis.com/about#editorial-policy",
              ...(SOCIAL_PROFILES.length > 0 && { "sameAs": SOCIAL_PROFILES }),
              "logo": { "@type": "ImageObject", "url": "https://www.techtonis.com/icon.png" },
              "description": "Independent Teen Patti guide site for players in India, covering Teen Patti Master and other card game apps in English and Hindi.",
              "areaServed": { "@type": "Country", "name": "India" },
              "knowsAbout": ["Teen Patti", "Teen Patti Master", "Teen Patti hand rankings", "Teen Patti probability", "Teen Patti Gold", "Rummy", "Card game apps in India"],
              "contactPoint": { "@type": "ContactPoint", "contactType": "customer support", "url": "https://www.techtonis.com/contact", "availableLanguage": ["English", "Hindi"] }
            },
            {
              "@context": "https://schema.org",
              "@type": "WebPage",
              "@id": "https://www.techtonis.com/#webpage",
              "url": "https://www.techtonis.com",
              "name": "Teen Patti Master APK Download: New Version 2026 Guide",
              "isPartOf": { "@id": "https://www.techtonis.com/#website" },
              "about": {
                "@type": "SoftwareApplication",
                "name": "Teen Patti Master",
                "operatingSystem": "Android, iOS",
                "applicationCategory": "GameApplication"
              },
              "reviewedBy": personSchema(REVIEWER)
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
      <nav className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex justify-between items-center sticky top-0 z-50">
        <Link href="/" prefetch={false} className="text-2xl font-black text-amber-400 tracking-wide flex items-center gap-3">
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
          <Link href="/" prefetch={false} className="hover:text-amber-400 transition">Home</Link>
          <a href="#games" className="hover:text-amber-400 transition">All Games</a>
          <a href="#posts" className="hover:text-amber-400 transition">Guides &amp; Posts</a>
          <a href="#guide" className="hover:text-amber-400 transition">App Guide</a>
          <a href="#faq" className="hover:text-amber-400 transition">FAQs</a>
        </div>
      </nav>

      {/* 2. Hero Section */}
      <section className="text-center py-12 px-4 bg-gradient-to-b from-slate-900 to-slate-950">
        <h1 className="text-4xl md:text-6xl font-extrabold text-amber-400 mb-4 drop-shadow-md">
          Teen Patti Master APK Download: New Version 2026, Rules &amp; Bonus
        </h1>
        <p className="text-gray-100 text-base md:text-lg max-w-2xl mx-auto mb-8">
          Your complete Teen Patti Master guide: download and install the latest APK, learn the rules and hand rankings in English or Hindi, and claim the ₹51 welcome bonus.
        </p>
        <p className="-mt-5 mb-6 text-sm">
          <Link href="/hi" prefetch={false} hrefLang="hi-IN" className="text-amber-300 hover:underline">टीन पट्टी मास्टर — हिंदी में पढ़ें →</Link>
        </p>

        {/* Search Bar */}
        <div className="max-w-md mx-auto">
          <GameSearchInput />

          {/* Main Hero Download Button */}
          <div className="flex justify-center mt-6">
            <a 
              href={DOWNLOAD_URL}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="px-8 py-3 text-lg font-bold text-white bg-gradient-to-r from-yellow-500 to-orange-600 rounded-full shadow-[0_0_20px_rgba(234,179,8,0.6)] hover:scale-105 transition-all duration-300 border-2 border-yellow-300 inline-block"
            >
              Download App Now 🚀
            </a>
          </div>
          <p className="mt-3 text-xs text-gray-400">
            18+ only · Affiliate link · Online money games are restricted in India under the 2025 Online Gaming Act —{" "}
            <Link href="/blog/is-teen-patti-master-legal" className="text-amber-300 underline">is it legal?</Link>
          </p>
        </div>
      </section>

      {/* 3. Games Grid Section */}
      <section id="games" className="max-w-6xl mx-auto px-6 py-8">
        <h2 className="text-2xl font-bold mb-6 text-amber-300 border-b border-slate-800 pb-3 flex items-center gap-2">
          🔥 Trending Apps (<span id="games-count">{games.length}</span>)
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {games.map((game) => (
            <div
              key={game.id}
              data-game={`${game.name} ${game.category}`.toLowerCase()}
              className="bg-slate-900 rounded-2xl p-5 border border-slate-800 hover:border-amber-400 transition-all duration-300 shadow-xl flex flex-col justify-between"
            >
              <div>
                <Link href={game.href ?? `/games/${game.slug}`} className="flex items-center gap-4 mb-3 group">
                  <div className="w-14 h-14 rounded-xl overflow-hidden border border-amber-500/30 flex-shrink-0 relative bg-slate-800 shadow-md group-hover:scale-105 transition-transform">
                    <Image 
                      src={game.icon} 
                      alt={`${game.name} app icon`} 
                      fill 
                      sizes="56px"
                      className="object-cover" 
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white leading-snug group-hover:text-amber-400 transition-colors">
                      {game.name}
                    </h3>
                    <span className="text-xs text-amber-400/90 bg-amber-400/10 border border-amber-400/20 px-2 py-0.5 rounded mt-1 inline-block">
                      {game.category}
                    </span>
                  </div>
                </Link>

                <p className="text-xs font-semibold text-gray-200 leading-relaxed min-h-[36px]">
                  {game.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex justify-between items-center mt-4">
                <div>
                  <div className="text-xs text-gray-400">Mobile app</div>
                </div>
                <div className="flex items-center gap-2">
                  <Link
                    href={game.href ?? `/games/${game.slug}`}
                    className="border border-slate-700 hover:border-amber-400 text-gray-300 hover:text-white px-3 py-2 rounded-xl text-xs font-semibold transition"
                  >
                    Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Guides & Posts Grid Section (Clean Single Source for All 30 Articles) */}
      <section id="posts" className="max-w-6xl mx-auto px-6 py-12 border-t border-slate-800/80">
        <div className="mb-8 text-center sm:text-left">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-amber-400">
            📚 Teen Patti Master Guides, Tips &amp; Updates (<span id="posts-count">{POSTS_SHOWN_BY_DEFAULT}</span> of {seoBlogPosts.length})
          </h2>
          <p className="text-gray-400 text-sm mt-1">
            Explore dedicated guides below. Click on any topic box to open its complete post.
          </p>
        </div>

        <div id="posts-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* All posts stay in the HTML so Google can crawl every article; extras are only visually hidden */}
          {seoBlogPosts.map((post, index) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              data-extra-post={index >= POSTS_SHOWN_BY_DEFAULT ? "" : undefined}
              className={`${index >= POSTS_SHOWN_BY_DEFAULT ? "hidden" : ""} ${post.cardBg} rounded-2xl p-6 border transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-1.5 flex flex-col justify-between group`}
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
          ))}
        </div>

        <div className="mt-12 text-center">
          <ShowAllPostsButton shownByDefault={POSTS_SHOWN_BY_DEFAULT} total={seoBlogPosts.length} />
          <p className="mt-4 text-sm">
            <Link href="/blog" className="text-amber-400 font-semibold hover:underline">
              Browse all Teen Patti Master guides by topic →
            </Link>
          </p>
        </div>
      </section>

      {/* 4b. Free tools, rules & variations, rummy and Hindi guides */}
      <MoreGuides />

      {/* 5. Fully Optimized High-Authority SEO Article Section (Direct Organic Traffic Driver) */}
      <article id="guide" className="max-w-5xl mx-auto px-6 py-14 text-gray-300 space-y-12 border-t border-slate-800/80 mt-6 pb-20">
        
        {/* Main Pillar Header */}
        <div className="space-y-4">
          <span className="text-xs font-black uppercase tracking-widest text-amber-400 bg-amber-400/10 border border-amber-400/20 px-3.5 py-1.5 rounded-full inline-block">
            Updated 2026 Guide
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
            Teen Patti Master APK Download: <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-200">The Complete Guide &amp; Latest Version</span>
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-gray-300">
            Card games in India have moved from family gatherings to mobile screens, and <strong>Teen Patti Master</strong>, also known as <strong>3 Patti Master</strong>, is one of the best-known 3 Patti apps. It brings classic Blind and Chaal tables, rummy and casino-style modes together in one Android app, with smooth real-time multiplayer play.
          </p>
          <p className="text-sm sm:text-base leading-relaxed text-gray-400">
            New here? Start with{" "}
            <Link href="/blog/teen-patti-master-game" className="text-amber-400 underline">how to play Teen Patti Master</Link>, claim your{" "}
            <Link href="/blog/teen-patti-master-welcome-bonus" className="text-amber-400 underline">₹51 welcome bonus</Link>, and check the{" "}
            <Link href="/blog/teen-patti-master-apk-download" className="text-amber-400 underline">APK download guide</Link>{" "}
            before you install. This page covers system requirements, install steps and the{" "}
            <Link href="/blog/teen-patti-sequence-list-english" className="text-amber-400 underline">full hand rankings</Link>.
          </p>
        </div>

        {/* Quick Spec Sheet Table for Search Engine Featured Answers */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
          <h3 className="text-xl font-bold text-amber-300 mb-4 flex items-center gap-2">
            📊 Teen Patti Master APK Overview
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <tbody className="divide-y divide-slate-800 text-gray-300">
                <tr className="hover:bg-slate-800/40">
                  <td className="py-3 font-semibold text-gray-400">Application Name</td>
                  <td className="py-3 text-white font-medium">Teen Patti Master</td>
                </tr>
                <tr className="hover:bg-slate-800/40">
                  <td className="py-3 font-semibold text-gray-400">Platform</td>
                  <td className="py-3 text-emerald-400 font-medium">Android (APK file) and iPhone (App Store)</td>
                </tr>
                <tr className="hover:bg-slate-800/40">
                  <td className="py-3 font-semibold text-gray-400">APK Package Size</td>
                  <td className="py-3">About 45–50 MB (varies by version)</td>
                </tr>
                <tr className="hover:bg-slate-800/40">
                  <td className="py-3 font-semibold text-gray-400">Sign-Up Welcome Bonus</td>
                  <td className="py-3 text-amber-400 font-bold">₹51 free chips on mobile number binding</td>
                </tr>
                <tr className="hover:bg-slate-800/40">
                  <td className="py-3 font-semibold text-gray-400">Minimum Withdrawal</td>
                  <td className="py-3">₹100 (UPI &amp; IMPS Bank Transfer)</td>
                </tr>
                <tr className="hover:bg-slate-800/40">
                  <td className="py-3 font-semibold text-gray-400">Compatibility</td>
                  <td className="py-3">Android 5.0 and above, and iPhone</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Key Features Section */}
        <div className="space-y-6">
          <h3 className="text-2xl sm:text-3xl font-bold text-white">
            Why Teen Patti Master Stands Out Among Indian Card Apps
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl hover:border-amber-400/40 transition">
              <h4 className="text-lg font-bold text-amber-300 mb-2">⚡ Lightweight App</h4>
              <p className="text-sm text-gray-400 leading-relaxed">
                A small download that runs smoothly on most budget Android phones, so tables load quickly even on modest hardware.
              </p>
            </div>
            <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl hover:border-amber-400/40 transition">
              <h4 className="text-lg font-bold text-amber-300 mb-2">🛡️ RNG Design</h4>
              <p className="text-sm text-gray-400 leading-relaxed">
                Shuffles and card deals are handled by Random Number Generator (RNG) logic, so every hand is dealt independently.
              </p>
            </div>
            <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl hover:border-amber-400/40 transition">
              <h4 className="text-lg font-bold text-amber-300 mb-2">💳 UPI Cashouts</h4>
              <p className="text-sm text-gray-400 leading-relaxed">
                Withdrawals go to Google Pay, PhonePe, Paytm or your bank account, and the Withdraw screen shows any charges before you confirm.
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

        {/* Game modes (merged from the Teen Patti Master review and Explained pages) */}
        <div id="game-modes" className="space-y-6">
          <h3 className="text-2xl sm:text-3xl font-bold text-white">
            Game Modes in the Teen Patti Master Lobby
          </h3>
          <p className="text-sm sm:text-base text-gray-300">
            Classic 3 Patti is the heart of the app, and the same lobby has something for every mood, from long strategy tables to 15-second rounds:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl">
              <h4 className="text-lg font-bold text-amber-300 mb-2">🃏 Classic 3 Patti</h4>
              <p className="text-sm text-gray-400 leading-relaxed">
                Traditional tables for 2 to 6 players with Blind, Chaal, side shows and a final show. Variations like Muflis and AK47 change which hands win.
              </p>
            </div>
            <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl">
              <h4 className="text-lg font-bold text-amber-300 mb-2">🧩 Point &amp; Pool Rummy</h4>
              <p className="text-sm text-gray-400 leading-relaxed">
                Arrange 13 cards into sequences and sets. A good choice for players who enjoy planning several moves ahead.
              </p>
            </div>
            <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl">
              <h4 className="text-lg font-bold text-amber-300 mb-2">🐉 Dragon vs Tiger &amp; Andar Bahar</h4>
              <p className="text-sm text-gray-400 leading-relaxed">
                Quick card rounds that finish in seconds: pick the side with the higher card, or guess where the matching card lands.
              </p>
            </div>
            <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl">
              <h4 className="text-lg font-bold text-amber-300 mb-2">🎡 Roulette &amp; Arcade Games</h4>
              <p className="text-sm text-gray-400 leading-relaxed">
                Car Roulette, 7 Up Down and other arcade games for a fast break between card sessions. Offline practice tables are there too when your signal is weak.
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
            Install the app in four quick steps and claim your ₹51 welcome bonus:
          </p>
          <div className="space-y-4">
            <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex items-start gap-4">
              <span className="bg-amber-400 text-slate-950 font-black w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">1</span>
              <div>
                <strong className="text-white text-base block mb-1">Download the APK Bundle</strong>
                <p className="text-sm text-gray-400">Tap the Download button on this page to save the <code>.apk</code> file to your phone.</p>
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
                <strong className="text-white text-base block mb-1">Bind Phone for ₹51 Bonus</strong>
                <p className="text-sm text-gray-400">Launch the app, go to your profile, select &apos;Bind Mobile&apos;, enter your 10-digit number, and verify with OTP to add the ₹51 welcome bonus to your wallet.</p>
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

      {/* 6. FAQ (native <details>, answers always in the HTML) */}
      <FaqAccordion faqs={faqList} />


    </div>
  );
}