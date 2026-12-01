import { myArticles } from "@/content/blogs/allBlogs";
import { HINDI_SLUGS } from "@/content/blogs/blogMeta";
import BlogPost, { blogMetadata } from "@/app/components/BlogPost";

type Props = { params: Promise<{ slug: string }> };

// Hindi guides have their own routes in app/(hi)/blog, so their <html> tag says hi-IN.
export function generateStaticParams() {
  return Object.keys(myArticles)
    .filter((slug) => !HINDI_SLUGS.has(slug))
    .map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  return blogMetadata((await params).slug);
}

export default async function BlogPostPage({ params }: Props) {
  return <BlogPost slug={(await params).slug} />;
}
