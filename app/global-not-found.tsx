import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "./components/SiteShell";

export const metadata: Metadata = {
  title: "Page not found | Techtonis",
  robots: { index: false, follow: true },
};

// 404 page for addresses that match no page. It has its own frame because the site has two root layouts.
export default function GlobalNotFound() {
  return (
    <SiteShell lang="en-IN">
      <div className="max-w-xl mx-auto px-6 py-24 text-center space-y-4">
        <h1 className="text-3xl font-bold text-white">Page not found</h1>
        <p className="text-slate-400">This address does not match any page on our site.</p>
        <p className="flex justify-center gap-6">
          <Link href="/" className="text-amber-400 underline">Homepage</Link>
          <Link href="/blog" className="text-amber-400 underline">All guides</Link>
        </p>
      </div>
    </SiteShell>
  );
}
