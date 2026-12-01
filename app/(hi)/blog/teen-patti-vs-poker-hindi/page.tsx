import BlogPost, { blogMetadata } from "@/app/components/BlogPost";

const SLUG = "teen-patti-vs-poker-hindi";

export const metadata = blogMetadata(SLUG);

export default function Page() {
  return <BlogPost slug={SLUG} />;
}
