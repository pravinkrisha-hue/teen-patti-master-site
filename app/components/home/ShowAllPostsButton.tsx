"use client";

import { useState } from "react";

// "Read All Blog Posts" toggle for the homepage guide grid. Every card is server-rendered; the extra ones carry
// data-extra-post and start hidden. This island only flips their visibility and the "7 of N" count.
export default function ShowAllPostsButton({ shownByDefault, total }: { shownByDefault: number; total: number }) {
  const [all, setAll] = useState(false);

  return (
    <button
      type="button"
      aria-expanded={all}
      aria-controls="posts-grid"
      onClick={() => {
        const next = !all;
        setAll(next);
        document.querySelectorAll<HTMLElement>("[data-extra-post]").forEach((card) => card.classList.toggle("hidden", !next));
        const count = document.getElementById("posts-count");
        if (count) count.textContent = String(next ? total : shownByDefault);
      }}
      className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl font-bold text-sm sm:text-base text-emerald-950 bg-[#FAF9F6] border-2 border-[#2D735C] hover:bg-[#E5F0EA] shadow-md hover:shadow-xl transition-all duration-300 group cursor-pointer"
    >
      <span>{all ? "Show Less Articles ↑" : "Read All Blog Posts 📚"}</span>
      <span className="text-[#2D735C] group-hover:translate-x-1 transition-transform font-black">{all ? "←" : "→"}</span>
    </button>
  );
}
