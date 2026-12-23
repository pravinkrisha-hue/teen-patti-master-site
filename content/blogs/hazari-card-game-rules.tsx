import RuleGuide from "@/app/components/RuleGuide";

export default function HazariCardGameRules() {
  return (
    <RuleGuide
      slug="hazari-card-game-rules"
      badge="Card game rules"
      h1="Hazari Card Game Rules: How to Play the 1000 Points Game"
      intro="Hazari is a four-player card game where you split 13 cards into four groups and compare them one by one. The groups rank just like Teen Patti hands, so it is easy to pick up if you know 3 Patti. The name means a thousand, and the first player to 1,000 points ends the game."
      twin={{ href: "/blog/hazari-card-game-kaise-khele", label: "हज़ारी कैसे खेलें (हिंदी गाइड)" }}
      answer="Each of the 4 players gets 13 cards and splits them into groups of **3, 3, 3 and 4**, strongest first. Everyone shows their first group, and the best one takes all the cards played. Repeat for the other groups. A, K, Q, J and 10 are worth **10 points each**, and 2 to 9 are worth **5 each**, so every deal has 360 points. When someone reaches **1,000**, the highest total wins."
      facts={[["Players", "4, no partners"], ["Cards", "52, 13 each"], ["Groups", "3 + 3 + 3 + 4"], ["Target", "1,000 points"]]}
      sections={[
        {
          h: "Hazari hand rankings, highest to lowest",
          blocks: [
            { p: "The order is the same as in Teen Patti. A higher type always beats a lower one." },
            { hands: [
              { name: "Troy (Trail)", note: "Three cards of the same rank. A-A-A is the best.", cards: [["A", "♠"], ["A", "♥"], ["A", "♦"]] },
              { name: "Colour Run (Pure Sequence)", note: "Three in a row in one suit. A-K-Q is highest, then A-2-3.", cards: [["K", "♥"], ["Q", "♥"], ["J", "♥"]] },
              { name: "Run (Sequence)", note: "Three in a row in mixed suits.", cards: [["10", "♣"], ["9", "♠"], ["8", "♦"]] },
              { name: "Colour", note: "Three cards of one suit, not in a row.", cards: [["K", "♣"], ["9", "♣"], ["3", "♣"]] },
              { name: "Pair", note: "Two cards of the same rank.", cards: [["7", "♠"], ["7", "♦"], ["4", "♣"]] },
              { name: "Indi (High Card)", note: "None of the above. The highest card decides.", cards: [["A", "♦"], ["10", "♠"], ["4", "♥"]] },
            ] },
            { p: "New to these hands? Our [Teen Patti sequence list](/blog/teen-patti-sequence-list-english) shows every one in order, and the [hand rankings chart](/tools/hand-rankings-chart) is free to print." },
          ],
        },
        {
          h: "How to play Hazari step by step",
          blocks: [
            { steps: [
              ["Deal 13 cards each", "Use a full 52-card pack without jokers. Deal and play go anticlockwise."],
              ["Make four groups", "Split your cards into 3, 3, 3 and 4. The strongest group goes first and the weakest is the group of 4."],
              ["Say \"up\"", "Call it when you are done. After that you cannot change your groups."],
              ["Show the first group", "The player on the dealer's right starts, then the others show theirs in turn."],
              ["Take the cards", "The best group collects all 12 cards and leads the next round."],
              ["Finish with the 4s", "In the last round everyone shows 4 cards. The best 3 of the 4 count, and the winner takes all 16."],
            ] },
            { p: "If two groups are exactly equal, the one shown later wins." },
          ],
        },
        {
          h: "Example: how to split 13 cards",
          blocks: [
            { table: { head: ["Group", "Cards", "Type"], rows: [
              ["1st", "A♠ A♥ A♦", "Troy"],
              ["2nd", "K♥ Q♥ J♥", "Colour Run"],
              ["3rd", "10♣ 9♠ 8♦", "Run"],
              ["4th (4 cards)", "7♠ 7♦ 4♣ 2♥", "Pair"],
            ] } },
            { p: "The groups must go from strong to weak. You cannot hide a stronger group in the last four cards." },
          ],
        },
        {
          h: "How Hazari points are counted",
          blocks: [
            { table: { head: ["Cards", "Points each", "Total in the pack"], rows: [
              ["A, K, Q, J, 10", "10", "200"],
              ["9 to 2", "5", "160"],
              ["All 52 cards", "", "360"],
            ] } },
            { p: "Count the points in the cards you collected and add them to your total. If the four scores for a deal do not add up to 360, count again. A game usually takes several deals, because one deal has only 360 points to share." },
          ],
        },
        {
          h: "Tips to win at Hazari",
          blocks: [
            { ul: [
              "**Balance your groups.** Three good groups usually collect more than one great group and three weak ones.",
              "**Look for runs first.** Then see if one card can move to turn a run into a colour run.",
              "**Do not waste a big card.** With A-A in a pair, a small third card is often enough.",
              "**Think about the last round.** It has 16 cards, so a decent pair in your group of 4 can win the most points.",
            ] },
          ],
        },
        {
          h: "House rules to agree first",
          blocks: [
            { table: { head: ["Rule", "Common version", "Also played"], rows: [
              ["Card points", "10 for A to 10, 5 for the rest", "Ace 11, K, Q and J 10, others face value (380 in all)"],
              ["Last group", "Best 3 of the 4 cards", "4-card runs and colours count"],
            ] } },
            { p: "Hazari is well known in Bangladesh. If you enjoy arranging cards, you will like [13 card rummy](/blog/how-to-play-rummy) too. More games are in the [Indian card games list](/blog/card-games-list)." },
          ],
        },
      ]}
      faqs={[
        ["How many players can play Hazari?", "Four. Everyone plays alone and gets 13 cards."],
        ["How many points does it take to win Hazari?", "1,000. When one or more players reach it, the highest total wins."],
        ["What are the card points in Hazari?", "Ace, King, Queen, Jack and 10 are worth 10 each. Cards from 9 down to 2 are worth 5 each. The pack adds up to 360."],
        ["Is Hazari like Teen Patti?", "The hand rankings are the same. The difference is that you arrange 13 cards into four groups and play for points."],
        ["What happens if two groups are equal in Hazari?", "The group that was shown later wins the round."],
      ]}
    />
  );
}
