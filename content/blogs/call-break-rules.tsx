import RuleGuide from "@/app/components/RuleGuide";
import CallBreakScore from "@/app/components/tools/CallBreakScore";

export default function CallBreakRules() {
  return (
    <RuleGuide
      slug="call-break-rules"
      badge="Card game rules"
      h1="Call Break Rules: How to Play, Call and Score"
      intro="Call Break is a four-player trick game where spades are always trump. You say how many tricks you will win, then try to win at least that many. This guide covers the deal, the calls, legal plays and scoring, with a full worked example."
      twin={{ href: "/blog/call-break-kaise-khele", label: "Call Break कैसे खेलें (हिंदी गाइड)" }}
      answer="Four players get 13 cards each. Everyone **calls** the number of tricks they expect to win. You must follow the suit led and play a higher card if you can, and **spades are always trump**. Make your call and you score that number, plus 0.1 for each extra trick. Miss it and you lose the number you called. The highest total after five rounds wins."
      facts={[["Players", "4, no partners"], ["Cards", "52, 13 each"], ["Trump", "Spades ♠"], ["Length", "5 rounds"]]}
      tool={{ h: "Call Break score sheet and calculator", node: <CallBreakScore /> }}
      sections={[
        {
          h: "How to play Call Break step by step",
          blocks: [
            { steps: [
              ["Deal 13 cards each", "Use a full 52-card pack without jokers. The deal passes to the next player every round."],
              ["Make your call", "Look at your hand and call how many tricks you will win. The usual minimum is 1. Nobody can change a call later."],
              ["Lead a card", "The player next to the dealer leads the first trick with any card."],
              ["Follow the suit", "If you hold the suit that was led, you must play it, and you must go higher than the best card so far if you can."],
              ["Trump with a spade", "If you do not have the suit led, play a spade that can win the trick. If you cannot win with a spade, play any card."],
              ["Win and lead again", "The highest spade wins the trick. With no spade in it, the highest card of the suit led wins. The winner leads next."],
            ] },
            { p: "Cards rank A (high), K, Q, J, 10 and so on down to 2. All 13 tricks are played, then the round is scored." },
          ],
        },
        {
          h: "Call Break scoring with an example",
          blocks: [
            { p: "Making your call gives you the number you called. Each trick above it adds only 0.1. Falling short costs you the full call." },
            { table: { head: ["Player", "Call", "Tricks won", "Round score", "Why"], rows: [
              ["Asha", "3", "4", "+3.1", "Made the call with 1 extra"],
              ["Bilal", "4", "3", "-4.0", "One short, so the full call is lost"],
              ["Charu", "2", "2", "+2.0", "Exactly the call"],
              ["Dev", "3", "4", "+3.1", "Made the call with 1 extra"],
            ] } },
            { p: "The four trick counts always add up to 13. After five rounds, add the round scores. The highest total wins." },
          ],
        },
        {
          h: "How many tricks should you call?",
          blocks: [
            { p: "Count the cards that are likely to win, then call that number or one less." },
            { ul: [
              "**Ace of any suit:** count 1. It wins unless somebody has run out of that suit and trumps it.",
              "**King with at least one more card in the suit:** usually count 1. A single King can fall to the Ace.",
              "**Ace, King or Queen of spades:** count 1 for the Ace and the King, and 1 for the Queen if you hold two or more other spades.",
              "**Long spades:** with five or more spades, count each spade after the fourth as 1.",
              "**A suit with no cards or one card:** gives your small spades a chance to win early tricks.",
            ] },
          ],
        },
        {
          h: "How to win at Call Break",
          blocks: [
            { ul: [
              "**Call safely.** Extra tricks are worth 0.1, but a failed call of 4 costs 4 points.",
              "**Play side Aces early,** before other players run out of the suit.",
              "**Count the spades.** There are 13. When the A, K and Q have gone, your Jack is the top trump.",
              "**Remember who trumped which suit.** That player has no cards left in it.",
              "**Once your call is safe,** think about which rival needs one more trick and try to win that trick yourself.",
            ] },
          ],
        },
        {
          h: "House rules to agree first",
          blocks: [
            { table: { head: ["Rule", "Common version", "Also played"], rows: [
              ["Lowest call", "1", "2"],
              ["Playing higher", "You must beat the best card if you can (most apps)", "Following the suit is enough"],
              ["Extra tricks", "+0.1 each", "No bonus"],
              ["Rounds", "5", "Any number you agree"],
            ] } },
            { p: "Call Break is closely related to Call Bridge and Spades. For a team game with bidding, read the [28 card game rules](/blog/28-card-game-rules). For more games with the same pack, see our [Indian card games list](/blog/card-games-list) or learn [13 card rummy](/blog/how-to-play-rummy)." },
          ],
        },
      ]}
      faqs={[
        ["Can two people play Call Break?", "The standard game needs 4 players, because all 52 cards are dealt 13 each. Two people can play in an app with computer players in the other seats, or pick a game made for two, such as rummy."],
        ["What does Call Break mean?", "Your call is the number of tricks you promise to win. Falling short breaks the call, and you lose that many points."],
        ["How do you calculate points in Call Break?", "If you win at least the number you called, score that number plus 0.1 for each extra trick. If you win fewer, subtract the number you called. Add the scores of all five rounds."],
        ["How many players can play Call Break?", "Call Break is made for 4 players, each playing alone. Everybody gets 13 of the 52 cards."],
        ["Which suit is trump in Call Break?", "Spades are always trump. Any spade beats any heart, diamond or club."],
        ["What happens if you do not make your call?", "You lose the number you called. If you call 4 and win 3 tricks, your score for the round is -4."],
        ["What does 3.2 mean in a Call Break score?", "You called 3 and won 5 tricks: 3 points for the call and 0.1 for each of the 2 extra tricks."],
        ["Do you have to play a higher card in Call Break?", "In most apps, yes; some home tables only ask you to follow suit. Under the app rule, if you can follow suit with a card that beats the best card so far, you must play it. If the trick is already trumped, any card of the suit led is fine."],
        ["Is Call Break the same as Spades?", "They are close relatives. Both have spades as trump and calls, but Spades is usually played in partnerships, while in Call Break everyone plays alone."],
      ]}
    />
  );
}
