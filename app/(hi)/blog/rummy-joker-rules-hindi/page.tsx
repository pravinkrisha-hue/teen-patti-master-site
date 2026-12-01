import BlogPost, { blogMetadata } from "@/app/components/BlogPost";

const SLUG = "rummy-joker-rules-hindi";

export const metadata = blogMetadata(SLUG);

export default function Page() {
  return <BlogPost slug={SLUG} />;
}
