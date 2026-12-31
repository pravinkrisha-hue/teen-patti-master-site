import Link from "next/link";

// A compact bar at the top of guides: independent-guide note plus a link to the hand rankings chart.
// Hindi pages pass `hindi` for Hindi text and the Hindi chart.
export default function DownloadBar({ hindi = false }: { hindi?: boolean }) {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-900/70 border border-slate-800 rounded-2xl px-4 py-3">
      <p className="text-xs text-slate-400 text-center sm:text-left">
        {hindi ? (
          <>
            <strong className="text-slate-200">स्वतंत्र गाइड।</strong> तीन पत्ती और rummy के नियम, odds और hand rankings,
            हिंदी और English में मुफ़्त।
          </>
        ) : (
          <>
            <strong className="text-slate-200">Independent guide.</strong> Free rules, odds and hand rankings for Teen
            Patti and rummy, in English and Hindi.
          </>
        )}
      </p>
      <Link
        href={hindi ? "/tools/hand-rankings-chart-hindi" : "/tools/hand-rankings-chart"}
        prefetch={false}
        className="shrink-0 bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-extrabold text-sm px-5 py-2.5 rounded-xl shadow hover:scale-105 transition"
      >
        {hindi ? "हाथों की ranking देखें" : "See the Teen Patti hands chart"}
      </Link>
    </div>
  );
}
