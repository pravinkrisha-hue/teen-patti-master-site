import type { ComponentType } from "react";
import TeenPattiMasterGameHindi, { meta as teenPattiMasterMeta } from "./teen-patti-master-hindi";
import TeenPattiGoldGameHindi, { meta as teenPattiGoldMeta } from "./teen-patti-gold-hindi";
import RummyCircleGameHindi, { meta as rummyCircleMeta } from "./rummy-circle-hindi";
import JungleeRummyGameHindi, { meta as jungleeRummyMeta } from "./junglee-rummy-hindi";
import PokerStarsIndiaGameHindi, { meta as pokerStarsIndiaMeta } from "./poker-stars-india-hindi";
import WinzoGamesGameHindi, { meta as winzoGamesMeta } from "./winzo-games-hindi";
import TeenPattiStarGameHindi, { meta as teenPattiStarMeta } from "./teen-patti-star-hindi";
import YonoGamesGameHindi, { meta as yonoGamesMeta } from "./yono-games-hindi";

// Hindi versions of the /games review pages, served at /games/<english-slug>-hindi by app/(hi)/games/*.
type HindiGame = { en: string; image: string; label: string; Comp: ComponentType; meta: { title: string; description: string } };

export const HINDI_GAMES: Record<string, HindiGame> = {
  "teen-patti-master-hindi": { en: "teen-patti-master", image: "/teen-patti-master.webp", label: "Teen Patti Master review (हिंदी)", Comp: TeenPattiMasterGameHindi, meta: teenPattiMasterMeta },
  "teen-patti-gold-hindi": { en: "teen-patti-gold", image: "/teen-patti-gold.webp", label: "Teen Patti Gold review (हिंदी)", Comp: TeenPattiGoldGameHindi, meta: teenPattiGoldMeta },
  "rummy-circle-hindi": { en: "rummy-circle", image: "/rummy-cirkal.webp", label: "Rummy Circle review (हिंदी)", Comp: RummyCircleGameHindi, meta: rummyCircleMeta },
  "junglee-rummy-hindi": { en: "junglee-rummy", image: "/junglee-rummy.webp", label: "Junglee Rummy गाइड (हिंदी)", Comp: JungleeRummyGameHindi, meta: jungleeRummyMeta },
  "poker-stars-india-hindi": { en: "poker-stars-india", image: "/poker-stars.webp", label: "PokerStars India गाइड (हिंदी)", Comp: PokerStarsIndiaGameHindi, meta: pokerStarsIndiaMeta },
  "winzo-games-hindi": { en: "winzo-games", image: "/winzo-game.webp", label: "WinZO Games गाइड (हिंदी)", Comp: WinzoGamesGameHindi, meta: winzoGamesMeta },
  "teen-patti-star-hindi": { en: "teen-patti-star", image: "/teen-patti-star.webp", label: "Teen Patti Star review (हिंदी)", Comp: TeenPattiStarGameHindi, meta: teenPattiStarMeta },
  "yono-games-hindi": { en: "yono-games", image: "/yono-game.webp", label: "Yono Games review (हिंदी)", Comp: YonoGamesGameHindi, meta: yonoGamesMeta },
};

// English game slug -> its Hindi page slug, or undefined.
export function hindiTwinOf(enSlug: string): string | undefined {
  return Object.keys(HINDI_GAMES).find((s) => HINDI_GAMES[s].en === enSlug);
}
