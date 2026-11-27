'use client';

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export type GameCard = {
  id: number;
  slug: string;
  name: string;
  category: string;
  icon: string;
  description: string;
};

// The only interactive part of the home page: the game search box and the filtered grid.
export default function GameSearchGrid({ games }: { games: GameCard[] }) {
  const [searchTerm, setSearchTerm] = useState("");
  const q = searchTerm.toLowerCase();
  const filteredGames = games.filter(
    (game) => game.name.toLowerCase().includes(q) || game.category.toLowerCase().includes(q)
  );

  return (
    <>
      <div className="max-w-md mx-auto px-4 -mt-4 mb-6">
        <input
          type="text"
          placeholder="Search your favorite game..."
          aria-label="Search games"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-slate-800 text-white px-5 py-3 rounded-full border border-slate-700 focus:border-amber-400 focus:outline-none shadow-inner"
        />
      </div>

      <section id="games" className="max-w-6xl mx-auto px-6 py-8">
        <h2 className="text-2xl font-bold mb-6 text-amber-300 border-b border-slate-800 pb-3 flex items-center gap-2">
          🔥 Card Game Apps We Cover ({filteredGames.length})
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredGames.map((game) => (
            <div
              key={game.id}
              className="bg-slate-900 rounded-2xl p-5 border border-slate-800 hover:border-amber-400 transition-all duration-300 shadow-xl flex flex-col justify-between"
            >
              <div>
                <Link href={`/games/${game.slug}`} className="flex items-center gap-4 mb-3 group">
                  <div className="w-14 h-14 rounded-xl overflow-hidden border border-amber-500/30 flex-shrink-0 relative bg-slate-800 shadow-md group-hover:scale-105 transition-transform">
                    <Image src={game.icon} alt={game.name} fill sizes="56px" className="object-cover" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white leading-snug group-hover:text-amber-400 transition-colors">
                      {game.name}
                    </h3>
                    <span className="text-xs text-amber-400/90 bg-amber-400/10 border border-amber-400/20 px-2 py-0.5 rounded mt-1 inline-block">
                      {game.category}
                    </span>
                  </div>
                </Link>

                <p className="text-xs font-semibold text-gray-200 leading-relaxed min-h-[36px]">{game.description}</p>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex justify-between items-center mt-4">
                <span className="text-xs text-gray-500">Independent guide</span>
                <Link
                  href={`/games/${game.slug}`}
                  className="border border-slate-700 hover:border-amber-400 text-gray-300 hover:text-white px-3 py-2 rounded-xl text-xs font-semibold transition"
                >
                  Read guide
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
