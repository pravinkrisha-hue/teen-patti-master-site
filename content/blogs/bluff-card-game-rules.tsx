import RuleGuide from "@/app/components/RuleGuide";

export default function BluffCardGameRules() {
  return (
    <RuleGuide
      slug="bluff-card-game-rules"
      badge="Card game rules"
      h1="Bluff Card Game Rules: How to Play Cheat"
      intro="Bluff is a party card game where you play cards face down and say what they are. You can tell the truth or make it up, and anyone can call your bluff. It is also known as Cheat or I Doubt It. This guide covers the deal, passing, challenges and the tricks good bluffers use."
      twin={{ href: "/blog/bluff-card-game-kaise-khele", label: "Bluff कैसे खेलें (हिंदी गाइड)" }}
      answer={"Deal the cards equally. The first player puts one or more cards **face down** and names a rank, such as \"two Queens\". Each player in turn adds cards that they claim are the same rank, or passes. Anyone can say **\"Bluff\"** before the next card is played. If the cards are not what was claimed, the bluffer picks up the pile. If they are, the challenger picks it up. **The first player to finish all their cards wins.**"}
      facts={[["Players", "3 to 6 is best"], ["Cards", "52, shared equally"], ["Goal", "Finish your cards"], ["To challenge", "Say \"Bluff\""]]}
      sections={[
        {
          h: "How to play Bluff step by step",
          blocks: [
            { steps: [
              ["Share the cards", "Shuffle one pack and deal it equally. Put any extra cards aside, face down."],
              ["Start a round", "The first player puts one or more cards face down and names one rank, for example \"three 7s\"."],
              ["Play or pass", "Going round the table, add cards and claim the same rank, or pass. The rank stays the same all round."],
              ["Call a bluff", "Anyone can say \"Bluff\" to the last player, until the next card goes down."],
              ["Check the cards", "Turn over only the cards just played. The player who was wrong takes the whole pile."],
              ["Start again", "The winner of the challenge starts the next round with any rank they like."],
            ] },
            { p: "Suits do not matter in Bluff. Only the rank counts, and everyone should be able to see how many cards each player has left." },
          ],
        },
        {
          h: "What happens after a challenge?",
          blocks: [
            { table: { head: ["What was claimed", "What the cards were", "Who takes the pile", "Who starts next"], rows: [
              ["Two Kings", "K, K", "The challenger", "The player who told the truth"],
              ["Two Kings", "K, 4", "The player who bluffed", "The challenger"],
              ["Three 9s", "9, 9, 9", "The challenger", "The player who told the truth"],
              ["One Ace", "6", "The player who bluffed", "The challenger"],
            ] } },
            { p: "One wrong card is enough to make the whole claim a bluff." },
          ],
        },
        {
          h: "What if everyone passes?",
          blocks: [
            { p: "The round ends. Move the pile out of the game without looking at it. The last player who put cards down starts a new round and picks a new rank." },
            { p: "At many tables, a player who passes cannot add more cards in that round, but can still call a bluff." },
          ],
        },
        {
          h: "Tips to win at Bluff",
          blocks: [
            { ul: [
              "**Start with the rank you hold most of.** You can tell the truth for several turns.",
              "**Count your own cards.** If you hold three 8s and somebody claims two 8s, it must be a bluff.",
              "**Mix truth and bluffs.** Players who always do the same thing are easy to read.",
              "**Bluff early in a round.** The pile is small, so being caught costs less.",
              "**Keep a card you can play honestly for the end.** Everyone will challenge your last card.",
              "**Watch players with one or two cards left.** That is the time to call.",
            ] },
          ],
        },
        {
          h: "Popular variations",
          blocks: [
            { table: { head: ["Variation", "What changes"], rows: [
              ["One card at a time", "Each turn is a single card. This is the usual rule in I Doubt It."],
              ["Ranks go up", "The first player must claim Aces, the next 2s, then 3s, and so on."],
              ["With jokers", "Jokers are always true, whatever rank is being claimed."],
              ["Play to the last", "Carry on for second and third place until one player is left with cards."],
              ["Two players", "Works with \"Force\": instead of checking the played card, you can ask the other player to show a real card of that rank from their hand."],
            ] } },
            { p: "More party games: [Bhabhi (Getaway)](/blog/bhabhi-card-game-rules) and the full [Indian card games list](/blog/card-games-list). Like bluffing with fewer cards? See our [Teen Patti bluffing tips](/blog/teen-patti-bluffing-tips)." },
          ],
        },
      ]}
      faqs={[
        ["How do you play the card game Bluff?", "Deal all the cards equally. Put cards face down and name a rank, true or not. Others can pass, add more of that rank or call your bluff. The first player to get rid of every card wins."],
        ["How many cards do you get in Bluff?", "Share the whole pack equally. With 4 players that is 13 cards each."],
        ["How many players can play Bluff?", "Three to six is best. Two can play with the Force rule, and big groups can add a second pack."],
        ["What happens if everyone passes in Bluff?", "The pile leaves the game unseen, and the last player who put cards down starts a new round with any rank."],
        ["When can you call a bluff?", "Right after a player puts cards down, and before the next cards are played. You do not have to wait for your turn."],
        ["Is Bluff the same as Cheat?", "Yes, they belong to the same family. In many versions of Cheat the rank goes up by one each turn, while in Bluff everyone claims the same rank until the round ends."],
      ]}
    />
  );
}
