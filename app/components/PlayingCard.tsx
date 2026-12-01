// One playing card drawn in HTML/CSS (sharp at any size, no image file). Shared by the Teen Patti hand chart
// and the rummy hands chart. Pass suit "J" for a joker card.

export type Suit = "♠" | "♥" | "♦" | "♣" | "J";
export type Card = [rank: string, suit: Suit];

const red = (s: string) => s === "♥" || s === "♦";

export default function PlayingCard({ rank, suit, small = false }: { rank: string; suit: Suit; small?: boolean }) {
  const size = small ? "w-9 h-[3.25rem] sm:w-10 sm:h-14" : "w-11 h-16 sm:w-12 sm:h-[4.4rem]";
  if (suit === "J") {
    return (
      <span
        className={`relative inline-flex flex-col items-center justify-center ${size} rounded-md bg-gradient-to-b from-violet-100 to-white shadow-md border border-violet-300 text-violet-700 font-black leading-none`}
        aria-label="Joker"
      >
        <span className={small ? "text-base" : "text-xl"}>🃏</span>
        <span className="text-[8px] tracking-wider mt-0.5">JOKER</span>
      </span>
    );
  }
  return (
    <span
      className={`relative inline-flex flex-col justify-between ${size} rounded-md bg-white shadow-md border border-slate-300 px-1 py-0.5 font-bold leading-none ${
        red(suit) ? "text-red-600" : "text-slate-900"
      }`}
    >
      <span className={small ? "text-[11px]" : "text-[13px]"}>{rank}</span>
      <span className={`${small ? "text-base" : "text-xl"} self-center`}>{suit}</span>
      <span className={`${small ? "text-[11px]" : "text-[13px]"} self-end rotate-180`}>{rank}</span>
    </span>
  );
}
