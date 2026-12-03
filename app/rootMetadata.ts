import type { Metadata } from "next";
import { SHARE_IMAGE } from "./shareImage";

// Defaults shared by the English and Hindi root layouts.
export const rootMetadata: Metadata = {
  metadataBase: new URL("https://www.techtonis.com"),
  title: "Teen Patti Master APK Download: New Version 2026 Guide",
  description:
    "Teen Patti Master APK download for the new 2026 version: install steps, game rules, hand rankings, ₹51 welcome bonus and FAQs in English and Hindi. 18+.",
  alternates: {
    canonical: "/",
    languages: { "en-IN": "/", "hi-IN": "/hi", "x-default": "/" },
    types: { "application/rss+xml": [{ url: "/rss.xml", title: "Techtonis guides (RSS)" }] },
  },
  // Let search engines show large image previews and full-length snippets.
  // vercel.app copies stay noindex through the X-Robots-Tag header in next.config.ts.
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Techtonis",
    locale: "en_IN",
    title: "Teen Patti Master APK Download: New Version 2026 Guide",
    description:
      "Teen Patti Master APK download for the new 2026 version: install steps, game rules, hand rankings, ₹51 welcome bonus and FAQs in English and Hindi. 18+.",
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Teen Patti Master APK Download: New Version 2026 Guide",
    description:
      "Teen Patti Master APK download for the new 2026 version: install steps, game rules, hand rankings, ₹51 welcome bonus and FAQs in English and Hindi. 18+.",
    images: [SHARE_IMAGE],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
    ],
    shortcut: "/icon.png",
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
};
