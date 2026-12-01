import BlogPost, { blogMetadata } from "@/app/components/BlogPost";

const SLUG = "teen-patti-master-kaise-khele";

export const metadata = blogMetadata(SLUG);

export default function Page() {
  return <BlogPost slug={SLUG} />;
}
