import RuleGuide from "@/app/components/RuleGuide";
import { POKER_HANDS } from "@/content/pokerHands";

export default function HowToPlayPoker() {
  return (
    <RuleGuide
      slug="how-to-play-poker"
      badge="Card game rules"
      h1="How to Play Poker: Rules and Hand Rankings for Beginners"
      intro="This guide teaches Texas Hold'em, the most widely played form of poker. You will learn the four betting rounds, all ten hand rankings with card pictures and exact odds, and what each action means."
      twin={{ href: "/blog/poker-kaise-khele", label: "Poker कैसे खेलें (हिंदी गाइड)" }}
      answer="In Texas Hold'em each player gets **2 private cards**, and **5 shared cards** are opened on the table in three steps: 3, then 1, then 1. You make the best **5-card hand** from those 7 cards. There are four betting rounds. You win by having the best hand at the showdown or by being the last player who has not folded."
      facts={[["Players", "2 to 10"], ["Cards", "52, no jokers"], ["Your cards", "2 private + 5 shared"], ["Best hand", "Royal flush"]]}
      sections={[
        {
          h: "How a hand of poker is played",
          blocks: [
            { steps: [
              ["Post the blinds", "The two players after the dealer put in the small blind and the big blind, so there is something in the pot."],
              ["Pre-flop: 2 cards each", "Everyone looks at their 2 private cards. The first betting round begins."],
              ["Flop: 3 shared cards", "Three cards are opened in the middle, followed by the second betting round."],
              ["Turn: 1 more card", "A fourth shared card is opened, followed by the third betting round."],
              ["River: the last card", "The fifth shared card is opened, followed by the final betting round."],
              ["Showdown", "Players still in show their cards. The best 5-card hand wins the pot. Equal hands share it."],
            ] },
          ],
        },
        {
          h: "Poker hand rankings, highest to lowest",
          blocks: [
            { hands: POKER_HANDS.map((h) => ({ name: h.name, note: h.en, cards: h.cards })) },
            { p: "Suits have no rank in Hold'em. If two players have the same type of hand, the higher cards decide it." },
          ],
        },
        {
          h: "How rare is each hand?",
          blocks: [
            { p: "There are 2,598,960 possible 5-card hands. These are the counts for five random cards:" },
            { table: { head: ["Hand", "Ways", "Chance"], rows: POKER_HANDS.map((h) => [h.name, h.ways, h.pct]) } },
            { p: "In Hold'em you choose from 7 cards, so strong hands come more often than this. The order of the hands stays the same." },
          ],
        },
        {
          h: "What you can do on your turn",
          blocks: [
            { table: { head: ["Action", "Meaning"], rows: [
              ["Check", "Pass without betting. Possible only if nobody has bet in this round."],
              ["Bet", "Put in the first chips of the round."],
              ["Call", "Match the current bet."],
              ["Raise", "Increase the current bet."],
              ["Fold", "Give up your cards and leave the hand."],
              ["All-in", "Put in all the chips you have left."],
            ] } },
          ],
        },
        {
          h: "Beginner tips",
          blocks: [
            { ul: [
              "**Play fewer hands.** Pairs and two high cards such as A-K are good starting hands. Fold weak, unconnected cards.",
              "**Position helps.** Acting later lets you see what others do first.",
              "**Read the shared cards.** Three cards of one suit on the table mean somebody may have a flush.",
              "**Practise with free chips** until you know the ranking without a chart.",
            ] },
          ],
        },
        {
          h: "Poker or Teen Patti?",
          blocks: [
            { p: "Both games are about hand strength and betting, but Teen Patti uses 3 cards and has no shared cards. One ranking also changes: in poker a flush beats a straight, while in Teen Patti a sequence beats a colour. See [Teen Patti vs Poker](/blog/teen-patti-vs-poker) for the full comparison, and the [Teen Patti sequence list](/blog/teen-patti-sequence-list-english) for its hand order." },
          ],
        },
      ]}
      faqs={[
        ["How many cards do you get in poker?", "In Texas Hold'em you get 2 private cards and share 5 cards on the table. Your hand is the best 5 of those 7."],
        ["What is the highest hand in poker?", "A royal flush: A, K, Q, J and 10 of one suit. Only 4 of the 2,598,960 five-card hands are royal flushes."],
        ["Does a flush beat a straight?", "Yes. A flush (five cards of one suit) beats a straight (five cards in a row) in poker."],
        ["Can an Ace be low in a straight?", "Yes. A-2-3-4-5 is the lowest straight and 10-J-Q-K-A is the highest. A straight cannot wrap around, so Q-K-A-2-3 does not count."],
        ["What happens if two players have the same hand?", "The highest cards decide it. If all five cards are equal in rank, the players split the pot."],
        ["Do I have to use both of my cards?", "No. In Hold'em you can use both, one or none of your private cards."],
      ]}
    />
  );
}
