import BlogPost, { blogMetadata } from "@/app/components/BlogPost";

const SLUG = "mendicot-kaise-khele";

export const metadata = blogMetadata(SLUG);

export default function Page() {
  return <BlogPost slug={SLUG} />;
}
