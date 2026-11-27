import { BLOG_ANSWERS, HINDI_SLUGS } from "@/content/blogs/blogMeta";

// Answer-first box placed right under each article's H1: the text Google snippets and AI assistants quote.
export default function QuickAnswer({ slug }: { slug: string }) {
  const answer = BLOG_ANSWERS[slug];
  if (!answer) return null;
  const hindi = HINDI_SLUGS.has(slug);
  return (
    <section
      aria-label={hindi ? "छोटा जवाब" : "Quick answer"}
      className="not-prose my-5 text-left bg-emerald-950/40 border border-emerald-500/30 rounded-2xl p-4 sm:p-5 text-sm sm:text-base leading-relaxed text-slate-200"
    >
      <p>
        <strong className="text-emerald-300">{hindi ? "छोटा जवाब: " : "Quick answer: "}</strong>
        {answer}
      </p>
    </section>
  );
}
