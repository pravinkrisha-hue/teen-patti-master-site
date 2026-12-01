// FAQ accordion with no JavaScript: native <details> elements. Sharing name="home-faq" makes it an
// exclusive accordion (opening one closes the others), and every answer stays in the HTML for search
// engines and AI answers.
export type HomeFaq = { id: number; badge: string; q: string; a: string };

export default function FaqAccordion({ faqs }: { faqs: HomeFaq[] }) {
  return (
    <section id="faq" className="max-w-5xl mx-auto px-6 py-16 border-t border-slate-800/80">
      <div className="text-center mb-12">
        <span className="text-[11px] font-black uppercase tracking-widest text-emerald-400 bg-emerald-950/80 border border-emerald-500/30 px-4 py-1.5 rounded-full inline-block mb-3">
          Help &amp; Guidelines
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-200">Questions</span>
        </h2>
        <p className="text-slate-400 text-sm sm:text-base mt-3 max-w-2xl mx-auto leading-relaxed">
          Everything you need to know about Teen Patti Master APK download, ₹51 bonus claims, UPI cashouts, and security.
        </p>
      </div>

      <div className="space-y-3">
        {faqs.map((faq) => (
          <details
            key={faq.id}
            name="home-faq"
            className="group rounded-2xl border transition-all duration-300 overflow-hidden bg-slate-900/80 border-slate-800 hover:border-slate-700 open:bg-[#0c1613] open:border-amber-400/60 open:shadow-[0_4px_25px_rgba(251,191,36,0.1)]"
          >
            <summary className="w-full text-left px-6 py-4 flex items-center justify-between gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hidden sm:inline-block">
                  {faq.badge}
                </span>
                <span className="text-base sm:text-lg font-bold transition-colors text-stone-200 group-open:text-amber-300">
                  {faq.id}. {faq.q}
                </span>
              </div>
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-base font-black flex-shrink-0 transition-all duration-300 select-none bg-slate-800 text-amber-400 border border-slate-700 group-open:bg-amber-400 group-open:text-slate-950 group-open:rotate-45 group-open:border-amber-400 group-open:shadow-[0_0_10px_rgba(251,191,36,0.6)]">
                +
              </div>
            </summary>
            <div className="px-6 pb-5 pt-2 text-sm sm:text-base text-slate-300 leading-relaxed border-t border-slate-800/60 bg-black/20">
              <p>{faq.a}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
