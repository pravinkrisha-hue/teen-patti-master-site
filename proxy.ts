// Before this site, techtonis.com was a WordPress tech blog (2022–2025) and then an online shop (2026). The Internet Archive lists about 830
// old URLs from that time, under the sections below. None of them exist on this site, so we answer
// "410 Gone" instead of "404 Not Found": it tells search engines the pages were removed on purpose,
// so they leave the index faster. No current route lives under these prefixes.
//
// Next.js 16 calls middleware "Proxy" (see node_modules/next/dist/docs/01-app/01-getting-started/16-proxy.md).

const GONE_PAGE = `<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Page removed - Teen Patti Master APK</title><style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#020617;color:#e2e8f0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;padding:24px}main{max-width:480px;text-align:center}h1{color:#fbbf24;font-size:1.6rem;margin:0 0 12px}a{color:#fbbf24}</style></head><body><main><h1>This page has moved on</h1><p>This address belonged to an older website and is no longer here. You&#39;ll find all our Teen Patti Master guides on the homepage.</p><p><a href="/">Go to the homepage</a> &middot; <a href="/blog">All guides</a></p></main></body></html>`;

export function proxy() {
  return new Response(GONE_PAGE, {
    status: 410,
    headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex", "Cache-Control": "public, max-age=86400" },
  });
}

export const config = {
  matcher: [
    // old WordPress tech-blog sections
    "/tech-news/:path*",
    "/how-to/:path*",
    "/news/:path*",
    "/best-products/:path*",
    "/tag/:path*",
    "/category/:path*",
    "/author/:path*",
    "/web-stories/:path*",
    "/feed/:path*",
    // WordPress system paths
    "/wp-json/:path*",
    "/wp-admin/:path*",
    "/wp-content/:path*",
    "/wp-includes/:path*",
    "/wp-login.php",
    "/xmlrpc.php",
    // old online shop on this domain (2026): Shopify-style paths
    "/pages/:path*",
    "/products/:path*",
    "/collections/:path*",
    "/policies/:path*",
    "/account/:path*",
    "/account",
    "/cart/:path*",
    "/cart",
    "/search/:path*",
    "/index.html",
  ],
};
