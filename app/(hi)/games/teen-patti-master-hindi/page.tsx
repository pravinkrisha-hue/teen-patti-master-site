import HindiGamePage, { hindiGameMetadata } from "@/app/components/HindiGamePage";

const SLUG = "teen-patti-master-hindi";

export const metadata = hindiGameMetadata(SLUG);

export default function Page() {
  return <HindiGamePage slug={SLUG} />;
}
