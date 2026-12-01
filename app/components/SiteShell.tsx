import Footer from "./Footer";
import GoogleAnalytics from "./GoogleAnalytics";

// The <html> frame around every page. Each root layout passes its own language.
export default function SiteShell({ lang, children }: Readonly<{ lang: "en-IN" | "hi-IN"; children: React.ReactNode }>) {
  return (
    <html lang={lang}>
      <body className="bg-slate-950 text-white min-h-screen flex flex-col justify-between antialiased">
        <main className="flex-grow">{children}</main>
        {/* The footer is in English on every page. */}
        <div lang={lang === "hi-IN" ? "en-IN" : undefined}>
          <Footer />
        </div>
        <GoogleAnalytics />
      </body>
    </html>
  );
}
