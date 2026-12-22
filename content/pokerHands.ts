import type { Card } from "@/app/components/PlayingCard";

// 5-card poker hands out of 2,598,960 (counts sum to the total).
export const POKER_HANDS: { name: string; en: string; hi: string; ways: string; pct: string; cards: Card[] }[] = [
  { name: "Royal Flush", en: "A, K, Q, J, 10 of one suit", hi: "एक ही रंग के A, K, Q, J, 10", ways: "4", pct: "0.00015%", cards: [["A", "♠"], ["K", "♠"], ["Q", "♠"], ["J", "♠"], ["10", "♠"]] },
  { name: "Straight Flush", en: "Five in a row, one suit", hi: "एक ही रंग के लगातार 5 पत्ते", ways: "36", pct: "0.0014%", cards: [["9", "♥"], ["8", "♥"], ["7", "♥"], ["6", "♥"], ["5", "♥"]] },
  { name: "Four of a Kind", en: "Four cards of one rank", hi: "एक ही नंबर के 4 पत्ते", ways: "624", pct: "0.024%", cards: [["Q", "♠"], ["Q", "♥"], ["Q", "♦"], ["Q", "♣"], ["4", "♠"]] },
  { name: "Full House", en: "Three of one rank and two of another", hi: "एक नंबर के 3 और दूसरे के 2 पत्ते", ways: "3,744", pct: "0.14%", cards: [["K", "♠"], ["K", "♥"], ["K", "♦"], ["7", "♣"], ["7", "♠"]] },
  { name: "Flush", en: "Five of one suit, not in a row", hi: "एक ही रंग के 5 पत्ते, लगातार नहीं", ways: "5,108", pct: "0.20%", cards: [["A", "♦"], ["J", "♦"], ["8", "♦"], ["5", "♦"], ["2", "♦"]] },
  { name: "Straight", en: "Five in a row, mixed suits", hi: "लगातार 5 पत्ते, अलग-अलग रंग", ways: "10,200", pct: "0.39%", cards: [["10", "♣"], ["9", "♥"], ["8", "♠"], ["7", "♦"], ["6", "♣"]] },
  { name: "Three of a Kind", en: "Three cards of one rank", hi: "एक ही नंबर के 3 पत्ते", ways: "54,912", pct: "2.11%", cards: [["8", "♠"], ["8", "♥"], ["8", "♦"], ["K", "♣"], ["3", "♠"]] },
  { name: "Two Pair", en: "Two different pairs", hi: "दो अलग-अलग जोड़ियाँ", ways: "123,552", pct: "4.75%", cards: [["J", "♠"], ["J", "♥"], ["5", "♦"], ["5", "♣"], ["A", "♠"]] },
  { name: "One Pair", en: "Two cards of one rank", hi: "एक ही नंबर के 2 पत्ते", ways: "1,098,240", pct: "42.26%", cards: [["A", "♥"], ["A", "♣"], ["9", "♦"], ["6", "♠"], ["2", "♣"]] },
  { name: "High Card", en: "None of the above; the highest card counts", hi: "ऊपर का कुछ न बने तो सबसे बड़ा पत्ता", ways: "1,302,540", pct: "50.12%", cards: [["K", "♦"], ["10", "♠"], ["7", "♥"], ["4", "♣"], ["2", "♦"]] },
];
