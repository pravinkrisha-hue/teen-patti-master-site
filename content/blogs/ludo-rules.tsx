import RuleGuide from "@/app/components/RuleGuide";

export default function LudoRules() {
  return (
    <RuleGuide
      slug="ludo-rules"
      badge="Board game rules"
      h1="Ludo Rules: How to Play and Win"
      intro="Ludo is easy to start and full of small arguments: does a 1 open a token, and what happens after three sixes? This guide gives the common rules, the house rules to settle first, and tips that improve your chances."
      twin={{ href: "/blog/ludo-kaise-khele", label: "Ludo कैसे खेलें (हिंदी गाइड)" }}
      answer="Each player has **4 tokens** and the table shares one dice. Roll a **6 to bring a token out**, then move it clockwise around the board and up your own colour column. Land on an opponent's token to send it back to its base, unless it is on a safe square. The first player to bring **all 4 tokens home** wins."
      facts={[["Players", "2 to 4"], ["Tokens", "4 each"], ["To open", "Roll a 6"], ["Goal", "All 4 home"]]}
      sections={[
        {
          h: "How to play Ludo step by step",
          blocks: [
            { steps: [
              ["Choose colours", "Each player takes one colour and puts 4 tokens in that base."],
              ["Roll to start", "Everyone rolls once. The highest roll starts, and turns go clockwise."],
              ["Roll a 6 to open", "A 6 brings one token from the base to your start square. You also get another roll."],
              ["Move your tokens", "Move any one open token by the number on the dice."],
              ["Capture opponents", "Land exactly on an opponent's token to send it back to its base."],
              ["Go home", "After a full round, go up your colour column. You need the exact number to reach home."],
            ] },
          ],
        },
        {
          h: "Important Ludo rules",
          blocks: [
            { table: { head: ["Situation", "Common rule"], rows: [
              ["You roll a 6", "You get another roll"],
              ["Three sixes in a row", "The turn ends and the third 6 is not played"],
              ["Token on a star or start square", "It is safe and cannot be captured"],
              ["You capture a token", "Many boards and apps give an extra roll"],
              ["The number is too big to reach home", "That token cannot move. Move another one if you can"],
              ["No move is possible", "The turn passes to the next player"],
            ] } },
          ],
        },
        {
          h: "How often will you roll a 6?",
          blocks: [
            { p: "Each roll has a 1 in 6 chance (16.67%) of being a 6, whatever came before it." },
            { table: { head: ["Within this many rolls", "Chance of at least one 6"], rows: [
              ["1 roll", "16.7%"], ["2 rolls", "30.6%"], ["3 rolls", "42.1%"], ["4 rolls", "51.8%"], ["6 rolls", "66.5%"], ["10 rolls", "83.8%"],
            ] } },
          ],
        },
        {
          h: "Tips to win at Ludo",
          blocks: [
            { ul: [
              "**Open more tokens early.** With two or three out, you have a choice on almost every roll.",
              "**Stop on safe squares.** Star and start squares protect a token until you need to move it.",
              "**Stay 7 or more squares ahead of an opponent.** One dice roll cannot cover that distance unless a 6 gives another roll.",
              "**Capture tokens that are close to home.** The opponent loses almost a full round.",
              "**Do not rush one token home** while the others are in danger.",
              "**Move the token at risk first.** An opponent 1 to 6 squares behind can hit it on the next roll.",
            ] },
          ],
        },
        {
          h: "House rules to agree before you start",
          blocks: [
            { ul: [
              "Does only a 6 open a token, or a 1 as well?",
              "Are the star squares safe, or only the start squares?",
              "Do two tokens of one colour on a square make a block?",
              "Must you capture at least one token before going home?",
            ] },
            { p: "Want a card game next? See the [Indian card games list](/blog/card-games-list) or learn [Call Break](/blog/call-break-rules)." },
          ],
        },
      ]}
      faqs={[
        ["Do you use 1 or 2 dice in Ludo?", "The common game uses one dice, shared by everyone. Some boards have a two-dice version, so agree on it before you start."],
        ["What is the rule of 6 in Ludo?", "A 6 brings a token out of the base, and in the common rules it also gives you another roll."],
        ["How many players can play Ludo?", "Two to four players. With four players, two teams of two are also possible."],
        ["Do you need a 6 to start in Ludo?", "Yes, in the common rules a token leaves the base only on a 6. Some families also allow a 1."],
        ["What happens if you roll three sixes in Ludo?", "In the common rule your turn ends and the third 6 is not played. Some families let you keep rolling."],
        ["Which squares are safe in Ludo?", "The star squares and the coloured start squares are usually safe. Your own home column is always safe, because opponents cannot enter it."],
        ["Do you need the exact number to reach home?", "Yes. If your token is 3 squares from home, a 3 takes it in. A 1 or 2 moves it closer, and a bigger number cannot be used for that token."],
        ["Is Ludo luck or skill?", "It has both. The dice is luck, but choosing which token to move, when to capture and when to stay safe is up to you."],
      ]}
    />
  );
}
