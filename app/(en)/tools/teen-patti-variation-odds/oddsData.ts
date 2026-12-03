// Exact hand counts for Teen Patti variations, from a full count of every possible hand
// (22,100 three-card hands; 270,725 four-card hands for Best of Four).
// Each hand is placed in the best category it can make, with jokers used to their best effect.

export const HANDS = ["Trail", "Pure Sequence", "Sequence", "Colour", "Pair", "High Card"] as const;

export type Variation = {
  name: string;
  slug: string | null; // rules guide under /blog
  rule: string;
  total: number;
  counts: number[]; // same order as HANDS
};

export const VARIATIONS: Variation[] = [
  { name: "Classic", slug: "teen-patti-probability", rule: "No jokers", total: 22100, counts: [52, 48, 720, 1096, 3744, 16440] },
  { name: "AK47", slug: "ak47-teen-patti", rule: "Every Ace, King, 4 and 7 is wild", total: 22100, counts: [5780, 716, 2292, 1924, 6528, 4860] },
  { name: "Lowest Joker", slug: "joker-teen-patti", rule: "Your lowest card is wild (both, if a pair)", total: 22100, counts: [3796, 1952, 5856, 2624, 7872, 0] },
  { name: "Highest Joker", slug: "joker-teen-patti", rule: "Your highest card is wild (both, if a pair)", total: 22100, counts: [3796, 1936, 5808, 2640, 7920, 0] },
  { name: "Best of Four", slug: "teen-patti-best-of-four", rule: "Four cards dealt, best three count", total: 270725, counts: [2509, 2308, 29052, 41376, 71856, 123624] },
];

export const pct = (n: number, total: number) => ((100 * n) / total).toFixed(2);
