import RuleGuide from "@/app/components/RuleGuide";

export default function SeepCardGameRules() {
  return (
    <RuleGuide
      slug="seep-card-game-rules"
      badge="Card game rules"
      h1="Seep Card Game Rules: How to Play Sweep"
      intro="Seep, also called Sweep or Sip, is a four-player team game from Punjab and northern India. You capture cards from the table by matching their value, build piles called houses, and score a big bonus for clearing the table. This guide explains card values, houses, points and the first bid with simple examples."
      twin={{ href: "/blog/seep-card-game-kaise-khele", label: "सीप कैसे खेलें (हिंदी गाइड)" }}
      answer="Two teams of two capture cards from the table. Play a card and take any card, or group of cards, that adds up to its value: a 9 can take a 9, or a 5 and a 4. Only **17 cards score**: every spade, the other three Aces and the 10 of diamonds, for **100 points** in all. Clearing the whole table is a **sweep**, normally worth 50. The first team to lead by 100 points wins the game, called a **baazi**."
      facts={[["Players", "4, in 2 teams"], ["Cards", "52"], ["Card points", "100"], ["To win", "Lead by 100"]]}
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
          h: "Tips to win at Seep",
          blocks: [
            { ul: [
              "**Keep two loose cards at 14 or more.** If the floor adds up to 13 or less, one card may sweep it.",
              "**Remember the 9s to Kings.** They are the only cards that can take houses.",
              "**Cement a house your partner can also take.** The other team cannot break it.",
              "**Put spades into safe houses,** so your team collects them together.",
              "**Try to make the last capture,** because it also wins the loose cards left on the floor.",
            ] },
            { p: "Some tables play a 30-point version or allow only two houses at a time, so agree first. For more team games, see [Court Piece rules](/blog/court-piece-rules), [Mendicot rules](/blog/mendicot-rules) or the [Indian card games list](/blog/card-games-list)." },
          ],
        },
      ]}
      faqs={[
        ["Is Seep the same as Sweep?", "Yes. Seep, Sweep, Sip and Siv are names for the same card game."],
        ["How many points are in the Seep card game?", "100 points from cards: 91 from spades, 3 from the other Aces and 6 from the 10 of diamonds. Sweeps are extra."],
        ["How many players can play Seep?", "Four players in two teams is the normal game. There is also a version for two players."],
        ["What is a sweep worth in Seep?", "Normally 50 points. A sweep on the bidder's first play is worth 25, and one on the last play gets no bonus."],
        ["What is a pukka house in Seep?", "A cemented house: a pile holding two or more full sets of the same value. It can be captured but not broken."],
        ["Which houses can you make in Seep?", "Only 9, 10, 11 (Jack), 12 (Queen) and 13 (King), and you must hold a card of that value."],
      ]}
    />
  );
}
