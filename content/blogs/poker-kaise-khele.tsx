import RuleGuide from "@/app/components/RuleGuide";
import { POKER_HANDS } from "@/content/pokerHands";

export default function PokerKaiseKhele() {
  return (
    <RuleGuide
      hindi
      slug="poker-kaise-khele"
      badge="ताश के नियम"
      h1="Poker Rules in Hindi: Poker Kaise Khele? नियम और hand ranking"
      intro="इस गाइड में Texas Hold'em सिखाया गया है, जो poker का सबसे ज़्यादा खेला जाने वाला रूप है। चारों betting round, सभी 10 hands की ranking पत्तों की तस्वीरों के साथ, और check, call, raise जैसे शब्दों का मतलब यहाँ है।"
      twin={{ href: "/blog/how-to-play-poker", label: "How to play poker" }}
      answer="Texas Hold'em में हर खिलाड़ी को **2 अपने पत्ते** मिलते हैं और मेज़ पर **5 साझा पत्ते** खुलते हैं: पहले 3, फिर 1, फिर 1। इन 7 में से सबसे अच्छे **5 पत्तों** का हाथ बनता है। कुल 4 betting round होते हैं। Showdown में सबसे अच्छा हाथ जीतता है, या बाकी सब fold कर दें तो आखिरी बचा खिलाड़ी जीतता है।"
      facts={[["खिलाड़ी", "2 से 10"], ["पत्ते", "52, बिना joker"], ["आपके पत्ते", "2 अपने + 5 साझा"], ["सबसे बड़ा हाथ", "Royal Flush"]]}
      sections={[
        {
          h: "Poker खेलने का तरीका",
          blocks: [
            { steps: [
              ["Blinds डालें", "Dealer के बाद वाले दो खिलाड़ी small blind और big blind डालते हैं, ताकि pot में कुछ chips हों।"],
              ["Pre-flop: 2-2 पत्ते", "सब अपने 2 पत्ते देखते हैं और पहला betting round होता है।"],
              ["Flop: 3 साझा पत्ते", "बीच में 3 पत्ते खुलते हैं। फिर दूसरा betting round।"],
              ["Turn: चौथा पत्ता", "एक और साझा पत्ता खुलता है। फिर तीसरा betting round।"],
              ["River: आखिरी पत्ता", "पाँचवाँ साझा पत्ता खुलता है और आखिरी betting round होता है।"],
              ["Showdown", "बचे हुए खिलाड़ी पत्ते दिखाते हैं। सबसे अच्छा 5 पत्तों का हाथ pot जीतता है। हाथ बराबर हों तो pot बँटता है।"],
            ] },
          ],
        },
        {
          h: "Poker hand ranking: बड़े से छोटा",
          blocks: [
            { hands: POKER_HANDS.map((h) => ({ name: h.name, note: h.hi, cards: h.cards })) },
            { p: "Hold'em में रंगों (♠ ♥ ♦ ♣) की कोई ranking नहीं होती। दो लोगों का एक जैसा हाथ हो तो बड़े पत्ते देखे जाते हैं।" },
          ],
        },
        {
          h: "कौन सा हाथ कितनी बार बनता है?",
          blocks: [
            { p: "52 पत्तों से 5 पत्तों के कुल 25,98,960 हाथ बनते हैं। किसी भी 5 पत्तों में chance इतना है:" },
            { table: { head: ["हाथ", "कितने तरीके", "Chance"], rows: POKER_HANDS.map((h) => [h.name, h.ways, h.pct]) } },
            { p: "Hold'em में आप 7 पत्तों में से चुनते हैं, इसलिए अच्छे हाथ इससे ज़्यादा बार बनते हैं। Ranking वही रहती है।" },
          ],
        },
        {
          h: "Poker के शब्द और मतलब",
          blocks: [
            { table: { head: ["शब्द", "मतलब"], rows: [
              ["Check", "बिना bet लगाए बारी आगे देना। इस round में किसी ने bet न लगाई हो तभी होता है।"],
              ["Bet", "Round की पहली chips डालना।"],
              ["Call", "सामने वाले की bet के बराबर chips डालना।"],
              ["Raise", "Bet को बढ़ाना।"],
              ["Fold", "पत्ते छोड़कर उस हाथ से बाहर होना।"],
              ["All-in", "अपनी सारी बची chips डाल देना।"],
            ] } },
          ],
        },
        {
          h: "नए खिलाड़ियों के लिए टिप्स",
          blocks: [
            { ul: [
              "**कम हाथ खेलें।** जोड़ी या A-K जैसे दो बड़े पत्ते अच्छी शुरुआत हैं। कमज़ोर और बेमेल पत्ते fold करें।",
              "**बाद में बारी आना फ़ायदेमंद है,** क्योंकि आप पहले दूसरों की चाल देख लेते हैं।",
              "**साझा पत्ते पढ़ें।** मेज़ पर एक रंग के 3 पत्ते हों तो किसी का flush बन सकता है।",
              "**Free chips से अभ्यास करें,** जब तक ranking बिना chart के याद न हो जाए।",
            ] },
          ],
        },
        {
          h: "Poker और Teen Patti में फ़र्क",
          blocks: [
            { p: "Teen Patti में 3 पत्ते होते हैं और कोई साझा पत्ता नहीं होता। एक ranking भी बदलती है: poker में flush, straight से बड़ा है, जबकि Teen Patti में sequence, colour से बड़ी है। पूरी तुलना [Teen Patti vs Poker](/blog/teen-patti-vs-poker-hindi) में और हाथों का क्रम [Teen Patti sequence list](/blog/teen-patti-sequence-list) में देखें।" },
          ],
        },
      ]}
      faqs={[
        ["Poker में कितने पत्ते मिलते हैं?", "Texas Hold'em में 2 अपने पत्ते मिलते हैं और मेज़ पर 5 साझा पत्ते खुलते हैं। इन 7 में से सबसे अच्छे 5 गिने जाते हैं।"],
        ["Poker में सबसे बड़ा हाथ कौन सा है?", "Royal Flush: एक ही रंग के A, K, Q, J और 10। 25,98,960 में से सिर्फ 4 हाथ ऐसे होते हैं।"],
        ["Flush बड़ा है या straight?", "Poker में flush (एक रंग के 5 पत्ते) straight (लगातार 5 पत्ते) से बड़ा है।"],
        ["क्या A-2-3-4-5 straight है?", "हाँ, यह सबसे छोटा straight है और 10-J-Q-K-A सबसे बड़ा। Q-K-A-2-3 straight नहीं माना जाता।"],
        ["क्या अपने दोनों पत्ते इस्तेमाल करना ज़रूरी है?", "नहीं। Hold'em में आप अपने दोनों पत्ते, सिर्फ एक या एक भी नहीं इस्तेमाल कर सकते हैं।"],
      ]}
    />
  );
}
