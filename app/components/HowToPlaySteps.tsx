// Step-by-step visual of one Teen Patti round (Hindi), drawn in HTML/CSS. Matches the steps written below it
// on the "Teen Patti Master kaise khele" guide.

const STEPS: { icon: string; title: string; text: string }[] = [
  { icon: "🎯", title: "टेबल चुनें", text: "Classic Teen Patti की सबसे कम boot वाली टेबल" },
  { icon: "🪙", title: "Boot और 3 पत्ते", text: "सबका boot पॉट में, हर खिलाड़ी को 3 पत्ते उल्टे" },
  { icon: "🙈", title: "Blind चलें", text: "पत्ते देखे बिना, Seen खिलाड़ी का आधा दांव" },
  { icon: "👀", title: "Seen होकर Chaal", text: "पत्ते देखकर, Blind दांव का कम से कम दोगुना" },
  { icon: "🤝", title: "Side Show", text: "पिछले Seen खिलाड़ी से चुपचाप पत्ते मिलाएँ" },
  { icon: "🏆", title: "आखिरी Show", text: "दो खिलाड़ी बचें तो पत्ते खुलते हैं, बड़ा हाथ पॉट जीतता है" },
];

export default function HowToPlaySteps() {
  return (
    <figure
      lang="hi"
      aria-label="Teen Patti की एक बाज़ी, कदम-दर-कदम"
      className="bg-gradient-to-b from-emerald-950/80 to-slate-950 border border-emerald-800/60 rounded-2xl p-4 sm:p-6 space-y-4"
    >
      <ol className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {STEPS.map((s, i) => (
          <li key={s.title} className="relative bg-emerald-900/30 border border-emerald-800/50 rounded-xl p-4 space-y-1">
            <span className="absolute -top-2.5 -left-2.5 w-7 h-7 rounded-full bg-amber-400 text-slate-950 font-black text-sm flex items-center justify-center shadow">
              {i + 1}
            </span>
            <span className="block text-2xl" aria-hidden="true">{s.icon}</span>
            <span className="block font-bold text-white">{s.title}</span>
            <span className="block text-sm text-emerald-100/80 leading-snug">{s.text}</span>
          </li>
        ))}
      </ol>
      <figcaption className="text-xs text-slate-400 text-center">
        किसी भी बारी में <strong className="text-slate-200">Pack</strong> करके बाज़ी छोड़ सकते हैं। हर कदम नीचे विस्तार से समझाया गया है।
      </figcaption>
    </figure>
  );
}
