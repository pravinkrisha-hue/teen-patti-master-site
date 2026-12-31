import RuleGuide from "@/app/components/RuleGuide";

export default function ThreeTwoFiveRules() {
  return (
    <RuleGuide
      slug="3-2-5-card-game-rules"
      badge="Card game rules"
      h1="3-2-5 Card Game Rules: How to Play Teen Do Paanch"
      intro="3-2-5, or Teen Do Paanch, is the best-known Indian card game for exactly three players. Each player has a different target: 3, 2 or 5 tricks. Beat your target and you get to pull cards from the others in the next deal. It is also called 2-3-5 or 5-3-2."
      twin={{ href: "/blog/3-2-5-card-game-kaise-khele", label: "तीन दो पाँच कैसे खेलें (हिंदी गाइड)" }}
      answer="Three players use **30 cards** and get 10 each. The dealer must win **2 tricks**, the player on the dealer's right must win **5** and names the trump, and the third player must win **3**. Follow the suit led if you can; the highest trump, or the highest card of the suit led, wins. If you win more than your target, you **pull that many cards** from players who fell short in the next deal."
      facts={[["Players", "3"], ["Cards", "30, 10 each"], ["Targets", "3, 2 and 5 tricks"], ["Trump", "Named by the 5 player"]]}
      sections={[
        {
          h: "Which cards are used in 3-2-5?",
          blocks: [
            { p: "Take out every 2, 3, 4, 5 and 6, and two of the 7s. Most tables keep the 7 of hearts and the 7 of spades. That leaves 30 cards: 8 to Ace in all four suits, and two 7s." },
            { p: "Cards rank A (high), K, Q, J, 10, 9, 8, 7." },
          ],
        },
        {
          h: "How to play 3-2-5 step by step",
          blocks: [
            { steps: [
              ["Choose the seats", "Mix a 2, a 3 and a 5 face down and draw one each. The 2 deals, the 5 sits on the dealer's right, the 3 on the left."],
              ["Deal 5 cards each", "Start with the player on the dealer's right and go anticlockwise."],
              ["Name the trump", "The player with target 5 looks at their five cards and announces the trump."],
              ["Finish the deal", "Give three more cards to everyone, then two more, so each has 10."],
              ["Play 10 tricks", "The 5 player leads first. Follow the suit if you have it. If not, play a trump or any other card."],
              ["Count the tricks", "Each trick is worth 1 point. Compare your tricks with your target."],
            ] },
          ],
        },
        {
          h: "How card pulling works",
          blocks: [
            { p: "This is the part that makes the game special. It starts from the second deal, before play begins." },
            { table: { head: ["Player", "Target", "Tricks won", "Next deal"], rows: [
              ["Asha", "5", "6", "Pulls 1 card"],
              ["Bilal", "3", "3", "Nothing changes"],
              ["Charu", "2", "1", "Gives 1 card"],
            ] } },
            { ul: [
              "Charu holds the new cards face down like a fan, and Asha picks one without seeing it.",
              "Asha then gives back a card she does not need. It cannot be the card she just took.",
              "The card she gives back must come from a suit where she still has at least two cards left.",
              "Two tricks above the target means two cards, one at a time.",
            ] },
          ],
        },
        {
          h: "How the targets change",
          blocks: [
            { p: "The deal passes to the right, so everyone gets each target in turn. After three deals, all three players have had the 5, the 2 and the 3." },
            { table: { head: ["Your target now", "Your target next deal"], rows: [["5", "2 (you deal)"], ["2", "3"], ["3", "5 (you name the trump)"]] } },
            { p: "Play a number of deals that divides by three, such as 6 or 9. The highest total of tricks wins." },
          ],
        },
        {
          h: "Tips to win at Teen Do Paanch",
          blocks: [
            { ul: [
              "**With target 5, name your longest suit.** Length helps more than one high card.",
              "**Play Aces of other suits early,** while everyone still has cards in them.",
              "**With target 2, go for more.** Each extra trick is a card you pull next time.",
              "**Count the trumps.** There are only seven or eight in this short pack.",
              "**When you give a card back,** choose a small one from a long suit.",
            ] },
          ],
        },
        {
          h: "House rules and the two-player version",
          blocks: [
            { ul: [
              "**7s as top trumps:** some tables make the two 7s the highest trumps in every deal.",
              "**Seventh card trump:** the 5 player can ask for their seventh card to set the trump.",
              "**All 10 tricks:** some tables give 5 bonus points for winning every trick.",
              "**Only two of you?** Play Saat Aath (7-8) with the same 30 cards. One player needs 7 tricks and the other 8. See more [card games for 2 players](/blog/card-games-for-2-players).",
            ] },
            { p: "With a fourth player, try [Court Piece](/blog/court-piece-rules) or [Seep](/blog/seep-card-game-rules). Three players can also play a [24-card version of 28](/blog/28-card-game-rules). All our games are in the [Indian card games list](/blog/card-games-list)." },
          ],
        },
      ]}
      faqs={[
        ["How many players play 3-2-5?", "Exactly three. The two-player relative is called Saat Aath or 7-8."],
        ["How many cards are used in 3-2-5?", "30 cards: 8 to Ace in every suit, plus two 7s. Each player gets 10."],
        ["Who chooses the trump in 3-2-5?", "The player with the target of 5, who sits on the dealer's right. They choose after seeing five cards."],
        ["What happens if you win extra tricks in 3-2-5?", "In the next deal you pull one card for each extra trick from a player who missed their target, and give back one you do not need."],
        ["Is 2-3-5 the same as 3-2-5?", "Yes. 3-2-5, 2-3-5, 5-3-2 and Teen Do Paanch are names for the same game."],
      ]}
    />
  );
}
