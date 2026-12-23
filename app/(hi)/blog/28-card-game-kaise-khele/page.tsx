import BlogPost, { blogMetadata } from "@/app/components/BlogPost";

const SLUG = "28-card-game-kaise-khele";

export const metadata = blogMetadata(SLUG);

export default function Page() {
  return <BlogPost slug={SLUG} />;
}
