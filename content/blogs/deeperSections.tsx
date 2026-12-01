import React from "react";
import Link from "next/link";

// Extra in-depth sections for the rules guides, in English and Hindi.
// Every number is an exact count over all possible hands (22,100 three-card hands, 270,725 four-card
// hands), with one deck and no jokers unless the section says otherwise. "Beats a random hand" figures
// compare the hand with all 18,424 hands that one opponent can hold from the other 49 cards.
type Section = {
  h: string;
  p?: string[];
  head?: string[];
  rows?: string[][];
  list?: [string, string][];
  after?: string[];
  link?: [string, string];
};

const DEEPER: Record<string, Section[]> = {
  "teen-patti-probability": [
    {
      h: "How often does your hand beat one opponent?",
      p: [
        "Knowing how rare a hand is answers only half the question. At the table you want to know how often it wins. The table below compares each hand with every hand that one opponent could hold from the remaining 49 cards, and shows how often yours is the stronger of the two.",
      ],
      head: ["Your hand", "Type", "Beats one random hand"],
      rows: [
        ["2-2-2", "Trail (lowest)", "99.7%"],
        ["9-8-7, one suit", "Pure Sequence", "99.6%"],
        ["9-8-7, mixed", "Sequence", "97.7%"],
        ["K-8-4, one suit", "Colour", "94.5%"],
        ["A-A-7", "Pair", "91.1%"],
        ["K-K-7", "Pair", "89.7%"],
        ["9-9-4", "Pair", "83.9%"],
        ["5-5-J", "Pair", "78.9%"],
        ["2-2-5", "Pair (low)", "74.2%"],
        ["A-K-9, mixed", "High Card", "73.9%"],
        ["A-9-5, mixed", "High Card", "65.2%"],
        ["K-9-5, mixed", "High Card", "49.5%"],
        ["Q-9-5, mixed", "High Card", "36.6%"],
        ["J-8-5, mixed", "High Card", "25.1%"],
      ],
      after: [
        "Two things stand out. First, the middle of the range is close to K-9-5: hold less than that and you are behind a typical hand, hold more and you are ahead. Second, A-K-9 and a small pair such as 2-2-5 are almost equal against one random hand, even though one is a pair and the other is only a High Card.",
      ],
    },
    {
      h: "How the picture changes with more players",
      p: [
        "Every extra opponent is one more hand you need to beat. As a close estimate, multiply the one-opponent figure by itself once for each player. A pair of 9s (83.9%) becomes about 70% against two opponents and about 59% against three. A pair of 2s (74.2%) falls to about 55% and then about 41%.",
        "Strong hands barely move: a 9-8-7 sequence is still ahead about 93% of the time against three opponents. This is why hand value depends on the number of players still in the round, and why the same cards can be worth a Chaal in a two-player round and a Pack at a full table.",
        "These figures describe random hands. Players who stay in after looking at their cards usually hold better than average, so treat the numbers as the starting point and read the betting on top of them.",
      ],
    },
    {
      h: "What to expect over 10, 50 and 100 hands",
      p: ["How likely are you to be dealt each hand at least once in a session? Here is the exact chance."],
      head: ["Hand", "In 10 hands", "In 50 hands", "In 100 hands", "Average per 100"],
      rows: [
        ["Pair", "84.4%", "Over 99.9%", "Over 99.9%", "16.9"],
        ["Colour", "39.9%", "92.1%", "99.4%", "5.0"],
        ["Sequence", "28.2%", "80.9%", "96.4%", "3.3"],
        ["Trail", "2.3%", "11.1%", "21.0%", "0.24"],
        ["Pure Sequence", "2.2%", "10.3%", "19.5%", "0.22"],
      ],
      after: [
        "Even after 500 hands, the chance of having seen at least one Trail is about 69%. A long evening without one is normal.",
      ],
      link: ["/tools/teen-patti-calculator", "Test your own hand with the free Teen Patti calculator"],
    },
  ],
  "teen-patti-vs-poker": [
    {
      h: "The odds side by side: 3 cards vs 5 cards",
      p: [
        "The clearest way to see the difference is to compare how often each hand is dealt. Teen Patti has 22,100 possible hands. Five cards from the same deck make 2,598,960.",
      ],
      head: ["Hand", "Teen Patti (3 cards)", "Poker (5 cards)"],
      rows: [
        ["High card", "74.39%", "50.12%"],
        ["One pair", "16.94%", "42.26%"],
        ["Two pair", "Not possible", "4.75%"],
        ["Colour / flush", "4.96%", "0.20%"],
        ["Sequence / straight", "3.26%", "0.39%"],
        ["Trail / three of a kind", "0.24%", "2.11%"],
        ["Pure sequence / straight flush", "0.22%", "0.0015%"],
        ["Full house", "Not possible", "0.14%"],
        ["Four of a kind", "Not possible", "0.02%"],
      ],
      after: [
        "Three of a kind is the best example of the switch. It is a middling hand in five-card poker, dealt about once in 47 hands. In Teen Patti it is the best hand of all and appears about once in 425. A pair moves the other way: common in poker, but ahead of roughly three hands in four in Teen Patti.",
      ],
    },
    {
      h: "How a single round compares, step by step",
      head: ["Stage", "Teen Patti", "Texas Hold'em"],
      rows: [
        ["Before the deal", "Everyone puts in the boot", "Two players post small and big blinds"],
        ["Deal", "3 private cards each", "2 private cards each"],
        ["Shared cards", "None", "Five: flop (3), turn (1), river (1)"],
        ["Betting", "Turn by turn until a show", "Four rounds: pre-flop, flop, turn, river"],
        ["Looking at your cards", "Optional; Blind costs half of Seen", "Everyone looks"],
        ["Leaving the hand", "Pack", "Fold"],
        ["Ending", "Show when two players are left", "Showdown after the river"],
      ],
      after: [
        "In Hold'em your hand can improve three times as the shared cards arrive, so a weak start can become a winner. In Teen Patti your three cards never change. All the new information comes from what other players do: who stays Blind, who raises and who asks for a side show.",
      ],
    },
    {
      h: "Moving from poker to Teen Patti: five habits to change",
      list: [
        ["Re-learn the order.", "A sequence beats a colour here, and a Trail beats everything."],
        ["Value pairs higher.", "A pair of 9s is ahead of one random hand about 84% of the time."],
        ["Do not wait for cards.", "There is no draw and no river. The hand you are dealt is the hand you play."],
        ["Think about Blind.", "Playing without looking costs half as much per turn, which has no match in poker."],
        ["Use the side show.", "A private comparison with the player before you can settle a close hand early."],
      ],
      after: [
        "Going the other way, Teen Patti players new to poker should remember that a flush beats a straight, that two pair and a full house exist, and that the best five of seven cards count in Hold'em.",
      ],
    },
  ],
  "muflis-teen-patti": [
    {
      h: "How strong is your Muflis hand? Exact numbers",
      p: [
        "In Muflis about three hands in four are High Card, so almost everyone holds the best hand type. What decides the pot is how low your highest card is. This table compares each hand with every hand one opponent can hold, using the classic order reversed, Ace as a high card and A-2-3 as a sequence.",
      ],
      head: ["Your hand (mixed suits)", "Beats one random hand"],
      rows: [
        ["2-3-5", "99.9%"],
        ["2-4-6", "99.2%"],
        ["2-4-7", "98.0%"],
        ["3-5-8", "95.0%"],
        ["3-6-9", "90.5%"],
        ["4-7-10", "83.8%"],
        ["5-8-J", "74.8%"],
        ["3-8-Q", "65.1%"],
        ["3-8-K", "52.2%"],
        ["3-8-A", "36.4%"],
        ["2-2-3 (lowest pair)", "25.9%"],
      ],
      after: [
        "A King-high hand sits almost exactly in the middle, so Queen-high or lower is better than average against one player. Even the lowest pair is behind about three hands in four.",
      ],
    },
    {
      h: "How often are low hands dealt?",
      p: ["Out of 22,100 possible hands, these are the High Card hands at each level. The last column adds up every hand that is at least that low."],
      head: ["Highest card", "Number of hands", "Chance", "This low or lower"],
      rows: [
        ["5 (2-3-5 or 2-4-5)", "120", "0.54%", "0.54%"],
        ["6", "300", "1.36%", "1.90%"],
        ["7", "540", "2.44%", "4.34%"],
        ["8", "840", "3.80%", "8.14%"],
        ["9", "1,200", "5.43%", "13.57%"],
        ["10", "1,620", "7.33%", "20.90%"],
        ["J", "2,100", "9.50%", "30.41%"],
        ["Q", "2,640", "11.95%", "42.35%"],
        ["K", "3,240", "14.66%", "57.01%"],
        ["A", "3,840", "17.38%", "74.39%"],
      ],
      after: [
        "You get a 9-high hand or lower about once in seven deals, and an 8-high or lower about once in twelve. The perfect 2-3-5 appears about once in 368 hands.",
      ],
    },
    {
      h: "How ties are broken when both players hold High Card",
      p: ["Because so many Muflis rounds end High Card against High Card, the comparison order matters more than in classic play. The usual method is:"],
      list: [
        ["Compare the highest card first.", "The lower one wins: 9-5-2 beats 10-3-2, because 9 is lower than 10."],
        ["If they match, compare the middle card.", "9-5-4 beats 9-6-2, because 5 is lower than 6."],
        ["If those match too, compare the lowest card.", "9-5-2 beats 9-5-4."],
        ["If all three match,", "the hands are equal, and the table's rules decide the result."],
      ],
      after: [
        "Pairs work in reverse too: a pair of 2s beats a pair of 7s in Muflis, and if two players hold the same pair the lower third card wins. A good habit is to read your hand out from the highest card down, because that first card settles most rounds.",
      ],
    },
  ],
  "999-teen-patti": [
    {
      h: "How good is your number? The exact odds",
      p: [
        "There are 22,100 possible hands, but only 220 different numbers in the 999 variation. Counting every hand shows where yours stands. The middle of the range is 730: half of all hands make that number or less.",
      ],
      head: ["Your number", "Example hand", "Share of hands below it"],
      rows: [
        ["999", "9-9-9", "Over 99.9%"],
        ["980", "9-8-K", "95.4%"],
        ["953", "9-5-3", "89.0%"],
        ["910", "9-A-K", "80.4%"],
        ["888", "8-8-8", "78.2%"],
        ["875", "8-7-5", "76.4%"],
        ["777", "7-7-7", "59.9%"],
        ["753", "7-5-3", "55.4%"],
        ["742", "7-4-2", "53.0%"],
        ["650", "6-5-J", "41.3%"],
        ["532", "5-3-2", "28.9%"],
      ],
      after: [
        "Any number in the 900s is ahead of at least 78% of hands. A number in the low 700s is only about average, even though it sounds big.",
      ],
    },
    {
      h: "How often does each first digit appear?",
      p: ["Your first digit is simply your biggest card value, and it decides most showdowns. Here is the chance of each one."],
      head: ["First digit", "Hands", "Chance"],
      rows: [
        ["9", "4,804", "21.74%"],
        ["8", "4,052", "18.33%"],
        ["7", "3,364", "15.22%"],
        ["6", "2,740", "12.40%"],
        ["5", "2,180", "9.86%"],
        ["4", "1,684", "7.62%"],
        ["3", "1,252", "5.67%"],
        ["2", "884", "4.00%"],
        ["1", "580", "2.62%"],
        ["0 (000)", "560", "2.53%"],
      ],
      after: [
        "A 9 as first digit is the single most likely result, at a little over one hand in five. With four players at the table, someone will usually hold one, so the second digit often decides the pot. Hands of 990 or more are rare: 292 of them, about one in 76. The perfect 999 can be made in only four ways, about once in 5,525 deals.",
      ],
    },
    {
      h: "Comparing two close numbers",
      p: ["When two players share the same first digit, read the numbers from left to right."],
      list: [
        ["Same first digit:", "compare the second. 964 beats 959, because 6 is higher than 5."],
        ["Same first two digits:", "compare the third. 875 beats 872."],
        ["Same number:", "suits are not counted, so 9-8-K and 9-8-Q both make 980. The table's rules decide how the pot is settled."],
        ["One 9 or two?", "9-9-K makes 990 and beats 9-8-8 (988), because the second digit is higher."],
      ],
      after: [
        "A quick way to learn the game is to deal three cards face up at home, say the number aloud and check it. After ten or so hands, turning cards into digits becomes automatic.",
      ],
    },
  ],
  "ak47-teen-patti": [
    {
      h: "AK47 odds: how often each hand appears",
      p: [
        "With 16 wild cards, the odds look nothing like the classic game. This table counts all 22,100 hands, with every joker used to make the highest hand type possible.",
      ],
      head: ["Best hand", "AK47", "Classic Teen Patti"],
      rows: [
        ["Trail", "26.15%", "0.24%"],
        ["Pure Sequence", "3.24%", "0.22%"],
        ["Sequence", "10.37%", "3.26%"],
        ["Colour", "8.71%", "4.96%"],
        ["Pair", "29.54%", "16.94%"],
        ["High Card", "21.99%", "74.39%"],
      ],
      after: [
        "A Trail goes from once in 425 hands to about once in four. Nearly half of all AK47 hands (48.5%) are a Colour or better, compared with 8.7% in the classic game. That is why a pair, normally ahead of three hands in four, is only an average hand here.",
      ],
    },
    {
      h: "How many jokers will you be dealt?",
      head: ["Jokers in your hand", "Chance", "What it guarantees"],
      rows: [
        ["None", "32.31%", "Nothing; you play your three natural cards"],
        ["One", "45.61%", "At least a pair"],
        ["Two", "19.55%", "A Trail of your third card"],
        ["Three", "2.53%", "A Trail"],
      ],
      after: [
        "About two hands in three contain at least one joker. Because one joker can always copy another of your cards, a High Card hand is only possible when you hold no jokers at all. Two or more jokers come up 22% of the time, and they account for most of the Trails at the table.",
      ],
    },
    {
      h: "What one joker turns into",
      p: ["One joker is the most common holding, and here the two natural cards beside it decide everything. This is the exact split of the 10,080 hands with a single joker."],
      head: ["Your two natural cards", "Best hand", "Share of one-joker hands"],
      rows: [
        ["A pair", "Trail", "8.6%"],
        ["Same suit and close in rank", "Pure Sequence", "7.0%"],
        ["Different suits, close in rank", "Sequence", "21.0%"],
        ["Same suit, far apart", "Colour", "15.9%"],
        ["Different suits, far apart", "Pair", "47.6%"],
      ],
      after: [
        "\"Close in rank\" means the joker can finish a run of three: 8 and 9, or 8 and 10, for example. A fast way to read a one-joker hand is to ask three questions in order: do my natural cards match, can they join a run, and are they the same suit?",
      ],
    },
  ],
  "teen-patti-best-of-four": [
    {
      h: "Best of Four odds: how much does the fourth card help?",
      p: [
        "There are 270,725 ways to be dealt four cards. This table takes the best three-card hand from each one and compares the result with classic Teen Patti.",
      ],
      head: ["Best hand", "Four cards", "Classic three cards"],
      rows: [
        ["Trail", "0.93%", "0.24%"],
        ["Pure Sequence", "0.85%", "0.22%"],
        ["Sequence", "10.73%", "3.26%"],
        ["Colour", "15.28%", "4.96%"],
        ["Pair", "26.54%", "16.94%"],
        ["High Card", "45.66%", "74.39%"],
      ],
      after: [
        "Trails and Pure Sequences appear almost four times as often, and Sequences and Colours about three times. More than half of all hands (54.3%) are a pair or better, against about 25.6% in the classic game.",
      ],
    },
    {
      h: "What counts as a strong hand now?",
      p: ["The same hand means something different when everyone has an extra card. Here is how often a random hand reaches each level."],
      head: ["Level", "Four cards", "Classic"],
      rows: [
        ["Pair or better", "54.3%", "25.6%"],
        ["Colour or better", "27.8%", "8.7%"],
        ["Sequence or better", "12.5%", "3.7%"],
        ["Pure Sequence or better", "1.8%", "0.45%"],
      ],
      after: [
        "A useful rule of thumb: a Colour or better in Best of Four comes up about as often as a pair or better in the classic game. So where you would feel comfortable with a pair at a three-card table, look for a Colour at a four-card table.",
      ],
    },
    {
      h: "Practice: pick the best three",
      p: ["Try each hand before reading the answer."],
      list: [
        ["5♠ 6♠ 7♥ K♠", "Colour or Sequence? The Colour is 5-6-K of spades and the Sequence is 5-6-7. Play the Sequence, because it ranks higher."],
        ["A♦ 2♣ 3♥ A♠", "A-2-3 is a Sequence and beats the pair of Aces. A-2-3 also ranks as one of the highest sequences at most tables."],
        ["J♥ J♣ J♠ Q♥", "Keep the three Jacks. A Trail beats everything else you can make."],
        ["8♣ 9♣ 10♣ 10♥", "8-9-10 of clubs is a Pure Sequence, and it beats both the plain Sequence and the pair of 10s."],
        ["Q♦ 7♦ 4♠ 4♣", "Keep 4-4 with the Queen as the third card. The higher third card wins when two players hold the same pair."],
      ],
      after: [
        "The last example shows a detail many players miss. After choosing a pair, you still get to choose which third card to keep, and the higher one is always right in the classic order.",
      ],
    },
  ],
  "teen-patti-side-show": [
    {
      h: "How likely are you to win the comparison?",
      p: [
        "A side show is a one-against-one comparison, so the odds can be counted exactly. This table compares your hand with every hand one opponent could hold from the other 49 cards.",
      ],
      head: ["Your hand", "Type", "Stronger than one random hand"],
      rows: [
        ["9-8-7, mixed", "Sequence", "97.7%"],
        ["K-8-4, one suit", "Colour", "94.5%"],
        ["A-A-7", "Pair", "91.1%"],
        ["9-9-4", "Pair", "83.9%"],
        ["5-5-J", "Pair", "78.9%"],
        ["2-2-5", "Pair", "74.2%"],
        ["A-K-9, mixed", "High Card", "73.9%"],
        ["A-9-5, mixed", "High Card", "65.2%"],
        ["K-9-5, mixed", "High Card", "49.5%"],
        ["Q-9-5, mixed", "High Card", "36.6%"],
      ],
      after: [
        "The other player is seen and has chosen to stay, so their hand is likely to be better than random. Read these figures as the best case. With a High Card hand the true chance is lower than the table shows, while strong hands such as a Sequence stay well ahead.",
      ],
    },
    {
      h: "Worked example: a five-player round",
      p: ["Asha, Bilal, Charu, Dev and Esha are playing in that order. Asha and Charu are blind. Bilal, Dev and Esha are seen."],
      list: [
        ["Esha's turn:", "the player just before Esha is Dev, who is seen. Esha can ask Dev for a side show."],
        ["Dev's turn:", "the player just before Dev is Charu, who is blind. Dev cannot ask for a side show."],
        ["Bilal's turn:", "the player just before Bilal is Asha, who is blind. Bilal cannot ask either."],
        ["Charu looks at their cards:", "once Charu becomes seen and plays, Dev can ask Charu on Dev's next turn."],
        ["Charu packs instead:", "the next active player before Dev becomes Bilal, who is seen, so Dev can ask Bilal."],
      ],
      after: [
        "The last line is the one people forget. Packed players no longer count, so the player before you can change during the round. Check again each time your turn comes.",
      ],
    },
    {
      h: "When a side show helps, and when to wait",
      head: ["Situation", "Good moment?", "Why"],
      rows: [
        ["Medium pair, three or more players left", "Often", "Settling one comparison early leaves fewer hands to beat"],
        ["Very strong hand (Sequence or better)", "Usually wait", "You want opponents to stay in and keep adding to the pot"],
        ["Weak High Card", "Rarely", "You are likely to lose the comparison and must pack"],
        ["Only two players left", "Not used", "A show ends the round instead"],
        ["Player before you has just raised", "With care", "A raise from a seen player often means a better hand"],
      ],
      after: [
        "A side show also tells you something even when it is refused. The other player may be confident, or may simply want to keep their cards hidden. Either way, watch how they bet on the next turn.",
      ],
    },
  ],

  "teen-patti-probability-hindi": [
    {
      h: "आपका हाथ एक opponent से कितनी बार जीतता है?",
      p: [
        "हाथ कितना दुर्लभ है, यह सिर्फ आधी बात है। असली सवाल यह है कि वह कितनी बार जीतता है। नीचे की table में हर हाथ की तुलना उन सभी हाथों से की गई है जो बाकी 49 पत्तों में से एक opponent के पास हो सकते हैं।",
      ],
      head: ["आपका हाथ", "प्रकार", "एक random हाथ से आगे"],
      rows: [
        ["2-2-2", "Trail (सबसे छोटी)", "99.7%"],
        ["9-8-7, एक suit", "Pure Sequence", "99.6%"],
        ["9-8-7, अलग suits", "Sequence", "97.7%"],
        ["K-8-4, एक suit", "Colour", "94.5%"],
        ["A-A-7", "Pair", "91.1%"],
        ["K-K-7", "Pair", "89.7%"],
        ["9-9-4", "Pair", "83.9%"],
        ["5-5-J", "Pair", "78.9%"],
        ["2-2-5", "Pair (छोटी)", "74.2%"],
        ["A-K-9, अलग suits", "High Card", "73.9%"],
        ["A-9-5, अलग suits", "High Card", "65.2%"],
        ["K-9-5, अलग suits", "High Card", "49.5%"],
        ["Q-9-5, अलग suits", "High Card", "36.6%"],
        ["J-8-5, अलग suits", "High Card", "25.1%"],
      ],
      after: [
        "दो बातें साफ दिखती हैं। पहली, बीच का हाथ लगभग K-9-5 है: इससे कमज़ोर हाथ औसत से पीछे और इससे मज़बूत हाथ औसत से आगे है। दूसरी, A-K-9 और 2-2-5 जैसी छोटी pair एक random हाथ के सामने लगभग बराबर हैं, जबकि एक सिर्फ High Card है।",
      ],
    },
    {
      h: "ज़्यादा खिलाड़ी हों तो क्या बदलता है",
      p: [
        "हर नया opponent मतलब एक और हाथ जिसे हराना है। करीबी अंदाज़े के लिए एक opponent वाले प्रतिशत को हर खिलाड़ी के लिए एक बार आपस में गुणा करें। 9 की pair (83.9%) दो opponents के सामने करीब 70% और तीन के सामने करीब 59% रह जाती है। 2 की pair (74.2%) करीब 55% और फिर करीब 41% पर आ जाती है।",
        "मज़बूत हाथों पर असर बहुत कम होता है: 9-8-7 की sequence तीन opponents के सामने भी करीब 93% बार आगे रहती है। इसलिए हाथ की कीमत इस पर निर्भर है कि round में कितने खिलाड़ी बचे हैं। वही पत्ते दो खिलाड़ियों में Chaal के लायक और भरी table पर Pack के लायक हो सकते हैं।",
        "ये आँकड़े random हाथों के हैं। जो खिलाड़ी पत्ते देखकर भी टिके रहते हैं, उनके हाथ अक्सर औसत से बेहतर होते हैं। इसलिए इन नंबरों को शुरुआत मानें और ऊपर से betting को पढ़ें।",
      ],
    },
    {
      h: "10, 50 और 100 हाथों में क्या उम्मीद रखें",
      p: ["एक session में हर हाथ कम से कम एक बार मिलने की सटीक संभावना यह है।"],
      head: ["हाथ", "10 हाथों में", "50 हाथों में", "100 हाथों में", "100 में औसत"],
      rows: [
        ["Pair", "84.4%", "99.9% से ज़्यादा", "99.9% से ज़्यादा", "16.9"],
        ["Colour", "39.9%", "92.1%", "99.4%", "5.0"],
        ["Sequence", "28.2%", "80.9%", "96.4%", "3.3"],
        ["Trail", "2.3%", "11.1%", "21.0%", "0.24"],
        ["Pure Sequence", "2.2%", "10.3%", "19.5%", "0.22"],
      ],
      after: [
        "500 हाथों के बाद भी कम से कम एक Trail दिखने की संभावना करीब 69% है। पूरी शाम Trail न आए तो यह सामान्य बात है।",
      ],
      link: ["/tools/teen-patti-calculator-hindi", "मुफ्त Teen Patti calculator से अपना हाथ परखें"],
    },
  ],
  "teen-patti-vs-poker-hindi": [
    {
      h: "Odds आमने-सामने: 3 पत्ते और 5 पत्ते",
      p: [
        "फर्क समझने का सबसे साफ तरीका है यह देखना कि हर हाथ कितनी बार बनता है। Teen Patti में 22,100 हाथ संभव हैं, जबकि उसी deck के पाँच पत्तों से 25,98,960 हाथ बनते हैं।",
      ],
      head: ["हाथ", "Teen Patti (3 पत्ते)", "Poker (5 पत्ते)"],
      rows: [
        ["High card", "74.39%", "50.12%"],
        ["One pair", "16.94%", "42.26%"],
        ["Two pair", "संभव नहीं", "4.75%"],
        ["Colour / flush", "4.96%", "0.20%"],
        ["Sequence / straight", "3.26%", "0.39%"],
        ["Trail / three of a kind", "0.24%", "2.11%"],
        ["Pure sequence / straight flush", "0.22%", "0.0015%"],
        ["Full house", "संभव नहीं", "0.14%"],
        ["Four of a kind", "संभव नहीं", "0.02%"],
      ],
      after: [
        "Three of a kind इसका सबसे अच्छा उदाहरण है। पाँच पत्तों वाले poker में यह बीच का हाथ है और करीब 47 हाथों में एक बार आता है। Teen Patti में यही सबसे बड़ा हाथ है और करीब 425 में एक बार आता है। Pair उल्टी दिशा में जाती है: poker में आम, पर Teen Patti में करीब चार में से तीन हाथों से आगे।",
      ],
    },
    {
      h: "एक round की तुलना, कदम दर कदम",
      head: ["चरण", "Teen Patti", "Texas Hold'em"],
      rows: [
        ["Deal से पहले", "सब boot डालते हैं", "दो खिलाड़ी small और big blind डालते हैं"],
        ["Deal", "हर एक को 3 निजी पत्ते", "हर एक को 2 निजी पत्ते"],
        ["साझा पत्ते", "कोई नहीं", "पाँच: flop (3), turn (1), river (1)"],
        ["Betting", "show तक बारी-बारी", "चार rounds: pre-flop, flop, turn, river"],
        ["पत्ते देखना", "मर्ज़ी से; Blind का खर्च Seen से आधा", "सब देखते हैं"],
        ["हाथ छोड़ना", "Pack", "Fold"],
        ["अंत", "दो खिलाड़ी बचने पर Show", "river के बाद showdown"],
      ],
      after: [
        "Hold'em में साझा पत्ते आने पर हाथ तीन बार सुधर सकता है, इसलिए कमज़ोर शुरुआत भी जीत सकती है। Teen Patti में आपके तीन पत्ते कभी नहीं बदलते। नई जानकारी सिर्फ दूसरों के खेल से मिलती है: कौन Blind है, कौन raise करता है और कौन side show माँगता है।",
      ],
    },
    {
      h: "Poker से Teen Patti पर आ रहे हैं? पाँच आदतें बदलें",
      list: [
        ["क्रम दोबारा सीखें।", "यहाँ sequence, colour से बड़ी है और Trail सबसे बड़ी।"],
        ["Pair को ज़्यादा महत्व दें।", "9 की pair एक random हाथ से करीब 84% बार आगे रहती है।"],
        ["पत्तों का इंतज़ार न करें।", "यहाँ न draw है, न river। जो हाथ मिला, वही खेलना है।"],
        ["Blind पर सोचें।", "बिना देखे खेलने का खर्च हर बारी में आधा है, poker में ऐसा कुछ नहीं।"],
        ["Side show का उपयोग करें।", "अपने से पहले वाले खिलाड़ी से निजी तुलना करीबी हाथ को जल्दी सुलझा सकती है।"],
      ],
      after: [
        "उल्टी दिशा में, Teen Patti से poker पर जाने वाले याद रखें कि वहाँ flush, straight से बड़ा है, two pair और full house भी होते हैं, और Hold'em में सात में से सबसे अच्छे पाँच पत्ते गिने जाते हैं।",
      ],
    },
  ],
  "muflis-teen-patti-hindi": [
    {
      h: "आपका Muflis हाथ कितना मज़बूत है? सटीक आँकड़े",
      p: [
        "Muflis में करीब चार में से तीन हाथ High Card होते हैं, यानी लगभग सबके पास सबसे अच्छा प्रकार होता है। फैसला इससे होता है कि आपका सबसे बड़ा पत्ता कितना छोटा है। यह table हर हाथ की तुलना एक opponent के हर संभव हाथ से करती है। इसमें classic क्रम को उल्टा, Ace को बड़ा पत्ता और A-2-3 को sequence माना गया है।",
      ],
      head: ["आपका हाथ (अलग suits)", "एक random हाथ से आगे"],
      rows: [
        ["2-3-5", "99.9%"],
        ["2-4-6", "99.2%"],
        ["2-4-7", "98.0%"],
        ["3-5-8", "95.0%"],
        ["3-6-9", "90.5%"],
        ["4-7-10", "83.8%"],
        ["5-8-J", "74.8%"],
        ["3-8-Q", "65.1%"],
        ["3-8-K", "52.2%"],
        ["3-8-A", "36.4%"],
        ["2-2-3 (सबसे छोटी pair)", "25.9%"],
      ],
      after: [
        "King-high हाथ लगभग ठीक बीच में है, इसलिए Queen-high या उससे छोटा हाथ एक खिलाड़ी के सामने औसत से बेहतर है। सबसे छोटी pair भी करीब चार में से तीन हाथों से पीछे रहती है।",
      ],
    },
    {
      h: "छोटे हाथ कितनी बार मिलते हैं?",
      p: ["22,100 संभव हाथों में से हर स्तर पर High Card हाथ इतने हैं। आखिरी column में उतने या उससे छोटे सभी हाथ जुड़े हैं।"],
      head: ["सबसे बड़ा पत्ता", "हाथों की संख्या", "संभावना", "इतना या इससे छोटा"],
      rows: [
        ["5 (2-3-5 या 2-4-5)", "120", "0.54%", "0.54%"],
        ["6", "300", "1.36%", "1.90%"],
        ["7", "540", "2.44%", "4.34%"],
        ["8", "840", "3.80%", "8.14%"],
        ["9", "1,200", "5.43%", "13.57%"],
        ["10", "1,620", "7.33%", "20.90%"],
        ["J", "2,100", "9.50%", "30.41%"],
        ["Q", "2,640", "11.95%", "42.35%"],
        ["K", "3,240", "14.66%", "57.01%"],
        ["A", "3,840", "17.38%", "74.39%"],
      ],
      after: [
        "9-high या उससे छोटा हाथ करीब सात deals में एक बार मिलता है, और 8-high या छोटा करीब बारह में एक बार। सबसे बढ़िया 2-3-5 करीब 368 हाथों में एक बार आता है।",
      ],
    },
    {
      h: "दोनों के पास High Card हो तो फैसला कैसे होता है",
      p: ["Muflis के बहुत से rounds High Card बनाम High Card पर खत्म होते हैं, इसलिए तुलना का क्रम classic से भी ज़्यादा मायने रखता है। आम तरीका यह है:"],
      list: [
        ["पहले सबसे बड़ा पत्ता मिलाएँ।", "छोटा वाला जीतता है: 9-5-2, 10-3-2 को हराता है, क्योंकि 9, 10 से छोटा है।"],
        ["बराबर हो तो बीच का पत्ता मिलाएँ।", "9-5-4, 9-6-2 को हराता है, क्योंकि 5, 6 से छोटा है।"],
        ["वह भी बराबर हो तो सबसे छोटा पत्ता।", "9-5-2, 9-5-4 को हराता है।"],
        ["तीनों बराबर हों,", "तो हाथ बराबर हैं और table के नियम फैसला करते हैं।"],
      ],
      after: [
        "Pair भी उल्टी चलती है: Muflis में 2 की pair, 7 की pair को हराती है। दोनों की pair एक जैसी हो तो छोटा तीसरा पत्ता जीतता है। अच्छी आदत यह है कि हाथ को सबसे बड़े पत्ते से नीचे की ओर पढ़ें, क्योंकि ज़्यादातर rounds वही पहला पत्ता तय कर देता है।",
      ],
    },
  ],
  "999-teen-patti-hindi": [
    {
      h: "आपका नंबर कितना अच्छा है? सटीक odds",
      p: [
        "कुल 22,100 हाथ संभव हैं, पर 999 variation में सिर्फ 220 अलग नंबर बनते हैं। हर हाथ गिनने पर पता चलता है कि आपका नंबर कहाँ है। बीच का नंबर 730 है: आधे हाथ इतना या इससे कम बनाते हैं।",
      ],
      head: ["आपका नंबर", "उदाहरण", "इससे नीचे कितने हाथ"],
      rows: [
        ["999", "9-9-9", "99.9% से ज़्यादा"],
        ["980", "9-8-K", "95.4%"],
        ["953", "9-5-3", "89.0%"],
        ["910", "9-A-K", "80.4%"],
        ["888", "8-8-8", "78.2%"],
        ["875", "8-7-5", "76.4%"],
        ["777", "7-7-7", "59.9%"],
        ["753", "7-5-3", "55.4%"],
        ["742", "7-4-2", "53.0%"],
        ["650", "6-5-J", "41.3%"],
        ["532", "5-3-2", "28.9%"],
      ],
      after: [
        "900 से ऊपर का कोई भी नंबर कम से कम 78% हाथों से आगे है। 700 के आसपास का नंबर सुनने में बड़ा लगता है, पर असल में औसत ही है।",
      ],
    },
    {
      h: "पहला अंक कितनी बार कौन सा आता है?",
      p: ["पहला अंक आपके सबसे बड़े पत्ते की value है और ज़्यादातर मुकाबले वही तय करता है। हर अंक की संभावना यह है।"],
      head: ["पहला अंक", "हाथ", "संभावना"],
      rows: [
        ["9", "4,804", "21.74%"],
        ["8", "4,052", "18.33%"],
        ["7", "3,364", "15.22%"],
        ["6", "2,740", "12.40%"],
        ["5", "2,180", "9.86%"],
        ["4", "1,684", "7.62%"],
        ["3", "1,252", "5.67%"],
        ["2", "884", "4.00%"],
        ["1", "580", "2.62%"],
        ["0 (000)", "560", "2.53%"],
      ],
      after: [
        "पहला अंक 9 होना सबसे आम नतीजा है, पाँच में से एक हाथ से थोड़ा ज़्यादा। चार खिलाड़ी हों तो अक्सर किसी न किसी के पास 9 होता है, इसलिए दूसरा अंक कई बार फैसला करता है। 990 या उससे ऊपर के हाथ कम हैं: सिर्फ 292, यानी करीब 76 में एक। पूरा 999 सिर्फ चार तरीकों से बनता है, करीब 5,525 deals में एक बार।",
      ],
    },
    {
      h: "दो करीबी नंबरों की तुलना",
      p: ["दो खिलाड़ियों का पहला अंक एक जैसा हो तो नंबर बाएँ से दाएँ पढ़ें।"],
      list: [
        ["पहला अंक बराबर:", "दूसरा मिलाएँ। 964, 959 को हराता है, क्योंकि 6, 5 से बड़ा है।"],
        ["पहले दो अंक बराबर:", "तीसरा मिलाएँ। 875, 872 को हराता है।"],
        ["पूरा नंबर बराबर:", "suit नहीं गिना जाता, इसलिए 9-8-K और 9-8-Q दोनों 980 हैं। Pot का फैसला table के नियम करते हैं।"],
        ["एक 9 या दो?", "9-9-K से 990 बनता है और यह 9-8-8 (988) को हराता है, क्योंकि दूसरा अंक बड़ा है।"],
      ],
      after: [
        "सीखने का आसान तरीका: घर पर तीन पत्ते खोलकर रखें, नंबर बोलें और जाँचें। करीब दस हाथों के बाद पत्तों को अंकों में बदलना अपने आप होने लगता है।",
      ],
    },
  ],
  "ak47-teen-patti-hindi": [
    {
      h: "AK47 odds: कौन सा हाथ कितनी बार बनता है",
      p: [
        "16 wild cards के साथ odds classic game से बिल्कुल अलग हो जाते हैं। इस table में सभी 22,100 हाथ गिने गए हैं और हर joker से सबसे ऊँचा प्रकार बनाया गया है।",
      ],
      head: ["सबसे अच्छा हाथ", "AK47", "Classic Teen Patti"],
      rows: [
        ["Trail", "26.15%", "0.24%"],
        ["Pure Sequence", "3.24%", "0.22%"],
        ["Sequence", "10.37%", "3.26%"],
        ["Colour", "8.71%", "4.96%"],
        ["Pair", "29.54%", "16.94%"],
        ["High Card", "21.99%", "74.39%"],
      ],
      after: [
        "Trail 425 हाथों में एक बार से बढ़कर करीब चार में एक बार आने लगती है। AK47 के लगभग आधे हाथ (48.5%) Colour या उससे ऊपर होते हैं, जबकि classic में सिर्फ 8.7%। इसी वजह से pair, जो आम तौर पर चार में से तीन हाथों से आगे रहती है, यहाँ बस औसत हाथ है।",
      ],
    },
    {
      h: "आपको कितने jokers मिलेंगे?",
      head: ["हाथ में jokers", "संभावना", "पक्का क्या मिलेगा"],
      rows: [
        ["कोई नहीं", "32.31%", "कुछ नहीं; अपने तीन असली पत्ते खेलें"],
        ["एक", "45.61%", "कम से कम pair"],
        ["दो", "19.55%", "तीसरे पत्ते की Trail"],
        ["तीन", "2.53%", "Trail"],
      ],
      after: [
        "करीब तीन में से दो हाथों में कम से कम एक joker होता है। एक joker हमेशा आपके किसी दूसरे पत्ते की नकल कर सकता है, इसलिए High Card तभी बनता है जब एक भी joker न हो। दो या ज़्यादा jokers 22% बार आते हैं और table की ज़्यादातर Trails इन्हीं से बनती हैं।",
      ],
    },
    {
      h: "एक joker से क्या बनता है",
      p: ["एक joker मिलना सबसे आम है, और यहाँ साथ के दो असली पत्ते सब तय करते हैं। एक joker वाले 10,080 हाथों का सटीक बँटवारा यह है।"],
      head: ["आपके दो असली पत्ते", "सबसे अच्छा हाथ", "एक joker वाले हाथों में हिस्सा"],
      rows: [
        ["Pair", "Trail", "8.6%"],
        ["एक suit, आस-पास के", "Pure Sequence", "7.0%"],
        ["अलग suits, आस-पास के", "Sequence", "21.0%"],
        ["एक suit, दूर-दूर के", "Colour", "15.9%"],
        ["अलग suits, दूर-दूर के", "Pair", "47.6%"],
      ],
      after: [
        "\"आस-पास\" का मतलब है कि joker तीन पत्तों की run पूरी कर सके, जैसे 8 और 9, या 8 और 10। एक joker वाला हाथ जल्दी पढ़ने के लिए क्रम से तीन सवाल पूछें: क्या असली पत्ते एक जैसे हैं, क्या वे run में जुड़ सकते हैं, और क्या उनका suit एक है?",
      ],
    },
  ],
  "teen-patti-best-of-four-hindi": [
    {
      h: "Best of Four odds: चौथा पत्ता कितनी मदद करता है?",
      p: [
        "चार पत्ते 2,70,725 तरीकों से मिल सकते हैं। इस table में हर एक से सबसे अच्छा तीन पत्तों का हाथ चुनकर classic Teen Patti से तुलना की गई है।",
      ],
      head: ["सबसे अच्छा हाथ", "चार पत्ते", "Classic तीन पत्ते"],
      rows: [
        ["Trail", "0.93%", "0.24%"],
        ["Pure Sequence", "0.85%", "0.22%"],
        ["Sequence", "10.73%", "3.26%"],
        ["Colour", "15.28%", "4.96%"],
        ["Pair", "26.54%", "16.94%"],
        ["High Card", "45.66%", "74.39%"],
      ],
      after: [
        "Trail और Pure Sequence लगभग चार गुना और Sequence और Colour करीब तीन गुना ज़्यादा आते हैं। आधे से ज़्यादा हाथ (54.3%) pair या उससे बेहतर होते हैं, जबकि classic में करीब 25.6%।",
      ],
    },
    {
      h: "अब मज़बूत हाथ किसे कहें?",
      p: ["सबके पास एक पत्ता ज़्यादा हो तो उसी हाथ का मतलब बदल जाता है। एक random हाथ हर स्तर तक इतनी बार पहुँचता है।"],
      head: ["स्तर", "चार पत्ते", "Classic"],
      rows: [
        ["Pair या बेहतर", "54.3%", "25.6%"],
        ["Colour या बेहतर", "27.8%", "8.7%"],
        ["Sequence या बेहतर", "12.5%", "3.7%"],
        ["Pure Sequence या बेहतर", "1.8%", "0.45%"],
      ],
      after: [
        "याद रखने लायक बात: Best of Four में Colour या बेहतर हाथ लगभग उतनी ही बार आता है जितनी बार classic में pair या बेहतर। यानी तीन पत्तों की table पर जहाँ pair से भरोसा होता है, चार पत्तों की table पर वहाँ Colour देखें।",
      ],
    },
    {
      h: "अभ्यास: सबसे अच्छे तीन चुनें",
      p: ["जवाब पढ़ने से पहले हर हाथ खुद चुनकर देखें।"],
      list: [
        ["5♠ 6♠ 7♥ K♠", "Colour या Sequence? Colour है 5-6-K (spades) और Sequence है 5-6-7। Sequence खेलें, क्योंकि वह बड़ी है।"],
        ["A♦ 2♣ 3♥ A♠", "A-2-3 sequence है और Aces की pair को हराती है। ज़्यादातर tables पर A-2-3 सबसे ऊँची sequences में गिनी जाती है।"],
        ["J♥ J♣ J♠ Q♥", "तीनों Jacks रखें। Trail बाकी हर हाथ को हराती है।"],
        ["8♣ 9♣ 10♣ 10♥", "8-9-10 (clubs) Pure Sequence है और सादी Sequence और 10 की pair, दोनों से बड़ी है।"],
        ["Q♦ 7♦ 4♠ 4♣", "4-4 के साथ Queen रखें। दो खिलाड़ियों की pair एक जैसी हो तो बड़ा तीसरा पत्ता जीतता है।"],
      ],
      after: [
        "आखिरी उदाहरण वाली बात कई खिलाड़ी भूल जाते हैं। Pair चुनने के बाद तीसरा पत्ता भी आप ही चुनते हैं, और classic क्रम में बड़ा पत्ता रखना हमेशा सही है।",
      ],
    },
  ],
  "teen-patti-side-show-hindi": [
    {
      h: "तुलना जीतने की संभावना कितनी है?",
      p: [
        "Side show आमने-सामने की तुलना है, इसलिए odds ठीक-ठीक गिने जा सकते हैं। यह table आपके हाथ की तुलना बाकी 49 पत्तों में से एक opponent के हर संभव हाथ से करती है।",
      ],
      head: ["आपका हाथ", "प्रकार", "एक random हाथ से मज़बूत"],
      rows: [
        ["9-8-7, अलग suits", "Sequence", "97.7%"],
        ["K-8-4, एक suit", "Colour", "94.5%"],
        ["A-A-7", "Pair", "91.1%"],
        ["9-9-4", "Pair", "83.9%"],
        ["5-5-J", "Pair", "78.9%"],
        ["2-2-5", "Pair", "74.2%"],
        ["A-K-9, अलग suits", "High Card", "73.9%"],
        ["A-9-5, अलग suits", "High Card", "65.2%"],
        ["K-9-5, अलग suits", "High Card", "49.5%"],
        ["Q-9-5, अलग suits", "High Card", "36.6%"],
      ],
      after: [
        "सामने वाला खिलाड़ी seen है और पत्ते देखकर भी टिका है, इसलिए उसका हाथ random से बेहतर होने की उम्मीद है। इन आँकड़ों को सबसे अच्छी स्थिति मानें। High Card के साथ असली संभावना table से कम होगी, जबकि Sequence जैसे मज़बूत हाथ काफी आगे रहते हैं।",
      ],
    },
    {
      h: "उदाहरण: पाँच खिलाड़ियों का round",
      p: ["Asha, Bilal, Charu, Dev और Esha इसी क्रम में खेल रहे हैं। Asha और Charu blind हैं। Bilal, Dev और Esha seen हैं।"],
      list: [
        ["Esha की बारी:", "ठीक पहले Dev है, जो seen है। Esha, Dev से side show माँग सकते हैं।"],
        ["Dev की बारी:", "ठीक पहले Charu है, जो blind है। Dev side show नहीं माँग सकते।"],
        ["Bilal की बारी:", "ठीक पहले Asha है, जो blind है। Bilal भी नहीं माँग सकते।"],
        ["Charu पत्ते देख लें:", "Charu के seen होकर चाल चलने के बाद Dev अपनी अगली बारी में Charu से माँग सकते हैं।"],
        ["Charu pack कर दें:", "तब Dev से पहले का active खिलाड़ी Bilal है, जो seen है, इसलिए Dev, Bilal से माँग सकते हैं।"],
      ],
      after: [
        "आखिरी बात लोग अक्सर भूल जाते हैं। Pack कर चुके खिलाड़ी नहीं गिने जाते, इसलिए आपसे पहले वाला खिलाड़ी round के बीच बदल सकता है। हर बारी में दोबारा देखें।",
      ],
    },
    {
      h: "Side show कब काम आता है और कब रुकें",
      head: ["स्थिति", "सही समय?", "क्यों"],
      rows: [
        ["बीच की pair, तीन या ज़्यादा खिलाड़ी बचे", "अक्सर", "एक तुलना जल्दी निपटे तो हराने को कम हाथ बचते हैं"],
        ["बहुत मज़बूत हाथ (Sequence या ऊपर)", "आम तौर पर रुकें", "आप चाहते हैं कि opponents टिके रहें और pot बढ़े"],
        ["कमज़ोर High Card", "कम ही", "तुलना हारने की संभावना ज़्यादा है और pack करना पड़ेगा"],
        ["सिर्फ दो खिलाड़ी बचे", "लागू नहीं", "तब show से round खत्म होता है"],
        ["पहले वाले खिलाड़ी ने अभी raise किया", "सोचकर", "Seen खिलाड़ी का raise अक्सर बेहतर हाथ दिखाता है"],
      ],
      after: [
        "मना होने पर भी side show कुछ बताता है। हो सकता है सामने वाले को भरोसा हो, या वह बस पत्ते छिपाना चाहता हो। दोनों हालत में अगली बारी की betting ध्यान से देखें।",
      ],
    },
  ],
};

export default function DeeperSections({ slug }: { slug: string }) {
  return (
    <>
      {DEEPER[slug].map((s) => (
        <section key={s.h} className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">{s.h}</h2>
          {s.p?.map((t) => <p key={t}>{t}</p>)}
          {s.head && s.rows && (
            <div className="overflow-x-auto rounded-2xl border border-slate-800">
              <table className="w-full text-left text-sm min-w-[420px]">
                <thead className="bg-slate-900 text-amber-300">
                  <tr>{s.head.map((h) => <th key={h} className="p-3">{h}</th>)}</tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {s.rows.map((r) => (
                    <tr key={r[0]}>
                      {r.map((c, i) => (
                        <td key={i} className={i === 0 ? "p-3 font-semibold text-white" : "p-3"}>{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {s.list && (
            <ul className="space-y-3 list-disc pl-6">
              {s.list.map(([b, t]) => (
                <li key={b}><strong className="text-white">{b}</strong> {t}</li>
              ))}
            </ul>
          )}
          {s.after?.map((t) => <p key={t}>{t}</p>)}
          {s.link && <p><Link href={s.link[0]} className="text-amber-400 underline">{s.link[1]}</Link></p>}
        </section>
      ))}
    </>
  );
}
