import RuleGuide from "@/app/components/RuleGuide";

export default function TwentyNineCardGameRules() {
  return (
    <RuleGuide
      slug="29-card-game-rules"
      badge="Card game rules"
      h1="29 Card Game Rules: How to Play, Bid and Score"
      intro="Twenty-Nine (29) is a four-player team game played with 32 cards, where the Jack is the highest card in every suit. You bid for points, choose a secret trump, then try to win the tricks that hold the valuable cards. This guide explains the card order, the bidding, the hidden trump and the scoring with examples."
      twin={{ href: "/blog/29-card-game-kaise-khele", label: "29 Card Game कैसे खेलें (हिंदी गाइड)" }}
      answer="Four players sit in two teams and use 32 cards, 7 to Ace. The order in each suit is **J, 9, A, 10, K, Q, 8, 7**. A Jack is worth 3 points, a 9 is worth 2, and an Ace and a 10 are worth 1 each, so the pack holds **28 points**. After 4 cards each, players bid how many points their team will win. The highest bidder picks a hidden trump. Reach your bid and your team gains 1 game point; miss it and you lose 1."
      facts={[["Players", "4, in 2 teams"], ["Cards", "32, 8 each"], ["Highest card", "Jack"], ["Lowest bid", "15 or 16"]]}
      sections={[
        {
          h: "29 card game ranking and points",
          blocks: [
            { p: "Remove the 2, 3, 4, 5 and 6 of every suit from a normal pack. The 32 cards that are left rank in an unusual order, so learn this table first." },
            { table: { head: ["Card (high to low)", "Points each", "Points in the pack"], rows: [
              ["Jack (J)", "3", "12"],
              ["Nine (9)", "2", "8"],
              ["Ace (A)", "1", "4"],
              ["Ten (10)", "1", "4"],
              ["King (K)", "0", "0"],
              ["Queen (Q)", "0", "0"],
              ["Eight (8)", "0", "0"],
              ["Seven (7)", "0", "0"],
            ] } },
            { p: "**Why is it called 29?** The cards add up to 28. In the older version the last trick gives 1 extra point, which makes 29. Most tables today play for 28 and keep the name." },
          ],
        },
        {
          h: "How to play 29 step by step",
          blocks: [
            { steps: [
              ["Make two teams", "Partners sit opposite each other. The unused 2s to 5s can be kept aside to mark the trump, and the 6s to keep score."],
              ["Deal 4 cards each", "The dealer gives everyone their first four cards. You bid with only these four."],
              ["Bid for points", "The player next to the dealer starts. Bid higher or pass, until three players have passed. The top bid is 28."],
              ["Choose the hidden trump", "The highest bidder places a card of the trump suit face down. Nobody else sees it."],
              ["Deal 4 more cards", "Everyone now has 8 cards. The player next to the dealer leads the first trick."],
              ["Follow the suit", "Play the suit that was led if you have it. If you do not, ask for the trump to be shown, then play any card."],
            ] },
            { p: "From the trick in which the trump is shown, the highest trump wins. If a trick has no trump, the highest card of the suit led wins. The winner leads the next trick, until all 8 are played." },
          ],
        },
        {
          h: "Example of one trick",
          blocks: [
            { p: "Hearts are led and nobody plays a trump:" },
            { hands: [{ name: "The Jack wins the trick", note: "J beats 9, 9 beats A, and A beats K. The trick is worth 3 + 2 + 1 + 0 = 6 points.", cards: [["A", "♥"], ["9", "♥"], ["K", "♥"], ["J", "♥"]] }] },
          ],
        },
        {
          h: "How scoring works in 29",
          blocks: [
            { p: "After 8 tricks, the bidding team counts the points in the tricks it won. Only that team's score changes." },
            { table: { head: ["Bid", "Points won", "Result", "Game points"], rows: [
              ["17", "19", "Bid made", "+1"],
              ["20", "20", "Bid made exactly", "+1"],
              ["18", "17", "One short", "-1"],
              ["16, with a Pair declared (needs 15)", "15", "Bid made", "+1"],
            ] } },
            { p: "The first team to reach **+6 game points** wins. A team that falls to -6 loses. Many tables show this with the 6s: a red six for plus and a black six for minus." },
            { p: "**The Pair (Royals):** the King and Queen of trumps in one hand. You can declare it after the trump has been shown and your team has won a trick. If the bidding team declares it, the points it needs drop by 4, but never below 15. If the other team declares it, the target rises by 4, up to 28." },
            { p: "The last row uses a table where 15 is the lowest target. If your lowest bid is 16, the target stays at 16." },
          ],
        },
        {
          h: "Tips for bidding and winning at 29",
          blocks: [
            { ul: [
              "**Count Jacks first.** One Jack is a fair reason to open the bidding. Two Jacks make a strong hand.",
              "**Choose your longest suit as trump,** ideally one with the Jack or 9.",
              "**Protect your 9s.** A 9 only loses to the Jack of its suit, so play it after that Jack has gone or when your partner is winning.",
              "**Give points to your partner.** When your partner is winning the trick, add an Ace or a 10.",
              "**Remember the Jacks.** There are only four, and each one played makes the 9 of that suit the top card.",
            ] },
          ],
        },
        {
          h: "House rules to agree first",
          blocks: [
            { table: { head: ["Rule", "Common version", "Also played"], rows: [
              ["Lowest bid", "15", "16"],
              ["Last trick", "No extra point", "+1 point, 29 in total"],
              ["Everyone passes", "The dealer must bid 15", "Deal again"],
              ["Double", "Not used", "The other team can double, so the deal is worth 2"],
              ["Direction", "Clockwise", "Anticlockwise"],
            ] } },
            { p: "Like bidding games? Try [Call Break](/blog/call-break-rules), where you call tricks instead of points, or [Court Piece](/blog/court-piece-rules), another team game with a chosen trump. All our games are in the [Indian card games list](/blog/card-games-list)." },
          ],
        },
      ]}
      faqs={[
        ["Why is the 29 card game called 29?", "The cards add up to 28 points, and the older version gives 1 more point for the last trick, which makes 29."],
        ["Can 3 players play the 29 card game?", "The standard game is for 4 players in two teams of two. Three people can fill the fourth seat with a computer player in an app."],
        ["What is the seventh card rule in 29?", "It is an optional rule. Instead of choosing a trump suit from the first four cards, the highest bidder can let the seventh card dealt to them decide the trump."],
        ["How many cards are used in the 29 card game?", "32 cards: the 7, 8, 9, 10, Jack, Queen, King and Ace of all four suits. Each player gets 8."],
        ["Which is the highest card in 29?", "The Jack. The full order in every suit is J, 9, A, 10, K, Q, 8, 7."],
        ["How many points are in the 29 card game?", "The cards are worth 28 points: 12 from Jacks, 8 from 9s, 4 from Aces and 4 from 10s. Some tables add 1 for the last trick to make 29."],
        ["What is a Pair in the 29 card game?", "The King and Queen of the trump suit in one hand. Declaring it changes the bidding team's target by 4 points: down for the bidding team, up if the opponents declare it."],
        ["When is the trump shown in 29?", "When a player cannot follow the suit that was led. That player asks for the trump, and it counts from that trick onwards."],
        ["What is the difference between 28 and 29?", "They are close relatives with the same 32 cards, card order and card points. The bidding and scoring rules differ from table to table, so agree on them first."],
      ]}
    />
  );
}
