// Extra how-to content for game pages that were short. Rendered on /games/[slug] above the FAQ section.

export type GuideSection = { h: string; p?: string[]; steps?: string[]; list?: { term: string; text: string }[] };

export const GAME_GUIDES: Record<string, GuideSection[]> = {
  "rummy-circle": [
    {
      h: "How to play 13-card rummy on Rummy Circle, step by step",
      steps: [
        "Pick a format and an entry level in the lobby. Each player at the table is dealt 13 cards.",
        "One card is turned face up to start the open pile, and a card is picked at random as the wild joker for the deal.",
        "On your turn, draw one card from the closed deck or the open pile.",
        "Discard one card to the open pile, so you always hold 13 cards.",
        "Keep arranging your cards into sequences and sets. Use the group buttons to drag cards together.",
        "When every card fits a valid group, discard your last card to the Finish slot and declare. The game checks your hand and scores the round.",
      ],
    },
    {
      h: "Sequences and sets explained",
      list: [
        { term: "Pure sequence", text: "Three or more consecutive cards of the same suit with no joker, such as 4♠ 5♠ 6♠. You need at least one to declare." },
        { term: "Impure sequence", text: "Consecutive cards of the same suit where a joker fills a gap, such as 7♥ 8♥ joker." },
        { term: "Set", text: "Three or four cards of the same rank in different suits, such as Q♣ Q♦ Q♥. A joker can complete a set." },
        { term: "Valid hand", text: "At least two sequences (one of them pure), with every other card in sequences or sets." },
      ],
    },
    {
      h: "Points, Pool and Deals rummy compared",
      list: [
        { term: "Points Rummy", text: "A single quick deal. The winner collects points from the other players, which makes it the fastest format." },
        { term: "Pool Rummy", text: "Players stay in across many deals until they reach a points limit (often 101 or 201). The last player left wins the pool." },
        { term: "Deals Rummy", text: "A fixed number of deals is played. The player with the most chips at the end wins." },
      ],
    },
    {
      h: "Tips for new rummy players",
      p: [
        "Build your pure sequence first: without it, even a hand full of sets cannot be declared. Hold middle cards such as 5, 6 and 7, because they connect to more sequences than Aces or Kings.",
        "Discard high cards you are not using early, since each face card counts 10 points if someone else declares. Watch what your opponents pick from the open pile and avoid throwing them the cards they are collecting.",
        "Rummy rewards planning over many turns. If you prefer quick rounds of about a minute, try 3 Patti in the Teen Patti Master lobby as well.",
      ],
    },
  ],
  "teen-patti-gold": [
    {
      h: "How to play Teen Patti Gold, step by step",
      steps: [
        "Choose a table and boot amount in the lobby, or create a private table and share its code with friends.",
        "Every player puts the boot into the pot and is dealt three cards face down.",
        "On your turn, play Blind (without looking at your cards) or Seen (after looking). A Seen player bets at least double what a Blind player bets.",
        "Pack (fold) whenever your hand is weak. Your chips already in the pot stay there.",
        "A Seen player can ask the Seen player before them for a side show to compare hands privately; the weaker hand folds.",
        "When two players are left, either can ask for a Show. The higher hand wins the pot.",
      ],
    },
    {
      h: "Teen Patti Gold hand rankings",
      list: [
        { term: "Trail", text: "Three cards of the same rank, such as A A A. The strongest hand." },
        { term: "Pure Sequence", text: "Three cards in a row of the same suit, such as Q♥ K♥ A♥." },
        { term: "Sequence", text: "Three cards in a row in mixed suits, such as 4♣ 5♦ 6♠." },
        { term: "Colour", text: "Three cards of the same suit that are not in a row." },
        { term: "Pair", text: "Two cards of the same rank." },
        { term: "High Card", text: "Anything else; the highest card decides." },
      ],
    },
    {
      h: "Game modes to try",
      p: [
        "Classic Teen Patti uses the standard rules above and is the best place to start. Joker tables add a wild card that can stand in for any card. In AK47, every Ace, King, 4 and 7 is wild, so strong hands appear more often. Muflis turns the ranking upside down, and the lowest hand wins.",
        "Private tables are the favourite way to play Teen Patti Gold with family during Diwali and other get-togethers, because everyone joins with a simple table code.",
      ],
    },
    {
      h: "Tips for playing well",
      p: [
        "Playing Blind for the first round or two keeps your bets low while others reveal how confident they are. Once you see your cards, continue with a pair or better and pack weak high-card hands early.",
        "Pick a boot amount that suits your chip balance so you can play many hands, and use the free daily chips to practise new variations before taking them to bigger tables.",
      ],
    },
  ],
};
