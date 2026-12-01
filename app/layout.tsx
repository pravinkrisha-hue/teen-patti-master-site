import type { Metadata } from "next";
import "./globals.css";
import Footer from "./components/Footer";
import { SHARE_IMAGE } from "./shareImage";
import GoogleAnalytics from "./components/GoogleAnalytics";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.techtonis.com"),
  title: "Teen Patti Master APK Download: New Version 2026 Guide",
  description:
    "Teen Patti Master APK download for the new 2026 version: install steps, game rules, hand rankings, ₹51 welcome bonus and FAQs in English and Hindi. 18+.",
  alternates: {
    canonical: "/",
    languages: { "en-IN": "/", "hi-IN": "/hi", "x-default": "/" },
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body className="bg-slate-950 text-white min-h-screen flex flex-col justify-between antialiased">
        <main className="flex-grow">{children}</main>
        <Footer />
        <GoogleAnalytics />
      </body>
    </html>
  );
}