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
          // The page view is queued above; the 180 KB Google script waits until the page is ready for the visitor:
          // one second after the first tap, scroll or key press, or five seconds after load, whichever comes first.
          var loaded = false;
          var events = ["pointerdown", "touchstart", "scroll", "keydown"];
          function load() {
            if (loaded) return;
            loaded = true;
            var s = document.createElement("script");
            s.async = true;
            s.src = "https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}";
            document.head.appendChild(s);
          }
          function soon() {
            events.forEach(function (e) { removeEventListener(e, soon); });
            setTimeout(load, 1000);
          }
          events.forEach(function (e) { addEventListener(e, soon, { passive: true }); });
          function afterLoad() { setTimeout(load, 5000); }
          if (document.readyState === "complete") afterLoad();
          else addEventListener("load", afterLoad, { once: true });
        })();
      `}
    </Script>
  );
}
