import type { NextConfig } from "next";

// Old/incorrect article slugs that were linked internally -> live article URLs
const legacyBlogRedirects: Record<string, string> = {
  "how-to-play-teen-patti": "/blog/teen-patti-master-game",
  "rummy-circle-guide": "/games/rummy-circle",
  "teen-patti-customer-care": "/blog/teen-patti-master-customer-care",
  "teen-patti-gold-customer-care": "/blog/teen-patti-master-customer-care",
  "teen-patti-gold-old-vs-new": "/blog/teen-patti-gold-new-vs-old",
  "teen-patti-gold-rules": "/games/teen-patti-gold",
  "teen-patti-gold-withdraw": "/games/teen-patti-gold",
  "teen-patti-master-2026-edition": "/blog/teen-patti-master-old-vs-new",
  "teen-patti-master-2027": "/blog/teen-patti-master-update-kaise-kare",
  "teen-patti-master-2027-roadmap": "/blog/teen-patti-master-update-kaise-kare",
  "teen-patti-master-app-download": "/",
  "teen-patti-master-2026": "/blog/teen-patti-master-old-vs-new",
  "teen-patti-master-app-download-free": "/",
  "teen-patti-master-faq-vs-real-game": "/",
  "teen-patti-master-casino-game": "/",
  "teen-patti-master-online-tabal": "/blog/teen-patti-master-game",
  "teen-patti-master-pro-secret": "/blog/teen-patti-master-game",
  "teen-patti-master-real-cash": "/blog/is-teen-patti-master-legal",
  "teen-patti-master-rules": "/blog/teen-patti-master-game",
  "teen-patti-master-withdraw": "/blog/teen-patti-master-withdrawal",
  "teen-patti-offline": "/blog/teen-patti-master-offline",
  "teen-patti-pro": "/blog/teen-patti-master-game",
  "teen-patti-se-paise-kaise-kamaye": "/blog/is-teen-patti-master-legal",
  "teen-patti-vungo": "/blog/teen-patti-master-vungo",
  "teen-patti-vungo-download-safe-bonus": "/blog/teen-patti-master-vungo",
  "yono-game-guide": "/games/yono-games",
};

// Pages merged into stronger pages (SEO consolidation, Nov 2026)
const mergedPageRedirects: Record<string, string> = {
  "/blog/teen-patti-master-faq": "/",
  "/blog/teen-patti-master-explained": "/",
  "/blog/teen-patti-master-secrets": "/blog/teen-patti-master-game",
  "/blog/teen-patti-master-online": "/blog/teen-patti-master-game",
  "/blog/teen-patti-master-king": "/blog/teen-patti-master-game",
  "/blog/teen-patti-gold-old-version": "/blog/teen-patti-gold-new-vs-old",
  "/blog/teen-patti-gold-new-version": "/blog/teen-patti-gold-new-vs-old",
  "/games/teen-patti-old-version": "/blog/teen-patti-master-old-vs-new",
  // Old tech-blog pages that have a matching page here
  "/about-us": "/about",
  "/about-techtonis": "/about",
  "/about-us/contact-us": "/contact",
  "/blog/teen-patti-master-new-version": "/blog/teen-patti-master-old-vs-new",
  "/blog/teen-patti-android-game": "/blog/teen-patti-master-download-guide",
  "/blog/teen-patti-master-yono-game-apk": "/blog/teen-patti-master-vs-yono-game",
  "/blog/teen-patti-master-51-bonus": "/blog/teen-patti-master-welcome-bonus",
  "/blog/teen-patti-master-casino": "/",
  "/blog/teen-patti-master-real-cash-game": "/blog/is-teen-patti-master-legal",
};

const nextConfig: NextConfig = {
  // The site has two root layouts (English and Hindi), so the 404 page is app/global-not-found.tsx.
  experimental: { globalNotFound: true },
  async rewrites() {
    return [
      {
        source: "/favicon.ico",
        destination: "/icon.png",
      },
    ];
  },
  async redirects() {
    return [
      // Consolidate the bare domain onto www so search engines index one host.
      // BingSiteAuth.xml stays reachable on the bare domain for Bing verification.
      {
        source: "/:path((?!BingSiteAuth\\.xml$).*)",
        has: [{ type: "host", value: "techtonis.com" }],
        destination: "https://www.techtonis.com/:path",
        permanent: true,
      },
      ...Object.entries(mergedPageRedirects).map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      })),
      ...Object.entries(legacyBlogRedirects).map(([slug, destination]) => ({
        source: `/blog/${slug}`,
        destination,
        permanent: true,
      })),
    ];
  },
  async headers() {
    return [
      {
        // Every page except /embed/ refuses to be framed by other sites.
        source: "/:path((?!embed/).*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        // Embeddable widgets (e.g. the hand rankings chart) may be shown in an iframe on any site.
        source: "/embed/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Content-Security-Policy", value: "frame-ancestors *" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        // Test copies on *.vercel.app must not be indexed as duplicates of techtonis.com.
        // Only matches vercel.app hosts, so www.techtonis.com is unaffected.
        source: "/:path*",
        has: [{ type: "host", value: "(?<sub>.*)\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
