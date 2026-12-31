import RuleGuide from "@/app/components/RuleGuide";
import Score28 from "@/app/components/tools/Score28";

export default function TwentyEightCardGameRules() {
  return (
    <RuleGuide
      slug="28-card-game-rules"
      badge="Card game rules"
      h1="28 Card Game Rules: Bidding, Trump and Scoring"
      intro="Twenty-Eight (28) is Kerala's favourite team card game, also called Irupathiyettu. Four players use 32 cards, the Jack is highest, and two teams bid for the 28 points in the pack. This guide covers bidding, the hidden trump, scoring, a worked trick, and the versions for 3 and 6 players."
      twin={{ href: "/blog/28-card-game-kaise-khele", label: "28 Card Game कैसे खेलें (हिंदी गाइड)" }}
      answer="Four players in two teams use the 7 to Ace of each suit. The order is **J, 9, A, 10, K, Q, 8, 7**, with J worth 3, 9 worth 2, and A and 10 worth 1 each, **28 points** in total. After four cards each, the first player must bid **at least 14**. The highest bidder hides one card as trump, and everyone gets four more cards. The bidding team must win as many points as it bid."
      facts={[["Players", "4, in 2 teams"], ["Cards", "32, 8 each"], ["Lowest bid", "14"], ["Points in the pack", "28"]]}
      toc
      sources={["twentyEight"]}
      tool={{ h: "28 score calculator", node: <Score28 />, after: 5 }}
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
              "**The face-down card is out of play.** It is not part of the bidder's hand until the trump is shown.",
            ] },
          ],
        },
        {
          h: "Example trick: asking for the trump",
          blocks: [
            { p: "Asha and Chitra play against Binu and Dev. Dev won the bid and hid a club. Asha leads the 9 of hearts, worth 2 points." },
            { table: { head: ["Player", "Card", "What happens"], rows: [
              ["Asha", "9♥", "Leads. It is winning for now"],
              ["Binu", "7♣", "Has no hearts, so he asks for the trump. Dev shows a club, and Binu must play a trump"],
              ["Chitra", "10♥", "Has a heart, so she must follow suit"],
              ["Dev", "K♥", "Also follows with a heart"],
            ] } },
            { p: "**Binu wins the trick** with the 7 of clubs, the lowest card in the pack, because it is the only trump. His team takes **3 points**: 2 for the 9 and 1 for the 10. If Binu had thrown the 7♣ without asking for the trump, Asha's 9 would have won." },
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
          h: "What should you bid with your first four cards?",
          blocks: [
            { p: "You see only half your hand when you bid. These are our starting points for new players, not fixed rules." },
            { table: { head: ["Your four cards", "A sensible plan"], rows: [
              ["J and 9 of one suit, plus a third card of it", "Your best trump suit. Bid, and go higher if your partner is quiet"],
              ["One Jack with two small cards of its suit", "A fair hand for a low bid"],
              ["Two Jacks in different suits", "Good for tricks. Bid low, and choose the longer suit as trump"],
              ["Aces and 10s but no Jack or 9", "These cards win only when the J and 9 have gone. Pass if you can"],
              ["Only K, Q, 8 or 7", "Pass. If you are the first bidder, you can ask for a new deal"],
            ] } },
          ],
        },
        {
          h: "Can you play 28 with 3 players or 6 players?",
          blocks: [
            { p: "Yes. The usual game is for four, and there are known versions for three and six." },
            { table: { head: ["", "3 players", "4 players", "6 players"], rows: [
              ["Cards used", "24 (take out the 7s and 8s)", "32 (7 to Ace)", "36 (add the 6s)"],
              ["Cards each", "8", "8", "6"],
              ["Lowest bid", "12", "14", "12"],
              ["Teams", "The top bidder plays alone against the other two", "Two teams of two", "Three teams of two. The bidding team plays against the other four"],
            ] } },
            { p: "The Jack, 9, Ace and 10 keep the same points, so the total is always 28. The game called **56** is a bigger relative that uses two packs." },
          ],
        },
        {
          h: "When are the cards dealt again?",
          blocks: [
            { ul: [
              "**No point cards:** the first bidder has only K, Q, 8 and 7 in the first four cards and asks for a new deal.",
              "**All four Jacks:** a player with all four Jacks in eight cards shows them.",
              "**One-sided trumps:** the bidding team turns out to hold all eight trumps.",
              "**House rule:** at some tables, any player with eight cards and no points can also ask.",
            ] },
            { p: "The same dealer shuffles and deals again." },
          ],
        },
        {
          h: "Popular house rules: Thani and Cot",
          blocks: [
            { ul: [
              "**Thani (playing alone):** after all eight cards are dealt, the bidder says they will win every trick without their partner's help. It is worth +4 if it works and -5 if it does not.",
              "**Cot:** a team that wins all eight tricks scores double game points.",
              "**Jack rule:** if you cannot follow suit, you may not throw away the Jack of a suit nobody has led yet.",
            ] },
            { p: "None of these is part of the basic game, so agree on them before the first deal." },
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
            { p: "For more team games, see [Court Piece rules](/blog/court-piece-rules) and the [Indian card games list](/blog/card-games-list)." },
          ],
        },
      ]}
      faqs={[
        ["Can you play 28 with 3 players?", "Yes. Take out the 7s and 8s so that 24 cards are left and each player gets 8. The first player must bid at least 12, and the highest bidder plays alone against the other two."],
        ["Why is the game called 28?", "Because the point cards add up to 28: 12 from Jacks, 8 from 9s, 4 from Aces and 4 from 10s."],
        ["What is the minimum bid in 28?", "14. The first player must bid at least 14, unless they have no point cards and ask for a new deal."],
        ["Which card is highest in 28?", "The Jack, followed by 9, A, 10, K, Q, 8 and 7."],
        ["What happens if one player gets all four Jacks in 28?", "The player shows them and the cards are dealt again."],
        ["What is Thani in the 28 card game?", "Thani is a house rule for playing alone. The bidder promises to win all eight tricks without help from their partner, for +4 game points or -5."],
        ["Do you have to play a trump in 28?", "Only if you asked for the trump to be shown and you have one. After that, a player who cannot follow suit may play a trump or throw any other card."],
        ["What is the Indian card game 28 called in Kerala?", "Irupathiyettu, which is Malayalam for twenty-eight."],
        ["Is 28 the same as 29?", "They are close relatives with the same cards and points. The lowest bid, the scoring and the Pair rule are different."],
      ]}
    />
  );
}
