// Teen Patti hand evaluation and odds, shared by the odds calculator.
// Rules match the site's guides: Trail > Pure Sequence > Sequence > Colour > Pair > High Card;
// A-K-Q is the top sequence, A-2-3 the second, K-Q-J next, down to 4-3-2; K-A-2 is not a sequence.

export const RANKS = ["A", "K", "Q", "J", "10", "9", "8", "7", "6", "5", "4", "3", "2"] as const;
export const SUITS = ["♠", "♥", "♦", "♣"] as const;
export type Rank = (typeof RANKS)[number];
export type SuitSymbol = (typeof SUITS)[number];
export type PlayCard = { rank: Rank; suit: SuitSymbol };

export const HAND_NAMES = ["High Card", "Pair", "Colour", "Sequence", "Pure Sequence", "Trail"] as const;
export type HandName = (typeof HAND_NAMES)[number];

const VALUE: Record<Rank, number> = { A: 14, K: 13, Q: 12, J: 11, "10": 10, "9": 9, "8": 8, "7": 7, "6": 6, "5": 5, "4": 4, "3": 3, "2": 2 };

export const DECK: PlayCard[] = SUITS.flatMap((suit) => RANKS.map((rank) => ({ rank, suit })));

// Returns a number where a higher score means a stronger hand. Equal scores are a tie.
export function scoreHand(hand: PlayCard[]): { score: number; name: HandName } {
  const v = hand.map((c) => VALUE[c.rank]).sort((a, b) => b - a);
  const sameSuit = hand[0].suit === hand[1].suit && hand[1].suit === hand[2].suit;
  const isAKQ = v[0] === 14 && v[1] === 13 && v[2] === 12;
  const isA23 = v[0] === 14 && v[1] === 3 && v[2] === 2;
  const isRun = v[0] - v[1] === 1 && v[1] - v[2] === 1;
  const seqKey = isAKQ ? 100 : isA23 ? 99 : isRun ? v[0] : 0;
  const pack = (cat: number, a: number, b = 0, c = 0) => cat * 1e8 + a * 1e4 + b * 1e2 + c;

  if (v[0] === v[2]) return { score: pack(5, v[0]), name: "Trail" };
  if (seqKey && sameSuit) return { score: pack(4, seqKey), name: "Pure Sequence" };
  if (seqKey) return { score: pack(3, seqKey), name: "Sequence" };
  if (sameSuit) return { score: pack(2, v[0], v[1], v[2]), name: "Colour" };
  if (v[0] === v[1]) return { score: pack(1, v[0], v[2]), name: "Pair" };
  if (v[1] === v[2]) return { score: pack(1, v[1], v[0]), name: "Pair" };
  return { score: pack(0, v[0], v[1], v[2]), name: "High Card" };
}

function forEachHand(cards: PlayCard[], fn: (h: PlayCard[]) => void) {
  for (let i = 0; i < cards.length; i++)
    for (let j = i + 1; j < cards.length; j++)
      for (let k = j + 1; k < cards.length; k++) fn([cards[i], cards[j], cards[k]]);
}

const same = (a: PlayCard, b: PlayCard) => a.rank === b.rank && a.suit === b.suit;

export type Odds = {
  name: HandName;
  // Against one opponent holding any 3 of the other 49 cards.
  win: number; tie: number; lose: number; opponentHands: number;
  // Among all 22,100 possible hands: how many are weaker than this one.
  weakerThan: number; allHands: number;
};

export function handOdds(hand: PlayCard[]): Odds {
  const mine = scoreHand(hand).score;
  const rest = DECK.filter((c) => !hand.some((h) => same(h, c)));
  let win = 0, tie = 0, lose = 0;
  forEachHand(rest, (h) => {
    const s = scoreHand(h).score;
    if (s < mine) win++;
    else if (s === mine) tie++;
    else lose++;
  });
  let weaker = 0, all = 0;
  forEachHand(DECK, (h) => {
    all++;
    if (scoreHand(h).score < mine) weaker++;
  });
  return { name: scoreHand(hand).name, win, tie, lose, opponentHands: win + tie + lose, weakerThan: weaker, allHands: all };
}

// How many of the 22,100 hands fall in each category (used to self-check against the guides).
export function categoryCounts(): Record<HandName, number> {
  const out = Object.fromEntries(HAND_NAMES.map((n) => [n, 0])) as Record<HandName, number>;
  forEachHand(DECK, (h) => out[scoreHand(h).name]++);
  return out;
}
