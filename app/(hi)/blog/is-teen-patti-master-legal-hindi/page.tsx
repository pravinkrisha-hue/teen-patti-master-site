import BlogPost, { blogMetadata } from "@/app/components/BlogPost";

const SLUG = "is-teen-patti-master-legal-hindi";

export const metadata = blogMetadata(SLUG);

export default function Page() {
  return <BlogPost slug={SLUG} />;
}
