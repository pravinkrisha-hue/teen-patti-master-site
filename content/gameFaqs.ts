// FAQs for each /games/[slug] page. Rendered as the visible FAQ section and reused for the FAQPage schema,
// so both always match. Keep answers short, factual and answer-first.

export type Faq = { q: string; a: string };

export const GAME_FAQS: Record<string, Faq[]> = {
  "teen-patti-master": [
    {
      q: "Is Teen Patti Master free to download?",
      a: "Yes. The Teen Patti Master APK is free to download. You start with guest chips for practice and get the ₹51 welcome bonus when you bind your mobile number.",
    },
    {
      q: "Which phones does Teen Patti Master work on?",
      a: "Teen Patti Master works on Android 5.0 and above, including budget phones, and the app is about 45–50 MB. It is an Android APK, so it does not install on iPhone or iPad.",
    },
    {
      q: "How do I claim the ₹51 welcome bonus?",
      a: "Open the app, tap the profile icon, choose Bind Phone, enter your 10-digit mobile number and verify it with the OTP. The ₹51 bonus is added to your wallet right away.",
    },
    {
      q: "How long do Teen Patti Master withdrawals take?",
      a: "Small UPI withdrawals usually arrive within hours. First withdrawals and larger amounts can be reviewed by hand, so they take a little longer. Use a UPI ID or bank account in your own name.",
    },
    {
      q: "Can I play Teen Patti Master offline?",
      a: "Yes. Offline practice tables let you play against the computer when your network is weak, without using chips.",
    },
    {
      q: "Is Teen Patti Master legal in India?",
      a: "India's Promotion and Regulation of Online Gaming Act, 2025 covers online money games, while free-chip, offline and social play are outside that ban. Our legal guide explains the details.",
    },
    {
      q: "Who can play Teen Patti Master?",
      a: "Teen Patti Master is for adults aged 18 and over.",
    },
  ],
  "teen-patti-gold": [
    {
      q: "What is Teen Patti Gold?",
      a: "Teen Patti Gold is a mobile version of the classic Indian 3-card game. It has multiplayer tables, private rooms for playing with friends and several popular variations of the game.",
    },
    {
      q: "Is Teen Patti Gold good for beginners?",
      a: "Yes. The rules and the 3-card hand rankings are quick to learn, which makes Teen Patti Gold a friendly starting point for new card players.",
    },
    {
      q: "Can I play Teen Patti Gold with friends?",
      a: "Yes. Create a private table, share the table code with your friends, and they can join your game from their own phones.",
    },
    {
      q: "How is Teen Patti Gold different from Teen Patti Master?",
      a: "Teen Patti Gold is known for its classic gold-themed private tables for relaxed games with friends. Teen Patti Master offers quick tables and more game modes in one app, including Teen Patti variations, Dragon vs Tiger and arcade games.",
    },
  ],
  "rummy-circle": [
    {
      q: "How many cards are dealt in Rummy Circle?",
      a: "Rummy Circle uses 13-card Indian Rummy. Each player gets 13 cards and arranges them into valid sequences and sets.",
    },
    {
      q: "What do I need for a valid declaration in 13-card rummy?",
      a: "You need at least two sequences, and one of them must be a pure sequence, which is three or more consecutive cards of the same suit without a joker. The rest of your cards can be in sequences or sets.",
    },
    {
      q: "Which rummy formats can I play on Rummy Circle?",
      a: "The main formats are Points Rummy (one quick deal), Pool Rummy (players are knocked out at a points limit) and Deals Rummy (a fixed number of deals), plus tournaments.",
    },
    {
      q: "How is rummy different from Teen Patti?",
      a: "Rummy is a 13-card game where you plan sequences and sets over several turns, so rounds take longer. Teen Patti is a fast 3-card game where Blind, Chaal and Show decide each hand in about a minute. Teen Patti Master has both in one lobby.",
    },
  ],
  "junglee-rummy": [
    {
      q: "Which game modes does Junglee Rummy offer?",
      a: "Junglee Rummy offers the three classic 13-card formats: Points Rummy, Pool Rummy and Deals Rummy.",
    },
    {
      q: "How are points counted in Points Rummy?",
      a: "When a player declares, the others count their unmatched cards. Face cards and Aces are worth 10 points each, number cards are worth their face value and jokers are worth zero. A lower score is better.",
    },
    {
      q: "What is a pure sequence?",
      a: "A pure sequence is three or more consecutive cards of the same suit with no joker, such as 5♥ 6♥ 7♥. Every valid rummy declaration needs at least one.",
    },
    {
      q: "Can I play Junglee Rummy and Teen Patti Master on the same phone?",
      a: "Yes. They are separate apps, so you can install both and switch between rummy and 3 Patti whenever you like.",
    },
  ],
  "poker-stars-india": [
    {
      q: "Which poker games can I play on PokerStars India?",
      a: "The main games are No-Limit Texas Hold'em and Pot-Limit Omaha (PLO), played as cash tables and as tournaments.",
    },
    {
      q: "What is the difference between Texas Hold'em and PLO?",
      a: "In Texas Hold'em you get 2 hole cards. In Pot-Limit Omaha you get 4 hole cards and must use exactly two of them with three community cards to make your best five-card hand.",
    },
    {
      q: "How is poker different from Teen Patti?",
      a: "Teen Patti uses three private cards and no community cards. Poker builds the best five-card hand from your hole cards and five shared community cards, with betting rounds before the flop, on the flop, on the turn and on the river.",
    },
    {
      q: "Do poker and Teen Patti rank hands the same way?",
      a: "Not quite. In poker a flush beats a straight, but in Teen Patti a sequence (straight) beats a colour (flush), because with three cards a sequence is the rarer hand.",
    },
  ],
  "winzo-games": [
    {
      q: "Which games can I play on WinZO?",
      a: "WinZO brings more than 100 game formats into one app, including Ludo, Carrom, Cricket, arcade games and card games such as Teen Patti.",
    },
    {
      q: "How is WinZO different from Teen Patti Master?",
      a: "WinZO is a multi-game app with Ludo, Carrom, Cricket and arcade games. Teen Patti Master focuses on 3 Patti and card tables, with variations like Muflis and AK47.",
    },
    {
      q: "Is the WinZO app free to download?",
      a: "Yes. The app is free to download, and new players get virtual coins to practise with.",
    },
    {
      q: "Do I need the internet to play WinZO?",
      a: "Yes for multiplayer games, because you play live against other players. A stable 4G or Wi-Fi connection gives the smoothest experience.",
    },
  ],
  "teen-patti-star": [
    {
      q: "Is Teen Patti Star free to download?",
      a: "Yes. The app is free to download, and new players get welcome chips to start playing straight away.",
    },
    {
      q: "How is Teen Patti Star different from Teen Patti Master?",
      a: "Pick Teen Patti Star if you mainly play Teen Patti tables and enjoy collecting free chips. Pick Teen Patti Master if you want many game modes in one app: Teen Patti variations, Rummy and quick casino-style games.",
    },
    {
      q: "What are VIP tables in Teen Patti Star?",
      a: "VIP tables are higher-boot tables for experienced players, with bigger pots and a premium table design.",
    },
    {
      q: "Are the hand rankings the same as in other Teen Patti apps?",
      a: "Yes. Trail is the highest hand, followed by Pure Sequence, Sequence, Colour, Pair and High Card, just like every standard Teen Patti table.",
    },
  ],
  "yono-games": [
    {
      q: "Is Yono Games free to download?",
      a: "Yes. The app is free to download, and new users get introductory chips after binding their mobile number.",
    },
    {
      q: "Which games are in Yono Games?",
      a: "Yono Games combines slots, roulette, lucky wheels, quick arcade games and Teen Patti tables in one colourful app.",
    },
    {
      q: "How is Yono Games different from Teen Patti Master?",
      a: "Choose Teen Patti Master if you mainly love card games, with real table rules and variations like Muflis and AK47. Choose Yono Games if you enjoy switching between card tables, slots and arcade games in one app.",
    },
    {
      q: "Does Yono Games use the normal Teen Patti rules?",
      a: "Yes. Its Teen Patti tables use the standard rules: Blind, Chaal, side show and Show, with Trail as the highest hand.",
    },
  ],
};
