import BlogPost, { blogMetadata } from "@/app/components/BlogPost";

const SLUG = "999-teen-patti-hindi";

export const metadata = blogMetadata(SLUG);

export default function Page() {
  return <BlogPost slug={SLUG} />;
}
