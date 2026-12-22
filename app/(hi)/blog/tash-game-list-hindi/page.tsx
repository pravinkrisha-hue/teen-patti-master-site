import BlogPost, { blogMetadata } from "@/app/components/BlogPost";

const SLUG = "tash-game-list-hindi";

export const metadata = blogMetadata(SLUG);

export default function Page() {
  return <BlogPost slug={SLUG} />;
}
