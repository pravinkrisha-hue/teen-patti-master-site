import BlogPost, { blogMetadata } from "@/app/components/BlogPost";

const SLUG = "pure-sequence-rummy-hindi";

export const metadata = blogMetadata(SLUG);

export default function Page() {
  return <BlogPost slug={SLUG} />;
}
