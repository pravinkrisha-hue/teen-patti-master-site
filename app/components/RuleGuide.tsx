import React from "react";
import Link from "next/link";
import PlayingCard, { type Card } from "@/app/components/PlayingCard";
import Sources, { type SourceId } from "@/content/Sources";
import { updatedMonth } from "@/content/blogs/pageInfo";

// Shared layout for the short rules guides (Call Break, Andar Bahar, Poker, Ludo, card games list).
// Text supports two marks only: **bold** and [label](/path).

export type Block =
  | { p: string }
  | { ul: string[] }
  | { steps: [title: string, text: string][] }
  | { table: { head: string[]; rows: string[][] } }
  | { hands: { name: string; note: string; cards: Card[] }[] };

export type RuleGuideProps = {
  slug: string;
  hindi?: boolean;
  badge: string;
  h1: string;
  intro: string;
  twin: { href: string; label: string };
  answer: string;
  facts: [label: string, value: string][];
  tool?: { h: string; node: React.ReactNode; after?: number }; // after: show it below this many sections (default: below all)
  toc?: boolean;
  sources?: SourceId[];
  sections: { h: string; blocks: Block[] }[];
  faqs: [q: string, a: string][];
};

function rich(text: string): React.ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i} className="text-white">{part.slice(2, -2)}</strong>;
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (link) return <Link key={i} href={link[2]} className="text-amber-400 underline">{link[1]}</Link>;
    return part;
  });
}

function BlockView({ block }: { block: Block }) {
  if ("p" in block) return <p>{rich(block.p)}</p>;
  if ("ul" in block) {
    return (
      <ul className="space-y-2 list-disc pl-6">
        {block.ul.map((t) => <li key={t}>{rich(t)}</li>)}
      </ul>
    );
  }
  if ("steps" in block) {
    return (
      <ol className="grid gap-3 sm:grid-cols-2">
        {block.steps.map(([title, text], i) => (
          <li key={title} className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4 flex gap-3">
            <span className="shrink-0 w-8 h-8 rounded-full bg-amber-500 text-slate-950 font-black flex items-center justify-center">{i + 1}</span>
            <div>
              <h3 className="font-semibold text-white">{title}</h3>
              <p className="text-sm">{rich(text)}</p>
            </div>
          </li>
        ))}
      </ol>
    );
  }
  if ("hands" in block) {
    return (
      <ol className="grid gap-3 sm:grid-cols-2">
        {block.hands.map((h, i) => (
          <li key={h.name} className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4 space-y-2">
            <h3 className="font-semibold text-white"><span className="text-amber-400">{i + 1}.</span> {h.name}</h3>
            <div className="flex flex-wrap gap-1.5">
              {h.cards.map(([rank, suit]) => <PlayingCard key={rank + suit} rank={rank} suit={suit} small />)}
            </div>
            <p className="text-sm text-slate-400">{h.note}</p>
          </li>
        ))}
      </ol>
    );
  }
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-800">
      <table className="w-full text-sm min-w-[480px]">
        <thead className="bg-slate-900/80">
          <tr>{block.table.head.map((h) => <th key={h} className="p-3 text-left text-xs uppercase tracking-wider text-amber-300 font-semibold">{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-slate-800">
          {block.table.rows.map((row) => (
            <tr key={row.join("|")}>
              {row.map((c, i) => <td key={i} className={i === 0 ? "p-3 font-semibold text-white" : "p-3"}>{rich(c)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function RuleGuide({ slug, hindi = false, badge, h1, intro, twin, answer, facts, tool, toc = false, sources, sections, faqs }: RuleGuideProps) {
  const t = hindi
    ? { answer: "सीधा जवाब", faq: "अक्सर पूछे जाने वाले सवाल", other: "Read in English:", foot: "यह गाइड सिर्फ नियम सीखने और मनोरंजन के लिए है।", more: "Responsible Gaming", toc: "इस पेज पर" }
    : { answer: "Short answer", faq: "Frequently asked questions", other: "हिंदी में पढ़ें:", foot: "This guide is for learning the rules and playing for fun.", more: "Responsible Gaming", toc: "On this page" };
  const toolAt = tool?.after ?? sections.length;
  const toolSection = tool && (
    <section id="tool" className="space-y-4 scroll-mt-24">
      <h2 className="text-2xl sm:text-3xl font-bold text-white">{tool.h}</h2>
      {tool.node}
    </section>
  );
  return (
    <article className="max-w-4xl mx-auto py-6 text-slate-300 font-sans leading-relaxed space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
          }),
        }}
      />

      <header className="space-y-5 border-b border-slate-800 pb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
          {badge} • Updated {updatedMonth(slug)}
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">{h1}</h1>
        <p className="text-base sm:text-lg text-slate-400">{rich(intro)}</p>
        <p className="text-sm">
          {t.other}{" "}
          <Link href={twin.href} hrefLang={hindi ? "en-IN" : "hi-IN"} className="text-amber-400 underline">{twin.label}</Link>
        </p>
      </header>

      <section className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-4">
        <h2 className="text-xl font-bold text-amber-300">{t.answer}</h2>
        <p>{rich(answer)}</p>
        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
          {facts.map(([k, v]) => (
            <div key={k} className="bg-slate-950/60 rounded-xl p-3">
              <dt className="text-xs text-slate-400">{k}</dt>
              <dd className="font-semibold text-white">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {toc && (
        <nav aria-label={t.toc} className="space-y-2 text-sm">
          <p className="font-semibold text-white">{t.toc}</p>
          <ul className="grid gap-x-6 gap-y-1 sm:grid-cols-2 list-disc pl-6">
            {sections.map((s, i) => (
              <React.Fragment key={s.h}>
                {tool && toolAt === i && <li><a href="#tool" className="text-amber-400 underline">{tool.h}</a></li>}
                <li><a href={`#part-${i + 1}`} className="text-amber-400 underline">{s.h}</a></li>
              </React.Fragment>
            ))}
          </ul>
        </nav>
      )}

      {sections.map((s, n) => (
        <React.Fragment key={s.h}>
          {toolAt === n && toolSection}
          <section id={toc ? `part-${n + 1}` : undefined} className="space-y-4 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">{s.h}</h2>
            {s.blocks.map((b, i) => <BlockView key={i} block={b} />)}
          </section>
        </React.Fragment>
      ))}
      {toolAt >= sections.length && toolSection}

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">{t.faq}</h2>
        <div className="space-y-3">
          {faqs.map(([q, a]) => (
            <div key={q} className="bg-slate-900/60 p-5 rounded-xl border border-slate-800">
              <h3 className="font-semibold text-white mb-1">{q}</h3>
              <p className="text-sm text-slate-400">{a}</p>
            </div>
          ))}
        </div>
      </section>

      {sources && <Sources ids={sources} lang={hindi ? "hi" : "en"} />}

      <p className="text-xs text-slate-400">
        {t.foot}{" "}
        <Link href="/responsible-gaming" className="text-amber-400 underline">{t.more}</Link>
      </p>
    </article>
  );
}
