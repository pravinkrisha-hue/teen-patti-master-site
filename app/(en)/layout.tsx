import "../globals.css";
import SiteShell from "../components/SiteShell";
import { rootMetadata } from "../rootMetadata";

export const metadata = rootMetadata;

// Root layout of the English pages.
export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteShell lang="en-IN">{children}</SiteShell>;
}
