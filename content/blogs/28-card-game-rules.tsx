import RuleGuide from "@/app/components/RuleGuide";

export default function TwentyEightCardGameRules() {
  return (
    <RuleGuide
      slug="28-card-game-rules"
      badge="Card game rules"
      h1="28 Card Game Rules: Bidding, Trump and Scoring"
      intro="Twenty-Eight (28) is Kerala's favourite team card game, also called Irupathiyettu. Four players use 32 cards, the Jack is highest, and two teams bid for the 28 points in the pack. This guide covers the first bid, the hidden trump, the special rules for the bidder and how game points work."
      twin={{ href: "/blog/28-card-game-kaise-khele", label: "28 Card Game कैसे खेलें (हिंदी गाइड)" }}
      answer="Four players in two teams use the 7 to Ace of each suit. The order is **J, 9, A, 10, K, Q, 8, 7**, with J worth 3, 9 worth 2, and A and 10 worth 1 each, **28 points** in total. After four cards each, the first player must bid **at least 14**. The highest bidder hides one card as trump, and everyone gets four more cards. The bidding team must win as many points as it bid."
      facts={[["Players", "4, in 2 teams"], ["Cards", "32, 8 each"], ["Lowest bid", "14"], ["Points in the pack", "28"]]}
      sections={[
        {
          h: "28 card game ranking and points",
          blocks: [
            { table: { head: ["Card (high to low)", "Points each", "Points in the pack"], rows: [
              ["Jack (J)", "3", "12"], ["Nine (9)", "2", "8"], ["Ace (A)", "1", "4"], ["Ten (10)", "1", "4"], ["K, Q, 8, 7", "0", "0"],
            ] } },
            { p: "A King does not beat a 10 here, so learn the order before you bid." },
          ],
        },
        {
          h: "How to play 28 step by step",
          blocks: [
            { steps: [
              ["Deal 4 cards each", "Partners sit opposite each other. Deal and play go anticlockwise."],
              ["First bid", "The player on the dealer's right must bid 14 or more. With no point cards at all, they can ask for a new deal."],
              ["Bid higher or pass", "Go round until three players pass in a row. To go over your own partner after the next player has passed, you must bid at least 20."],
              ["Hide the trump", "The top bidder puts one card of the trump suit face down."],
              ["Deal 4 more cards", "The bidding team can now raise its bid, but only to 24 or more."],
              ["Play 8 tricks", "The player on the dealer's right leads. Follow the suit if you can."],
            ] },
          ],
        },
        {
          h: "How the hidden trump works",
          blocks: [
            { p: "Until the trump is shown, no suit is special. The highest card of the suit led wins each trick." },
            { ul: [
              "**No card of the suit led?** You can throw any card, or ask for the trump to be shown.",
              "**If you ask,** the bidder turns the card up and takes it back into their hand. You must then play a trump if you have one.",
              "**Timing matters.** Cards of that suit played before the trump was shown do not count as trumps, even in the same trick.",
              "**The bidder** cannot lead the trump suit while it is hidden, unless they have nothing else.",
            ] },
          ],
        },
        {
          h: "Scoring in 28",
          blocks: [
            { p: "The score depends on the bid, not on how many extra points you win. Missing a bid costs one more than making it pays." },
            { table: { head: ["Bid", "If you make it", "If you miss it"], rows: [
              ["14 to 19", "+1", "-2"], ["20 to 24 (Honours)", "+2", "-3"], ["25 to 28", "+3", "-4"],
            ] } },
            { p: "**Example:** your team bids 16 and wins tricks worth 18. You score +1. If you had bid 20 with the same 18 points, you would lose 3. Agree on a target score before you start." },
          ],
        },
        {
          h: "What is the difference between 28 and 29?",
          blocks: [
            { table: { head: ["", "28", "29"], rows: [
              ["Lowest bid", "14", "15 or 16"],
              ["Common in", "Kerala", "West Bengal, northern India, Bangladesh and Nepal"],
              ["King and Queen of trumps", "No bonus", "The Pair moves the target by 4"],
              ["Game points for a deal", "1 to 4, by size of bid", "Usually 1"],
            ] } },
            { p: "The cards, the order and the points are the same. Read the [29 card game rules](/blog/29-card-game-rules) for the full version." },
          ],
        },
        {
          h: "Tips to win at 28",
          blocks: [
            { ul: [
              "**Bid on Jacks and length.** A Jack with two more cards of its suit is a good trump suit.",
              "**Remember that a missed bid costs more.** Bid 20 only with real strength.",
              "**Ask for the trump at the right time.** It helps most when the trick has a Jack or a 9 in it.",
              "**Feed your partner.** Add a 10 or an Ace when your partner is winning.",
              "**Count the Jacks.** When a Jack has gone, the 9 is the top card of that suit.",
            ] },
            { p: "Six people? There is a version for six called 56, played with two packs. For more team games, see [Court Piece rules](/blog/court-piece-rules) and the [Indian card games list](/blog/card-games-list)." },
          ],
        },
      ]}
      faqs={[
        ["Can you play 28 with 3 players?", "The standard game is for 4 players in two teams. Three people can fill the fourth seat with a computer player in an app."],
        ["Why is the game called 28?", "Because the point cards add up to 28: 12 from Jacks, 8 from 9s, 4 from Aces and 4 from 10s."],
        ["What is the minimum bid in 28?", "14. The first player must bid at least 14, unless they have no point cards and ask for a new deal."],
        ["Which card is highest in 28?", "The Jack, followed by 9, A, 10, K, Q, 8 and 7."],
        ["What happens if one player gets all four Jacks in 28?", "The player shows them and the cards are dealt again."],
        ["Is 28 the same as 29?", "They are close relatives with the same cards and points. The lowest bid, the scoring and the Pair rule are different."],
      ]}
    />
  );
}
