import type { Card, Suit } from "@/app/components/PlayingCard";

const RANKS = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
const suited = (suit: Suit): Card[] => RANKS.map((rank) => [rank, suit]);

// All 52 cards by suit, for the playing card names guides (EN+HI).
export const FULL_PACK = { "♠": suited("♠"), "♥": suited("♥"), "♦": suited("♦"), "♣": suited("♣") };
