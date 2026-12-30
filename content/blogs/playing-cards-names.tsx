import RuleGuide from "@/app/components/RuleGuide";
import Sources from "@/content/Sources";
import { FULL_PACK } from "./fullPack";

export default function PlayingCardsNames() {
  return (
    <>
      <RuleGuide
        slug="playing-cards-names"
        badge="Card basics"
        h1="Playing Cards Names: All 52 Cards in English and Hindi"
        intro="Every card in the pack, named and pictured: the four suits, Ace to King, the 12 face cards, and how many of each you get. Hindi names are included for every card."
        twin={{ href: "/blog/tash-ke-patte-ke-naam", label: "ताश के 52 पत्तों के नाम (हिंदी)" }}
        answer="A standard pack has **52 playing cards** in four suits: **Spades (♠), Hearts (♥), Diamonds (♦) and Clubs (♣)**. Each suit has 13 cards: Ace, 2 to 10, Jack, Queen and King. The Jacks, Queens and Kings are the **12 face cards**. A card is named by rank, then suit, such as King of Spades."
        facts={[["Cards in a pack", "52"], ["Suits", "4"], ["Cards per suit", "13"], ["Face cards", "12"]]}
        sections={[
          {
            h: "Names of the four suits",
            blocks: [
              { table: { head: ["Symbol", "English name", "Hindi name", "Colour"], rows: [
                ["♠", "Spades", "Hukum (हुकुम)", "Black"],
                ["♥", "Hearts", "Paan (पान)", "Red"],
                ["♦", "Diamonds", "Eent (ईंट)", "Red"],
                ["♣", "Clubs", "Chidi (चिड़ी)", "Black"],
              ] } },
            ],
          },
          {
            h: "Names of the 13 cards in each suit",
            blocks: [
              { p: "The same 13 ranks appear in every suit. Some Hindi names vary by region, so you may hear duggi for dukki or satti for satta." },
              { table: { head: ["Card", "English name", "Hindi name"], rows: [
                ["A", "Ace", "Ikka (इक्का)"],
                ["2", "Two, or deuce", "Dukki (दुक्की)"],
                ["3", "Three", "Tikki (तिक्की)"],
                ["4", "Four", "Chauka (चौका)"],
                ["5", "Five", "Panja (पंजा)"],
                ["6", "Six", "Chhakka (छक्का)"],
                ["7", "Seven", "Satta (सत्ता)"],
                ["8", "Eight", "Attha (अट्ठा)"],
                ["9", "Nine", "Nehla (नहला)"],
                ["10", "Ten", "Dehla (दहला)"],
                ["J", "Jack, once called knave", "Ghulam (गुलाम)"],
                ["Q", "Queen", "Begum (बेगम)"],
                ["K", "King", "Badshah (बादशाह)"],
              ] } },
            ],
          },
          {
            h: "All 52 playing cards with pictures",
            blocks: [
              { p: "To say a card's full name, give the rank first and the suit second: **7♥** is the Seven of Hearts." },
              { hands: [
                { name: "Spades", note: "From the Ace of Spades to the King of Spades", cards: FULL_PACK["♠"] },
                { name: "Hearts", note: "From the Ace of Hearts to the King of Hearts", cards: FULL_PACK["♥"] },
                { name: "Diamonds", note: "From the Ace of Diamonds to the King of Diamonds", cards: FULL_PACK["♦"] },
                { name: "Clubs", note: "From the Ace of Clubs to the King of Clubs", cards: FULL_PACK["♣"] },
              ] },
            ],
          },
          {
            h: "What are face cards?",
            blocks: [
              { p: "Face cards are the cards that show a person: the **Jack, Queen and King**. With three in each of the four suits, a pack has 12. They are also called court cards or picture cards." },
              { p: "**Is an Ace a face card?** No. It shows a suit symbol and no person, so it is normally counted on its own." },
            ],
          },
          {
            h: "52 cards details: how many of each?",
            blocks: [
              { p: "These counts are handy for card games and for probability questions at school. The last column is the chance of drawing that type from a full, shuffled pack." },
              { table: { head: ["Type of card", "How many", "Chance in one draw"], rows: [
                ["Red cards", "26", "1/2 (50%)"],
                ["Black cards", "26", "1/2 (50%)"],
                ["Any one suit, such as Hearts", "13", "1/4 (25%)"],
                ["Number cards, 2 to 10", "36", "9/13 (69.23%)"],
                ["Face cards", "12", "3/13 (23.08%)"],
                ["Red face cards", "6", "3/26 (11.54%)"],
                ["Any one rank, such as Aces", "4", "1/13 (7.69%)"],
                ["One exact card, such as the King of Hearts", "1", "1/52 (1.92%)"],
              ] } },
              { p: "Jokers are extra and are not part of the 52. For three-card odds, see [Teen Patti probability](/blog/teen-patti-probability)." },
            ],
          },
          {
            h: "Which card is the highest?",
            blocks: [
              { p: "In most games the **Ace** is highest, followed by King, Queen, Jack and 10. A few games use their own order:" },
              { ul: [
                "**Teen Patti:** the Ace is high. See the full [Teen Patti sequence list](/blog/teen-patti-sequence-list-english).",
                "**Call Break:** the Ace is highest in each suit, and Spades are always trump. See the [Call Break rules](/blog/call-break-rules).",
                "**29:** the Jack is the highest card. See the [29 card game rules](/blog/29-card-game-rules).",
                "**Seep:** the Ace counts as 1 and the King as 13. See the [Seep rules](/blog/seep-card-game-rules).",
              ] },
              { p: "Know your cards? Pick a game from our [Indian card games list](/blog/card-games-list)." },
            ],
          },
        ]}
        faqs={[
          ["What are the names of the 52 cards?", "Each of the four suits (Spades, Hearts, Diamonds and Clubs) has an Ace, 2, 3, 4, 5, 6, 7, 8, 9, 10, Jack, Queen and King. That makes 4 x 13 = 52 cards."],
          ["What are the four types of playing cards called?", "They are called suits: Spades, Hearts, Diamonds and Clubs. In Hindi they are Hukum, Paan, Eent and Chidi."],
          ["Which are the 12 face cards?", "The Jack, Queen and King of Spades, Hearts, Diamonds and Clubs."],
          ["Is an Ace a face card?", "No. An Ace has no person on it, so the face cards are only the Jacks, Queens and Kings."],
          ["What is tash called in English?", "Tash means playing cards. A tash ki gaddi is a deck or pack of cards."],
          ["How many 7s are there in 52 cards?", "Four, one in each suit. The same is true for every rank from Ace to King."],
          ["What is a Jack called in Hindi?", "Ghulam (गुलाम). The Queen is Begum (बेगम) and the King is Badshah (बादशाह)."],
        ]}
      />
      <Sources ids={["deck", "faceCard"]} />
    </>
  );
}
