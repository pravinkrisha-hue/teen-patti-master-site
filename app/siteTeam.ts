// Single source of truth for the editorial team, contact details and trust pages.
export const SITE_URL = "https://www.techtonis.com";
export const SITE_NAME = "Techtonis";
export const SITE_DESCRIPTION =
  "Techtonis is an independent guide to Indian card games: Teen Patti rules, hand odds, APK safety checks and what India's 2025 online gaming law means for players. We are not the publisher of any app we cover.";

// Shown on Contact, Privacy, Terms and Disclaimer, and in the Organization schema.
// Temporary until support@techtonis.com has mail (MX) records; switch back then.
export const CONTACT_EMAIL = "teenpattimm3@gmail.com";

export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  initials: string;
  image?: string;
  bio: string;
  // What this person does in practice: shown on the author page.
  expertise: string[];
  // Public profiles (LinkedIn, X, YouTube...). Add real links here; they become schema "sameAs".
  sameAs: string[];
};

export const AUTHOR = {
  slug: "rohan-mehta",
  name: "Rohan Mehta",
  role: "Lead Gaming Editor",
  initials: "RM",
  image: "/rohan.webp",
  bio: "Rohan covers Indian card games — Teen Patti, Rummy and Poker — with a focus on rules, hand probabilities, app installation safety and responsible bankroll habits.",
  expertise: ["Teen Patti and Rummy rules", "Hand probabilities and odds", "APK installation safety", "India's 2025 online gaming law"],
  // His LinkedIn is under his real name, with the headline "writes as Rohan Mehta" and a link back to this page.
  sameAs: ["https://www.linkedin.com/in/bhanbhai-aditya-724100344/"] as string[],
} satisfies TeamMember;

export const REVIEWER = {
  slug: "sunil-sharma",
  name: "Sunil Sharma",
  role: "QA Tester",
  initials: "SS",
  bio: "Sunil is the team tester. He installs and tests each app on real Android devices, checks download links, bonus steps and payment flows, and verifies every guide before it is published or updated.",
  expertise: ["Testing apps on real Android devices", "Checking install steps and APK warnings", "Verifying bonus and payment flows"],
  // TODO: add Sunil's photo (image) and real public profile links.
  sameAs: [] as string[],
} satisfies TeamMember;

export const TEAM: TeamMember[] = [AUTHOR, REVIEWER];

export const LAST_REVIEWED = "2026-11-28";

export const authorUrl = (m: TeamMember) => `${SITE_URL}/authors/${m.slug}`;

export function personSchema(m: TeamMember) {
  return {
    "@type": "Person",
    "@id": `${authorUrl(m)}#person`,
    name: m.name,
    jobTitle: m.role,
    url: authorUrl(m),
    ...(m.image ? { image: `${SITE_URL}${m.image}` } : {}),
    description: m.bio,
    knowsAbout: m.expertise,
    worksFor: { "@id": `${SITE_URL}/#organization` },
    ...(m.sameAs.length ? { sameAs: m.sameAs } : {}),
  };
}

// The brand's official profiles. The Organization schema lists them as "sameAs" and the footer links to them, so
// Google and AI engines connect them to this site. Add a profile only once it exists and the site's team runs it.
export const SOCIAL_LINKS: { name: string; url: string }[] = [
  { name: "YouTube", url: "https://www.youtube.com/@techtonisguide" },
  { name: "X", url: "https://x.com/techtonisguide" },
  { name: "Pinterest", url: "https://www.pinterest.com/techtonisguide/" },
  { name: "DEV", url: "https://dev.to/techtonis" },
];
export const SOCIAL_PROFILES: string[] = SOCIAL_LINKS.map((l) => l.url);

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  ...(SOCIAL_PROFILES.length ? { sameAs: SOCIAL_PROFILES } : {}),
  logo: { "@type": "ImageObject", url: `${SITE_URL}/icon.png`, width: 512, height: 512 },
  description: SITE_DESCRIPTION,
  email: CONTACT_EMAIL,
  contactPoint: { "@type": "ContactPoint", contactType: "editorial", email: CONTACT_EMAIL, availableLanguage: ["English", "Hindi"] },
  publishingPrinciples: `${SITE_URL}/about#editorial-policy`,
  areaServed: "IN",
  knowsAbout: ["Teen Patti", "Indian Rummy", "Card game probability", "Online Gaming Act 2025"],
};

// Short reference used inside Article schema.
export const publisherRef = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  logo: { "@type": "ImageObject", url: `${SITE_URL}/icon.png` },
};
