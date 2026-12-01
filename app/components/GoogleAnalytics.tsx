import Script from "next/script";

// Google Analytics 4 for www.techtonis.com. The Measurement ID is public (it ships in every page).
export const GA_MEASUREMENT_ID = "G-8X8PME0PK1";

// Only the live domain sends data, so localhost and *.vercel.app test copies don't mix into the reports.
export default function GoogleAnalytics() {
  return (
    <Script id="ga4-init" strategy="afterInteractive">
      {`
        (function () {
          if (location.hostname !== "www.techtonis.com") return;
          window.dataLayer = window.dataLayer || [];
          window.gtag = function () { dataLayer.push(arguments); };
          gtag("js", new Date());
          gtag("config", "${GA_MEASUREMENT_ID}");
          var s = document.createElement("script");
          s.async = true;
          s.src = "https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}";
          document.head.appendChild(s);
        })();
      `}
    </Script>
  );
}
