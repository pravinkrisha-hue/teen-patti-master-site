import type { MetadataRoute } from "next";

// Web app manifest: name, colours and icons used when the site is added to a phone's home screen.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Techtonis: Teen Patti Guides",
    short_name: "Techtonis",
    description: "Independent Teen Patti Master guides: APK download, rules, hand rankings, bonus and support, in English and Hindi.",
    start_url: "/",
    display: "standalone",
    background_color: "#020617",
    theme_color: "#020617",
    lang: "en-IN",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
