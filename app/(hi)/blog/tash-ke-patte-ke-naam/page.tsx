import BlogPost, { blogMetadata } from "@/app/components/BlogPost";

const SLUG = "tash-ke-patte-ke-naam";

export const metadata = blogMetadata(SLUG);

export default function Page() {
  return <BlogPost slug={SLUG} />;
}
