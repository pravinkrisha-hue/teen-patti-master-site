import RuleGuide from "@/app/components/RuleGuide";

export default function BhabhiCardGameRules() {
  return (
    <RuleGuide
      slug="bhabhi-card-game-rules"
      badge="Card game rules"
      h1="Bhabhi Card Game Rules: How to Play Getaway (Thulla)"
      intro="Bhabhi, also called Getaway or Bhabhi Thulla, is a family card game from Punjab. There is no winner to chase. You just want to get away by finishing your cards, and not be the last one holding any. This guide covers the first trick, the thulla, picking up cards and the Kerala version called Donkey."
      twin={{ href: "/blog/bhabhi-card-game-kaise-khele", label: "भाभी (Getaway) कैसे खेलें (हिंदी गाइड)" }}
      answer="Deal all 52 cards. The player with the **Ace of spades** starts. Everyone follows the suit led, the cards go to the waste pile, and the highest card leads next. If you do not have the suit, play any card. This is a **thulla**: the trick stops, and whoever played the **highest card of the suit led picks up all the cards**. Finish your cards to get away. The last player with cards loses the round."
      facts={[["Players", "3 to 8"], ["Cards", "52, shared out"], ["Starts", "Ace of spades ♠"], ["Goal", "Finish your cards"]]}
      sections={[
        {
          h: "How to play Bhabhi step by step",
          blocks: [
            { steps: [
              ["Deal all the cards", "Share the full pack as equally as you can. Some players may have one card more."],
              ["Play the Ace of spades", "Whoever has it puts it down first. Everyone else plays a spade, or any card if they have none."],
              ["Clear the first trick", "The first trick always goes to the waste pile, whatever was played."],
              ["Lead any card", "The player with the highest card of the suit led now has the power and starts the next trick."],
              ["Follow the suit", "Going clockwise, play the same suit if you have it. If everyone does, the cards go to waste."],
              ["Get away", "When your cards are finished, you are safe and out of the round."],
            ] },
            { p: "Cards rank A (high), K, Q, J, 10 and so on down to 2. There is no trump." },
          ],
        },
        {
          h: "What is a thulla?",
          blocks: [
            { p: "A thulla (or tochoo) is a card of a different suit, played because you have none of the suit led. It ends the trick at once, so players after you do not play." },
            { table: { head: ["Player", "Plays", "What happens"], rows: [
              ["Asha", "2♥", "Leads hearts"],
              ["Bilal", "6♥", "Highest heart so far"],
              ["Charu", "K♣", "Has no hearts: a thulla. The trick stops"],
              ["Dev", "Nothing", "Does not play. Bilal picks up all 3 cards and leads next"],
            ] } },
          ],
        },
        {
          h: "What if your last card wins the trick?",
          blocks: [
            { p: "You cannot get away while you have the power, because you must lead the next trick. Shuffle the waste pile, draw one card from it without looking, and lead that card. If someone plays higher in that suit, you are away." },
          ],
        },
        {
          h: "Taking your neighbour's cards",
          blocks: [
            { p: "Before any trick, you may take all the cards of the player on your left. That player gets away immediately. It sounds strange, but it can help when they hold low cards in suits you need." },
          ],
        },
        {
          h: "Donkey card game: the Kerala version",
          blocks: [
            { p: "In Kerala, a version of this game with a trump suit is called Donkey, or Kazhutha. The last player with cards is the donkey." },
            { p: "The name Donkey is also used for a quick children's game: everyone holds four cards, passes one card to the next player at the same time, and tries to collect four of a kind. The last to notice gets a letter, until somebody spells DONKEY." },
          ],
        },
        {
          h: "Tips to get away first",
          blocks: [
            { ul: [
              "**Play high cards early.** In the first few tricks almost everyone can follow, so an Ace is safe to lead.",
              "**Keep some low cards.** A 2 or 3 passes the power to somebody else near the end.",
              "**Empty one short suit.** Then you can play a thulla and make another player pick up.",
              "**Remember who gave a thulla.** They have none of that suit, so do not lead it with a high card.",
            ] },
            { p: "More family games: [Bluff card game rules](/blog/bluff-card-game-rules), [Mendicot](/blog/mendicot-rules) and the [Indian card games list](/blog/card-games-list)." },
          ],
        },
      ]}
      faqs={[
        ["What is Bhabhi called in English?", "Getaway. Bhabhi Thulla is another name, and a related game in Kerala is called Donkey."],
        ["How many players can play Bhabhi?", "At least 3, and up to about 8 with one pack. Use two packs for bigger groups."],
        ["Can two people play Bhabhi?", "You can, but it is much better with three or more. For two people, try Rummy or Saat Aath (7-8)."],
        ["Who starts the Bhabhi card game?", "The player who holds the Ace of spades."],
        ["What does thulla mean in Bhabhi?", "A card of another suit, played when you do not have the suit that was led. It stops the trick, and the highest card of the suit led picks up."],
      ]}
    />
  );
}
