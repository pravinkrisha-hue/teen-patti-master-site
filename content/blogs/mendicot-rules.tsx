import RuleGuide from "@/app/components/RuleGuide";

export default function MendicotRules() {
  return (
    <RuleGuide
      slug="mendicot-rules"
      badge="Card game rules"
      h1="Mendicot Rules: How to Play Mendikot and Dehla Pakad"
      intro="Mendicot is a four-player team game where the four tens matter more than anything else. Win tricks that contain tens and you win the deal. It is a favourite in Gujarat and Maharashtra, and is also spelt Mendikot, Mindi Coat or Mendi Kot. Its northern cousin is Dehla Pakad. This guide covers both."
      twin={{ href: "/blog/mendicot-kaise-khele", label: "मेंढीकोट कैसे खेलें (हिंदी गाइड)" }}
      answer="Four players in two teams get 13 cards each. Players follow the suit led, and the highest card or the highest trump wins the trick. The team that captures **three or four of the tens** wins the deal. If each team has two tens, the team with **7 or more tricks** wins. Taking all four tens is called a **mendikot**."
      facts={[["Players", "4, in 2 teams"], ["Cards", "52, 13 each"], ["Goal", "Capture the tens"], ["Tie at 2 tens", "7+ tricks wins"]]}
      sections={[
        {
          h: "How to play Mendicot step by step",
          blocks: [
            { steps: [
              ["Make two teams", "Partners sit opposite each other. Draw cards to choose the first dealer."],
              ["Deal 13 cards each", "Deal five cards to everyone, then the rest in fours. Deal and play go anticlockwise."],
              ["Set the trump (hukum)", "Use one of the three methods below. Agree on it before the first deal."],
              ["Lead any card", "The player on the dealer's right starts the first trick."],
              ["Follow the suit", "Play the suit that was led if you have it. If not, play any card."],
              ["Collect the trick", "The highest trump wins, or the highest card of the suit led if there is no trump. The winner leads next."],
            ] },
            { p: "Cards rank A (high), K, Q, J, 10 and so on down to 2. So a ten can be caught by a Jack, Queen, King or Ace of its suit, or by any trump." },
          ],
        },
        {
          h: "Three ways to choose the trump",
          blocks: [
            { table: { head: ["Method", "How it works"], rows: [
              ["Open trump", "After the shuffle, the player on the dealer's right draws one card and shows it. Its suit is trump. The card goes back before the deal."],
              ["Band hukum (closed trump)", "The player on the dealer's right puts one card face down. It is shown when someone cannot follow suit, and that suit becomes trump."],
              ["Cut hukum", "Start with no trump. The first time someone cannot follow suit, the suit of the card they play becomes trump."],
            ] } },
            { p: "Cut hukum is the easiest for new players, because there is nothing to hide or remember." },
          ],
        },
        {
          h: "Who wins the deal? Examples",
          blocks: [
            { table: { head: ["Team A", "Team B", "Winner"], rows: [
              ["3 tens, 5 tricks", "1 ten, 8 tricks", "Team A: more tens"],
              ["2 tens, 6 tricks", "2 tens, 7 tricks", "Team B: tens are level, so tricks decide"],
              ["4 tens, 8 tricks", "0 tens, 5 tricks", "Team A, by a mendikot"],
              ["4 tens, 13 tricks", "0 tens, 0 tricks", "Team A, by a 52-card mendikot (whitewash)"],
            ] } },
            { p: "There is no fixed points table. Players simply count the deals won, and a mendikot is seen as the better win." },
          ],
        },
        {
          h: "Dehla Pakad rules: what is different?",
          blocks: [
            { p: "Dehla Pakad means \"catch the ten\". It is the version played in northern India. The goal is the same, but the way you collect cards changes." },
            { ul: [
              "**In Mendicot,** you keep every trick you win.",
              "**In Dehla Pakad,** tricks stay in the middle until one player wins **two in a row**. That player takes the whole pile, with any tens in it.",
              "This makes the second win very valuable, so players save an Ace or a trump for it.",
            ] },
          ],
        },
        {
          h: "Tips to win at Mendicot",
          blocks: [
            { ul: [
              "**Keep your tens back** until your partner is winning the trick, then drop the ten on it.",
              "**Lead Aces and Kings early.** They pull out the high cards that could catch your tens.",
              "**Hold a trump for the last few tricks.** Late tens often have nowhere safe to go.",
              "**Count the tens.** Once your team has three, the deal is won, so play for the fourth and a mendikot.",
              "**At two tens each,** every trick counts. Aim for seven.",
            ] },
          ],
        },
        {
          h: "Playing with 6 or 8 people",
          blocks: [
            { p: "Mendicot also works with two teams of three or four. Sit so that each player is between two opponents, and take out the four 2s. The 48 cards left deal out evenly: 8 each for six players, or 6 each for eight." },
            { p: "Enjoy team games? Read [Court Piece rules](/blog/court-piece-rules), [Seep card game rules](/blog/seep-card-game-rules) or [29 card game rules](/blog/29-card-game-rules), or pick another from the [Indian card games list](/blog/card-games-list)." },
          ],
        },
      ]}
      faqs={[
        ["How do you play Mendicot?", "Four players in two teams get 13 cards each. Follow the suit that was led, or play a trump if you cannot, and try to win the tricks that hold the four tens."],
        ["How many cards are in a Mendicot deck?", "The 4-player game uses a full 52-card pack without jokers, so everyone gets 13 cards."],
        ["What is the Mindi game?", "Mindi, Mendi, Mendicot and Mendikot are names for the same ten-catching card game."],
        ["How many players can play Mendicot?", "Four in two teams is the usual game. Six or eight can also play in two equal teams with the 2s removed."],
        ["How do you win Mendicot?", "Capture three or four tens. If both teams have two tens, the team with seven or more tricks wins."],
        ["What does mendikot mean?", "Mendi is a name for the ten, and kot is a big win. Taking all four tens in one deal is called a mendikot."],
        ["Is Mendicot the same as Dehla Pakad?", "They are close relatives. Both are about catching tens, but in Dehla Pakad you collect cards only after one player wins two tricks in a row."],
        ["What is hukum in Mendicot?", "Hukum here means the trump suit. It can be drawn openly, kept face down (band hukum) or set by the first player who cannot follow suit (cut hukum)."],
      ]}
    />
  );
}
