import RuleGuide from "@/app/components/RuleGuide";

export default function AndarBaharRules() {
  return (
    <RuleGuide
      slug="andar-bahar-rules"
      badge="Card game rules"
      h1="Andar Bahar Rules: How to Play, with Exact Odds"
      intro="Andar Bahar is one of the simplest Indian card games: one card is opened, and you guess which of two piles will get a matching card first. Here are the steps, a worked round, the exact chances and a way to play at home with counters."
      twin={{ href: "/blog/andar-bahar-kaise-khele", label: "Andar Bahar कैसे खेलें (हिंदी गाइड)" }}
      answer="The dealer opens one **middle card**. Players choose **Andar (inside)** or **Bahar (outside)**. Cards are then dealt one at a time to the two piles in turn until one matches the **rank** of the middle card. The pile that gets the match wins. The pile dealt first wins about **51.5%** of rounds."
      facts={[["Players", "2 or more"], ["Cards", "One 52-card pack"], ["Goal", "Guess the pile"], ["Type", "Pure chance"]]}
      sections={[
        {
          h: "How to play Andar Bahar step by step",
          blocks: [
            { steps: [
              ["Shuffle the pack", "Use one 52-card pack without jokers and choose a dealer."],
              ["Open the middle card", "The dealer puts one card face up. Many people call it the joker, but it is not a wild card. Only its rank matters."],
              ["Choose a side", "Each player picks Andar or Bahar."],
              ["Deal to both piles", "The dealer gives one card to one pile, the next to the other, and keeps going in turn."],
              ["Stop at the match", "The round ends when a card has the same rank as the middle card. Suit does not matter."],
              ["The matching pile wins", "Everyone who chose that pile wins the round. Shuffle and start again."],
            ] },
          ],
        },
        {
          h: "Example round",
          blocks: [
            { p: "The middle card is **8♠**, a black card, so in the traditional rule the first card goes to Andar." },
            { table: { head: ["Card", "Pile", "Result"], rows: [
              ["K♦", "Andar", "No match"], ["3♣", "Bahar", "No match"], ["J♥", "Andar", "No match"], ["8♦", "Bahar", "Match: Bahar wins"],
            ] } },
          ],
        },
        {
          h: "Which side is dealt first?",
          blocks: [
            { ul: [
              "**Colour rule:** a black middle card (♠ ♣) starts with Andar, and a red one (♥ ♦) starts with Bahar.",
              "**Fixed rule:** on many tables the first card always goes to Andar.",
            ] },
            { p: "Agree on one rule before the first round, because the side dealt first has a small edge." },
          ],
        },
        {
          h: "Andar Bahar odds: the exact numbers",
          blocks: [
            { p: "After the middle card is opened, 51 cards are left and 3 of them match its rank. Counting every possible position of the first match gives these figures:" },
            { table: { head: ["What", "Chance"], rows: [
              ["The pile dealt first wins", "51.50% (429 in 833)"],
              ["The pile dealt second wins", "48.50% (404 in 833)"],
              ["The match comes within the first 10 cards", "48.81%"],
              ["The match comes within the first 20 cards", "78.42%"],
              ["Average number of cards dealt, including the match", "13"],
            ] } },
          ],
        },
        {
          h: "Is there a trick to win Andar Bahar?",
          blocks: [
            { p: "No pattern or system can predict the match, because every round starts from a fresh shuffle. The one real fact is the 51.5% chance of the side dealt first. A run of Andar wins does not make Bahar due next." },
            { p: "If you enjoy games where your decisions matter, try [Call Break](/blog/call-break-rules), [13 card rummy](/blog/how-to-play-rummy) or [Teen Patti](/blog/teen-patti-master-game)." },
          ],
        },
        {
          h: "How to play at home for points",
          blocks: [
            { ul: [
              "Give every player 20 counters, such as buttons or matchsticks.",
              "Put one counter on Andar or Bahar each round. A correct guess earns one counter, and a wrong guess loses it.",
              "Change the dealer every five rounds.",
              "The player with the most counters after 20 rounds wins.",
            ] },
          ],
        },
      ]}
      faqs={[
        ["What are the rules of Andar Bahar?", "One card is placed face up in the middle. Cards are then dealt one by one to two piles, Andar and Bahar, until one matches the rank of the middle card. The pile that gets the match wins."],
        ["What do Andar and Bahar mean?", "Andar means inside and Bahar means outside. They are the names of the two piles."],
        ["Is the joker a wild card in Andar Bahar?", "No. The word joker is used for the middle card that has to be matched. It does not replace any other card."],
        ["Does the suit matter in Andar Bahar?", "No. Only the rank has to match. If the middle card is 8♠, then 8♥, 8♦ or 8♣ ends the round."],
        ["Which side wins more, Andar or Bahar?", "The side that gets the first card wins about 51.5% of rounds. If your table always starts with Andar, that side is Andar."],
        ["Is Andar Bahar a game of skill or luck?", "It is pure luck. Players make one guess and have no decisions after that."],
        ["What is Andar Bahar called in South India?", "In Tamil it is known as Mangatha or Ullae Veliyae, which also means inside and outside."],
      ]}
    />
  );
}
