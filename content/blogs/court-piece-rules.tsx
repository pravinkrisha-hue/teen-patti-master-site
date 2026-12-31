import RuleGuide from "@/app/components/RuleGuide";

export default function CourtPieceRules() {
  return (
    <RuleGuide
      slug="court-piece-rules"
      badge="Card game rules"
      h1="Court Piece Rules: How to Play Rang (Coat Piece)"
      intro="Court Piece is a four-player team game with a full pack of cards. One player sees five cards, names the trump, and then both teams race to win 7 of the 13 tricks. It is also called Coat Piece, Kot Pees, Rang, Rung or Seven Hands. This guide covers the deal, the trump, winning a court and the popular Double Sir version."
      twin={{ href: "/blog/court-piece-kaise-khele", label: "कोट पीस कैसे खेलें (हिंदी गाइड)" }}
      answer="Four players form two teams. The dealer gives 5 cards each, and the player on the dealer's right **names the trump** from those five. The rest are dealt so everyone has 13. You must follow the suit led; if you cannot, play a trump or any other card. The team that wins **7 or more of the 13 tricks** wins the deal. Win the first 7 tricks in a row, or 7 deals in a row, and you score a **court**."
      facts={[["Players", "4, in 2 teams"], ["Cards", "52, 13 each"], ["Trump", "Named from 5 cards"], ["To win a deal", "7 tricks"]]}
      sections={[
        {
          h: "How to play Court Piece step by step",
          blocks: [
            { steps: [
              ["Sit in two teams", "Partners sit opposite each other. Pick the first dealer at random. Deal and play go anticlockwise."],
              ["Deal 5 cards each", "The player on the dealer's right is the trump-caller and looks at their five cards."],
              ["Name the trump", "The trump-caller announces one suit without any help from their partner."],
              ["Deal the rest", "Give out the remaining cards in fours, so every player has 13."],
              ["Lead and follow", "The trump-caller leads any card. Everyone must play the same suit if they have it."],
              ["Win the trick", "The highest trump wins. With no trump, the highest card of the suit led wins. The winner leads next."],
            ] },
            { p: "Cards rank A (high), K, Q, J, 10 and so on down to 2. Keep the tricks your team wins in one neat pile, so both teams can count them." },
          ],
        },
        {
          h: "How do you win a court (kot)?",
          blocks: [
            { p: "Winning a deal is good, but courts decide the session. There are three ways to score:" },
            { table: { head: ["What your team does", "What you get"], rows: [
              ["Wins 7 or more tricks", "You win the deal"],
              ["Wins the first 7 tricks of a deal", "1 court at once"],
              ["Wins 7 deals in a row", "1 court"],
              ["Wins all 13 tricks", "A 52-court (bavney), counted as 52 courts"],
            ] } },
            { p: "After any court, the count of deals won in a row starts again from zero. The team with the most courts at the end of the session wins." },
          ],
        },
        {
          h: "Who deals next?",
          blocks: [
            { p: "The dealer always comes from the team that lost, so the winners get to name the next trump." },
            { ul: [
              "**The trump-caller's team wins the deal:** the same dealer deals again.",
              "**The trump-caller's team scores a court:** the dealer's partner deals next.",
              "**The dealer's team wins:** the player on the dealer's right deals next.",
            ] },
          ],
        },
        {
          h: "Double Sir (Double Sar) rules",
          blocks: [
            { p: "Double Sir is the version many players love most. The deal and the trump are the same, but winning a trick is not enough to keep it." },
            { ul: [
              "Tricks stay in the middle until **the same player wins two in a row**. That player then takes the whole pile.",
              "Two tricks in a row won by two partners do not count. It must be one player.",
              "After a pile is taken, a new pile starts and again needs two wins in a row.",
              "Whoever wins the 13th trick takes everything left in the middle.",
              "To score a court in one deal, a team needs all 13 tricks.",
            ] },
          ],
        },
        {
          h: "Tips to win at Court Piece",
          blocks: [
            { ul: [
              "**Name the suit you hold most of.** Three trumps with an Ace or King in your first five cards is a strong start.",
              "**Lead your side Aces early,** before anyone runs out of that suit.",
              "**Watch what your partner leads.** It is usually a suit they are strong in.",
              "**Do not trump your partner's winning card.** Save the trump for a trick the other team is winning.",
              "**Count the trumps.** There are 13. When they have all gone, your long suit can win every trick.",
            ] },
          ],
        },
        {
          h: "House rules to agree first",
          blocks: [
            { table: { head: ["Rule", "Common version", "Also played"], rows: [
              ["Trump", "Announced aloud", "Kept face down until someone cannot follow suit"],
              ["No good suit in 5 cards", "You must still choose", "A card from the second batch is turned up as trump"],
              ["Collecting tricks", "Winner takes each trick", "Double Sir: two in a row"],
            ] } },
            { p: "Next, try [Mendicot](/blog/mendicot-rules), where the four tens decide the winner, or [Call Break](/blog/call-break-rules), where everyone plays alone. For bidding with a hidden trump, read the [28 card game rules](/blog/28-card-game-rules). See the full [Indian card games list](/blog/card-games-list)." },
          ],
        },
      ]}
      faqs={[
        ["How are the 52 cards divided in Court Piece?", "Each of the 4 players gets 13 cards: five first, so the trump can be named, and then the rest in fours."],
        ["Can we play Court Piece with 6 people?", "The standard game is for 4 players in two teams. For six people, Mendicot is an easy choice, because it also works with two teams of three."],
        ["Is Court Piece the same as Rang?", "Yes. Rang (or Rung) means trump and is the usual name in Pakistan. Court Piece, Coat Piece, Kot Pees and Seven Hands are names for the same game."],
        ["How many players can play Court Piece?", "Four, in two teams of two. Partners sit opposite each other."],
        ["How many tricks do you need to win in Court Piece?", "Seven of the 13. The first team to reach 7 wins the deal."],
        ["What is a court or kot?", "A big win. You score one by winning the first 7 tricks of a deal, or by winning 7 deals in a row."],
        ["Who chooses the trump in Court Piece?", "The player on the dealer's right, after looking at only their first five cards."],
        ["What is Double Sir in Court Piece?", "A version where tricks pile up in the middle until the same player wins two in a row and takes them all."],
      ]}
    />
  );
}
