import "../globals.css";
import SiteShell from "../components/SiteShell";
import { rootMetadata } from "../rootMetadata";

export const metadata = rootMetadata;

// Root layout of the Hindi pages.
export default function HindiLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteShell lang="hi-IN">{children}</SiteShell>;
}
