import BlogPost, { blogMetadata } from "@/app/components/BlogPost";

const SLUG = "29-card-game-kaise-khele";

export const metadata = blogMetadata(SLUG);

export default function Page() {
  return <BlogPost slug={SLUG} />;
}
