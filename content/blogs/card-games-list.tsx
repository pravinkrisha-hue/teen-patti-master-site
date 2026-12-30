import RuleGuide from "@/app/components/RuleGuide";

export default function CardGamesList() {
  return (
    <RuleGuide
      slug="card-games-list"
      badge="Game rules"
      h1="Indian Card Games List: 18 Games and How to Play Them"
      intro="All the popular tash games in one place: how many players each one needs, what you are trying to do, and a link to the full rules where we have a guide."
      twin={{ href: "/blog/tash-game-list-hindi", label: "ताश के खेलों की list (हिंदी)" }}
      answer="The best-known card games in India include **Rummy, Teen Patti, Call Break, Satte pe Satta, Court Piece, Mendikot, Bhabhi, Teen Do Paanch, 28, 29, Seep and Andar Bahar**. For 2 players try Rummy, for 3 players Teen Do Paanch, for 4 players Call Break or Court Piece, and for a bigger group Teen Patti or Bhabhi."
      facts={[["2 players", "Rummy, 7-8"], ["3 players", "3-2-5"], ["4 players", "Call Break"], ["5 or more", "Teen Patti, Bhabhi"]]}
      sections={[
        {
          h: "Game rules: our full guides",
          blocks: [
            { table: { head: ["Game", "Players", "Goal", "Rules"], rows: [
              ["13 Card Rummy", "2 to 6", "Arrange 13 cards in sequences and sets", "[Rummy rules](/blog/how-to-play-rummy)"],
              ["Teen Patti (3 Patti)", "3 to 6", "Hold the best 3-card hand or be the last one in", "[Teen Patti rules](/blog/teen-patti-master-game)"],
              ["Call Break", "4", "Win at least the tricks you called", "[Call Break rules](/blog/call-break-rules)"],
              ["Andar Bahar", "2 or more", "Guess which pile gets the matching card", "[Andar Bahar rules](/blog/andar-bahar-rules)"],
              ["Poker (Texas Hold'em)", "2 to 10", "Make the best 5-card hand", "[Poker rules](/blog/how-to-play-poker)"],
            ] } },
            { p: "Know the Teen Patti hands already? [Hazari](/blog/hazari-card-game-rules) uses the same rankings with 13 cards and a target of 1,000 points." },
            { p: "Only two of you? See [10 card games for 2 players](/blog/card-games-for-2-players)." },
            { p: "Playing on a board instead? Read the [Ludo rules](/blog/ludo-rules)." },
          ],
        },
        {
          h: "Trick games: win rounds with the highest card",
          blocks: [
            { table: { head: ["Game", "Players", "How it works"], rows: [
              ["[Court Piece (Rang, Coat Piece)](/blog/court-piece-rules)", "4, in 2 teams", "The first player sees 5 cards and names the trump. The team with more of the 13 tricks wins the deal."],
              ["[Mendikot](/blog/mendicot-rules)", "4, in 2 teams", "Capture the four tens. The team with more tens wins."],
              ["[Dehla Pakad](/blog/mendicot-rules)", "4, in 2 teams", "Also about the tens, but you collect cards only after winning two tricks in a row."],
              ["[Teen Do Paanch (3-2-5)](/blog/3-2-5-card-game-rules)", "3", "Played with 30 cards. The three players must win 3, 2 and 5 tricks, and the targets rotate."],
              ["Saat Aath (7-8)", "2", "The two-player relative of 3-2-5, with targets of 7 and 8 tricks."],
              ["[Twenty-Eight (28)](/blog/28-card-game-rules)", "4, in 2 teams", "Bid for card points with a 32-card pack in which the Jack is highest."],
              ["[Twenty-Nine (29)](/blog/29-card-game-rules)", "4, in 2 teams", "A close relative of 28, also played with 32 cards."],
              ["Kachuful (Judgement)", "3 or more", "Say exactly how many tricks you will win. Both too many and too few miss the target."],
            ] } },
          ],
        },
        {
          h: "Family and party card games",
          blocks: [
            { table: { head: ["Game", "Players", "How it works"], rows: [
              ["Satte pe Satta (Badam Satti)", "3 to 8", "Start with the 7 of hearts and build each suit up and down. The first to finish all cards wins."],
              ["[Bhabhi (Getaway)](/blog/bhabhi-card-game-rules)", "3 or more", "Get rid of all your cards. The last player holding cards is the Bhabhi."],
              ["[Seep (Sweep)](/blog/seep-card-game-rules)", "4, in 2 teams", "Capture cards from the table by matching or adding their values."],
              ["Literature", "6 or 8, in 2 teams", "Ask opponents for cards and collect complete half-suits."],
              ["[Bluff (Cheat)](/blog/bluff-card-game-rules)", "3 or more", "Put cards face down and say what they are. Others can challenge you."],
            ] } },
          ],
        },
        {
          h: "Which card game should you play?",
          blocks: [
            { ul: [
              "**New to cards:** Satte pe Satta or Bhabhi. The rules take a few minutes to learn.",
              "**You like planning:** Rummy or Call Break.",
              "**You want teams:** Court Piece, Mendikot or Seep.",
              "**Quick rounds with a group:** Teen Patti, played for counters. Our [home game guide in Hindi](/blog/teen-patti-ghar-par-kaise-khele) shows how.",
            ] },
          ],
        },
        {
          h: "Know your pack of cards",
          blocks: [
            { ul: [
              "A pack has **52 cards**: 4 suits with 13 cards each. Jokers are extra.",
              "The suits are **Spades (Hukum ♠), Hearts (Paan ♥), Diamonds (Eent ♦) and Clubs (Chidi ♣)**.",
              "There are 26 red and 26 black cards, and 12 picture cards: 4 Kings, 4 Queens and 4 Jacks.",
              "The Ace is the highest card in most Indian games.",
            ] },
            { p: "See every card with its picture and Hindi name in our [playing cards names guide](/blog/playing-cards-names)." },
          ],
        },
      ]}
      faqs={[
        ["What are tash games called in English?", "Tash (or taash) is the Hindi word for playing cards, so tash games are simply card games."],
        ["Which is the most popular card game in India?", "Rummy. In our November 2026 check of Google Trends for India, it was searched about 7 times more than Teen Patti."],
        ["Which card game is best for 2 players?", "Rummy works very well with two players. Saat Aath (7-8) is made for exactly two."],
        ["Which card game is best for 4 players?", "Call Break if everyone wants to play alone, and Court Piece or Mendikot if you want two teams."],
        ["What is the easiest Indian card game?", "Satte pe Satta. You only place the next card up or down in a suit, starting from the 7."],
      ]}
    />
  );
}
