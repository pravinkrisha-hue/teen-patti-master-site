import RuleGuide from "@/app/components/RuleGuide";
import SeepCapture from "@/app/components/tools/SeepCapture";

export default function SeepCardGameRules() {
  return (
    <RuleGuide
      slug="seep-card-game-rules"
      badge="Card game rules"
      h1="Seep Card Game Rules: How to Play Sweep"
      intro="Seep, also called Sweep or Sip, is a four-player team game from Punjab and northern India. You capture cards from the table by matching their value, build piles called houses, and score a big bonus for clearing the table. This guide explains card values, the first bid, houses and how to count points, with worked examples and a capture helper."
      twin={{ href: "/blog/seep-card-game-kaise-khele", label: "सीप कैसे खेलें (हिंदी गाइड)" }}
      answer="Two teams of two capture cards from the table. Play a card and take any card, or group of cards, that adds up to its value: a 9 can take a 9, or a 5 and a 4. Only **17 cards score**: every spade, the other three Aces and the 10 of diamonds, for **100 points** in all. Clearing the whole table is a **sweep**, normally worth 50. The first team to lead by 100 points wins the game, called a **baazi**."
      facts={[["Players", "4, in 2 teams"], ["Cards", "52"], ["Card points", "100"], ["To win", "Lead by 100"]]}
      toc
      sources={["seep"]}
      tool={{ h: "Seep capture helper: what does my card take?", node: <SeepCapture />, after: 4 }}
      sections={[
        {
          h: "Seep card values and points",
          blocks: [
            { p: "Every card has a capture value, which is the number you use to match. Only some cards also score points at the end." },
            { table: { head: ["Card", "Capture value", "Points when captured"], rows: [
              ["Ace", "1", "1 (all four Aces)"],
              ["2 to 10", "The number on the card", "Spades only: same as the number"],
              ["Jack", "11", "Jack of spades: 11"],
              ["Queen", "12", "Queen of spades: 12"],
              ["King", "13", "King of spades: 13"],
              ["10 of diamonds", "10", "6"],
            ] } },
            { p: "The 13 spades are worth 91, the other three Aces 3, and the 10 of diamonds 6. That makes 100." },
          ],
        },
        {
          h: "How to play Seep step by step",
          blocks: [
            { steps: [
              ["Deal 4 and 4", "Give four cards to the player on the dealer's right and put four face down on the table (the floor)."],
              ["Make the bid", "That player bids a number from 9 to 13 that matches a card in their hand. With no card of 9 or higher, deal again."],
              ["Turn up the floor", "The bidder then plays: build a house of the bid value, capture with the bid card, or leave that card on the floor."],
              ["Deal the rest", "Give out all the other cards in fours. The bidder ends up with 11 and everyone else with 12."],
              ["Play one card a turn", "Play goes anticlockwise. Each turn you capture, build a house, or leave a loose card."],
              ["Count the points", "When all hands are empty, the last team to capture takes any cards left on the floor. Then both teams count."],
            ] },
          ],
        },
        {
          h: "The first bid, with examples",
          blocks: [
            { p: "The bidder sees only four cards and must name a number from 9 to 13 that matches one of them." },
            { table: { head: ["First four cards", "Possible bids"], rows: [
              ["9, 10, 4, 2", "9 or 10"],
              ["K, Q, 7, 3", "12 or 13"],
              ["J, 8, 6, A", "11 only"],
              ["8, 7, 5, 2", "None, so the cards are dealt again"],
            ] } },
            { p: "**Then the floor is turned up.** Say you bid 11 and the floor shows 4, 6, 9 and K. If you also hold a 5, you can put it on the 6 to build an 11 house, and keep your Jack to pick it up later." },
          ],
        },
        {
          h: "How capturing works",
          blocks: [
            { p: "Your card takes everything on the floor that matches its value: single cards, and groups that add up to it. No card can be used in two groups." },
            { table: { head: ["On the floor", "You play", "You take"], rows: [
              ["9, 5, 4", "9", "All three: the 9, and 5 + 4"],
              ["6, 7, K", "K", "All three: the K, and 6 + 7. The floor is empty, so it is a sweep"],
              ["3, 8, Q", "J", "3 + 8. The Q stays"],
              ["2, 6", "10", "Nothing. Your 10 stays as a loose card"],
            ] } },
            { p: "Capturing is not optional. If your card matches something and you are not using it in a house, you must take everything it can take." },
          ],
        },
        {
          h: "What is a house (ghar) in Seep?",
          blocks: [
            { p: "A house is a pile that can only be captured as a whole. Its value must be 9, 10, 11, 12 or 13." },
            { ul: [
              "**Build it:** the floor has a 4 and a 3, and you hold a 5 and a Queen. Play the 5 on them to make a 12 house. You must keep the Queen until the house is taken or broken.",
              "**Break it:** you can add a card from your hand to another player's simple house to raise its value. Add an Ace to a 12 house and it becomes a 13 house, as long as you hold a King.",
              "**Cement it (pukka ghar):** add a second full set of the same value, such as a Queen or an 8 and a 4 on a 12 house. A cemented house cannot be broken.",
              "**Capture it:** play a card of the same value. A 12 house needs a Queen.",
            ] },
          ],
        },
        {
          h: "House rules every player should know",
          blocks: [
            { ul: [
              "**The owner must keep a matching card.** If you build a Queen house, hold a Queen until that house is captured or broken.",
              "**You cannot break your own house.** You can break your partner's or an opponent's, if it is not cemented.",
              "**Break it only from your hand.** A loose card on the floor cannot be used to raise a house.",
              "**One house for each value.** A second house of the same value joins the first, and the house is cemented.",
              "**Matching loose cards join in.** Build a 12 house while a loose Queen is on the floor, and that Queen goes into the house.",
              "**A house is taken whole.** You cannot add a 9 house and a loose 3 together to take them with a Queen.",
            ] },
            { p: "There are **three ways to cement a house**. Here they are for a 10 house:" },
            { table: { head: ["Way", "Example"], rows: [
              ["Add a card of the same value", "Play a 10 on it. If it is your own house, you need another 10 to keep"],
              ["Add a group that makes the value", "Play a 3 with a loose 7, and put both in the house"],
              ["Break another house up to that value", "Play an Ace on another player's 9 house, and join the two"],
            ] } },
          ],
        },
        {
          h: "Sweeps and winning the game",
          blocks: [
            { table: { head: ["When you clear the floor", "Bonus"], rows: [
              ["Any normal turn", "50 points"],
              ["The bidder's very first play", "25 points"],
              ["The last play of the deal", "No bonus"],
            ] } },
            { p: "After each deal, take the difference between the two teams and add it to the running lead. For example, a 60 to 40 deal moves the lead by 20. A lead of 100 wins the baazi, and the count starts again from zero." },
            { p: "One more rule to know: a team that scores fewer than 9 points in a deal loses the baazi straight away." },
          ],
        },
        {
          h: "How to count points in Seep: a full example",
          blocks: [
            { table: { head: ["", "Team A", "Team B"], rows: [
              ["Spades", "K, Q, J, 10 and 9: 55", "8 down to Ace: 36"],
              ["Other Aces", "Two: 2", "One: 1"],
              ["10 of diamonds", "0", "6"],
              ["Card points", "57", "43"],
              ["Sweeps", "None", "One: 50"],
              ["Total", "57", "93"],
            ] } },
            { p: "The card points add up to 100, so the count is right. Team B is 36 ahead for this deal. If Team A was leading by 20 before, Team B now leads by 16. **One sweep turned a losing deal into a winning one.**" },
          ],
        },
        {
          h: "Seep for 2 players and the 30-point version",
          blocks: [
            { p: "**Two players:** deal four hands as usual. Each player uses one hand first, and the other two wait face down. After 12 cards each, leave the loose cards on the floor, pick up your second hand and carry on." },
            { p: "**The 30-point game** is popular in Punjab, in both India and Pakistan. Play is the same, but the points are different:" },
            { table: { head: ["", "100-point Seep", "30-point Seep"], rows: [
              ["10 of diamonds", "6", "12"],
              ["Spades", "All 13, worth 91", "9 of spades 9, 2 of spades 1"],
              ["Aces", "1 each", "1 each"],
              ["Capturing the most cards", "Nothing", "4"],
              ["A sweep", "50, 25 or 0", "The value of the card you played, such as 11 for a Jack"],
            ] } },
          ],
        },
        {
          h: "Tips to win at Seep",
          blocks: [
            { ul: [
              "**Keep two loose cards at 14 or more.** If the floor adds up to 13 or less, one card may sweep it.",
              "**Remember the 9s to Kings.** They are the only cards that can take houses.",
              "**Cement a house your partner can also take.** The other team cannot break it.",
              "**Put spades into safe houses,** so your team collects them together.",
              "**Try to make the last capture,** because it also wins the loose cards left on the floor.",
            ] },
            { p: "Some tables allow only two houses at a time, so agree on that first. For more team games, see [Court Piece rules](/blog/court-piece-rules), [Mendicot rules](/blog/mendicot-rules) or the [Indian card games list](/blog/card-games-list)." },
          ],
        },
      ]}
      faqs={[
        ["Is Seep the same as Sweep?", "Yes. Seep, Sweep, Sip and Siv are names for the same card game."],
        ["How many points are in the Seep card game?", "100 points from cards: 91 from spades, 3 from the other Aces and 6 from the 10 of diamonds. Sweeps are extra."],
        ["How many players can play Seep?", "Four players in two teams is the normal game. There is also a version for two players."],
        ["What is a sweep worth in Seep?", "Normally 50 points. A sweep on the bidder's first play is worth 25, and one on the last play gets no bonus."],
        ["What is a pukka house in Seep?", "A cemented house: a pile holding two or more full sets of the same value. It can be captured but not broken."],
        ["Is Seep easy to learn?", "The basics are quick: match a card, or add cards up to its value. Houses take a few games. Start by learning which cards score and what a sweep is worth."],
        ["How many houses can be made in Seep?", "Up to five at once, one for each value from 9 to 13. Some tables allow only two houses on the floor at a time."],
        ["How do you calculate points in Seep?", "Add your captured spades at face value (J 11, Q 12, K 13), 1 for each other Ace and 6 for the 10 of diamonds, then add your sweep bonuses. Both teams' card points should total 100."],
        ["Can you break your own house in Seep?", "No. You can break only a house owned by another player, and only if it is not cemented."],
        ["Which houses can you make in Seep?", "Only 9, 10, 11 (Jack), 12 (Queen) and 13 (King), and you must hold a card of that value."],
      ]}
    />
  );
}
