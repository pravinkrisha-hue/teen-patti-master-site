// Outside sources shown on guide pages. Each link was checked against the claim it backs.
const MEITY = "https://www.meity.gov.in/static/uploads/2025/10/8a7f103cefc68ed8aaa2ebc9a2ed7c13.pdf";
const PIB = "https://www.pib.gov.in/PressNoteDetails.aspx?NoteId=155075&ModuleId=3";
const TAX = "https://www.incometaxindia.gov.in/w/winnings-from-online-games";
const CYBER = "https://cybercrime.gov.in/";
const PAGAT_TEEN_PATTI = "https://www.pagat.com/vying/teen_patti.html";
const PAGAT_BRAG = "https://www.pagat.com/vying/brag.html";
const BRITANNICA_BRAG = "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Brag";
const PAGAT_28 = "https://www.pagat.com/jass/28.html";
const PAGAT_SEEP = "https://www.pagat.com/fishing/seep.html";
const WIKI_DECK = "https://en.wikipedia.org/wiki/Standard_52-card_deck";
const WIKI_FACE = "https://en.wikipedia.org/wiki/Face_card";

const SOURCES = {
  act: {
    href: MEITY,
    en: "The Promotion and Regulation of Online Gaming Act, 2025 — full text (MeitY)",
    hi: "Promotion and Regulation of Online Gaming Act, 2025: पूरा text, English (MeitY)",
  },
  pib: {
    href: PIB,
    en: "Press note on the Online Gaming Bill, 2025 (PIB)",
    hi: "Online Gaming Bill, 2025 पर press note (PIB)",
  },
  pibHelpline: {
    href: PIB,
    en: "Press note on the Online Gaming Bill, 2025, including helpline 1930 (PIB)",
    hi: "Online Gaming Bill, 2025 पर press note, helpline 1930 सहित (PIB)",
  },
  tax: {
    href: TAX,
    en: "Winnings from online games: 30% tax deducted at source (Income Tax Department)",
    hi: "Online games की जीत पर 30% TDS (Income Tax Department)",
  },
  cyber: {
    href: CYBER,
    en: "National Cyber Crime Reporting Portal (cybercrime.gov.in)",
    hi: "National Cyber Crime Reporting Portal (cybercrime.gov.in)",
  },
  teenPatti: {
    href: PAGAT_TEEN_PATTI,
    en: "Teen Patti rules and its link to Three Card Brag (Pagat)",
    hi: "Teen Patti के नियम और Three Card Brag से रिश्ता (Pagat)",
  },
  twentyEight: {
    href: PAGAT_28,
    en: "Twenty-Eight rules, scoring and variations (Pagat)",
    hi: "Twenty-Eight (28) के नियम, scoring और variations, English (Pagat)",
  },
  seep: {
    href: PAGAT_SEEP,
    en: "Seep rules, houses, scoring and variations (Pagat)",
    hi: "Seep के नियम, घर, scoring और variations, English (Pagat)",
  },
  brag: {
    href: PAGAT_BRAG,
    en: "Three Card Brag rules and hand order (Pagat)",
    hi: "Three Card Brag के नियम और hand order (Pagat)",
  },
  britannica: {
    href: BRITANNICA_BRAG,
    en: "Brag and Primero history (Encyclopædia Britannica, 1911)",
    hi: "Brag और Primero का इतिहास (Encyclopædia Britannica, 1911)",
  },
  deck: {
    href: WIKI_DECK,
    en: "Standard 52-card deck: suits, ranks and court cards (Wikipedia)",
    hi: "52 पत्तों की गड्डी: suits, ranks और court cards, English (Wikipedia)",
  },
  faceCard: {
    href: WIKI_FACE,
    en: "Face cards: Jack, Queen and King (Wikipedia)",
    hi: "Face cards: Jack, Queen और King, English (Wikipedia)",
  },
} as const;

export type SourceId = keyof typeof SOURCES;
type Props = { ids: SourceId[]; lang?: "en" | "hi"; inline?: boolean };

export default function Sources({ ids, lang = "en", inline = false }: Props) {
  const title = lang === "hi" ? "स्रोत" : "Sources";
  const link = (id: keyof typeof SOURCES) => (
    <a href={SOURCES[id].href} target="_blank" rel="noopener noreferrer" className="text-amber-400 underline">
      {SOURCES[id][lang]}
    </a>
  );

  if (inline) {
    return (
      <p className="text-sm text-slate-400">
        {title}:{" "}
        {ids.map((id, i) => (
          <span key={id}>
            {i > 0 && " · "}
            {link(id)}
          </span>
        ))}
      </p>
    );
  }

  return (
    <section className="space-y-3 text-sm">
      <h2 className="text-xl font-bold text-white">{title}</h2>
      <ul className="space-y-1 list-disc pl-6">
        {ids.map((id) => (
          <li key={id}>{link(id)}</li>
        ))}
      </ul>
    </section>
  );
}
