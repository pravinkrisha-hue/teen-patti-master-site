// Hand-picked extra links shown at the top of the "Related guides" box, pointing readers (and crawlers)
// to the newer pages that fit the guide they are on.
type ExtraLink = [href: string, label: string];

const IPHONE: ExtraLink = ["/blog/teen-patti-master-iphone", "Teen Patti Master on iPhone"];
const IPHONE_HI: ExtraLink = ["/blog/teen-patti-master-iphone-hindi", "Teen Patti Master iPhone में कैसे खेलें"];
const ODDS: ExtraLink = ["/tools/teen-patti-variation-odds", "Odds for every Teen Patti variation"];
const ODDS_HI: ExtraLink = ["/tools/teen-patti-variation-odds", "हर variation के odds (अंग्रेज़ी में)"];
const CHART_HI: ExtraLink = ["/tools/hand-rankings-chart-hindi", "Teen Patti हाथों का chart (हिंदी)"];
const JOKER: ExtraLink = ["/blog/joker-teen-patti", "Joker Teen Patti rules"];
const WITHDRAW: ExtraLink = ["/blog/teen-patti-master-withdrawal", "How Teen Patti Master withdrawal works"];
const WITHDRAW_HI: ExtraLink = ["/blog/teen-patti-master-withdrawal-hindi", "Teen Patti Master withdrawal कैसे करें"];
const LOGIN_HI: ExtraLink = ["/blog/teen-patti-master-login-hindi", "Teen Patti Master login कैसे करें"];
const DOWNLOAD_HI: ExtraLink = ["/blog/teen-patti-master-download-guide-hindi", "App install error का हल"];
const VARIATIONS_HI: ExtraLink = ["/blog/teen-patti-variations-hindi", "Teen Patti के सभी variations"];
const PROBABILITY_HI: ExtraLink = ["/blog/teen-patti-probability-hindi", "हर हाथ की probability"];
const RUMMY: ExtraLink = ["/blog/how-to-play-rummy", "How to play rummy: the basics"];
const RUMMY_HI: ExtraLink = ["/blog/rummy-kaise-khele", "Rummy कैसे खेलें"];

const CALC: ExtraLink = ["/blog/rummy-points-calculation", "Rummy points calculator and score sheet"];
const CALC_HI: ExtraLink = ["/blog/rummy-points-calculation-hindi", "Rummy points calculator (हिंदी)"];
const PRACTICE: ExtraLink = ["/blog/teen-patti-sequence-list-english", "Practise Teen Patti hands: which one wins?"];
const PRACTICE_HI: ExtraLink = ["/blog/teen-patti-sequence-list", "Practice: कौन सा हाथ जीतेगा?"];

const SEQUENCE: ExtraLink = ["/blog/teen-patti-sequence-list-english", "Teen Patti sequence list"];
const SEQUENCE_HI: ExtraLink = ["/blog/teen-patti-sequence-list", "Teen Patti sequence list (हिंदी)"];
const GAMES: ExtraLink = ["/blog/card-games-list", "Indian card games list"];
const GAMES_HI: ExtraLink = ["/blog/tash-game-list-hindi", "ताश के खेलों की list"];

export const EXTRA_LINKS: Record<string, ExtraLink[]> = {
  "card-games-list": [SEQUENCE],
  "call-break-rules": [SEQUENCE],
  "hazari-card-game-rules": [SEQUENCE],
  "tash-game-list-hindi": [SEQUENCE_HI],
  "call-break-kaise-khele": [SEQUENCE_HI],
  "hazari-card-game-kaise-khele": [SEQUENCE_HI, CHART_HI],
  "how-to-play-rummy": [CALC, GAMES],
  "rummy-kaise-khele": [CALC_HI, GAMES_HI],
  "teen-patti-vs-poker": [["/blog/how-to-play-poker", "How to play poker"]],
  "teen-patti-vs-poker-hindi": [["/blog/poker-kaise-khele", "Poker rules in Hindi"]],
  "teen-patti-ghar-par-kaise-khele": [GAMES_HI],
  "teen-patti-master-apk-download": [IPHONE],
  "teen-patti-master-download-guide": [IPHONE],
  "teen-patti-master-login": [IPHONE],
  "teen-patti-master-apk-download-hindi": [IPHONE_HI, DOWNLOAD_HI],
  "teen-patti-master-download-guide-hindi": [IPHONE_HI, LOGIN_HI],
  "teen-patti-master-login-hindi": [IPHONE_HI, DOWNLOAD_HI],
  "teen-patti-master-account-blocked-hindi": [LOGIN_HI],
  "teen-patti-master-withdrawal-pending": [WITHDRAW],
  "teen-patti-master-withdrawal-pending-hindi": [WITHDRAW_HI],
  "teen-patti-master-customer-care-hindi": [WITHDRAW_HI, LOGIN_HI],
  "teen-patti-master-add-cash-problem-hindi": [WITHDRAW_HI],
  "teen-patti-variations": [ODDS, JOKER],
  "teen-patti-probability": [PRACTICE, ODDS],
  "teen-patti-master-game": [PRACTICE],
  "teen-patti-kaise-jeete": [PRACTICE_HI],
  "ak47-teen-patti": [ODDS, JOKER],
  "999-teen-patti": [ODDS, JOKER],
  "muflis-teen-patti": [ODDS],
  "teen-patti-best-of-four": [ODDS],
  "joker-teen-patti": [ODDS],
  "teen-patti-variations-hindi": [ODDS_HI, PROBABILITY_HI],
  "teen-patti-probability-hindi": [PRACTICE_HI, CHART_HI, ODDS_HI],
  "ak47-teen-patti-hindi": [VARIATIONS_HI, ODDS_HI],
  "999-teen-patti-hindi": [VARIATIONS_HI, ODDS_HI],
  "muflis-teen-patti-hindi": [VARIATIONS_HI, ODDS_HI],
  "joker-teen-patti-hindi": [VARIATIONS_HI, ODDS_HI],
  "teen-patti-best-of-four-hindi": [VARIATIONS_HI, ODDS_HI],
  "teen-patti-sequence-list": [CHART_HI],
  "teen-patti-master-kaise-khele": [PRACTICE_HI, CHART_HI, VARIATIONS_HI],
  "how-to-win-rummy": [CALC, RUMMY],
  "pool-rummy": [CALC, RUMMY],
  "pool-rummy-hindi": [CALC_HI],
  "deals-rummy": [CALC],
  "deals-rummy-hindi": [CALC_HI],
  "points-rummy": [CALC, RUMMY],
  "how-to-win-rummy-hindi": [CALC_HI, RUMMY_HI],
  "rummy-terms-hindi": [RUMMY_HI],
  "points-rummy-hindi": [CALC_HI, RUMMY_HI],
};
