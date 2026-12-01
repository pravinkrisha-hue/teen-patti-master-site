"use client";

// Search box for the homepage app grid. The cards themselves are server-rendered (so every card stays in the HTML
// for search engines); this small island only shows or hides cards marked with data-game and updates the count.
export default function GameSearchInput() {
  return (
    <input
      type="search"
      id="game-search"
      aria-label="Search apps"
      placeholder="Search your favorite game..."
      onChange={(e) => {
        const q = e.target.value.trim().toLowerCase();
        let shown = 0;
        document.querySelectorAll<HTMLElement>("[data-game]").forEach((card) => {
          const match = (card.dataset.game ?? "").includes(q);
          card.classList.toggle("hidden", !match);
          if (match) shown++;
        });
        const count = document.getElementById("games-count");
        if (count) count.textContent = String(shown);
      }}
      className="w-full bg-slate-800 text-white px-5 py-3 rounded-full border border-slate-700 focus:border-amber-400 focus:outline-none shadow-inner"
    />
  );
}
