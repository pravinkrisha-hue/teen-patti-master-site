import BlogPost, { blogMetadata } from "@/app/components/BlogPost";

const SLUG = "2-logon-ke-liye-tash-ke-khel";

export const metadata = blogMetadata(SLUG);

export default function Page() {
  return <BlogPost slug={SLUG} />;
}
