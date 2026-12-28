import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "037",
  name: {
    en: "Comet Hound of Cinderwatch",
    es: "Sabueso de cometas de Vigía Gris",
    de: "Kometenhund von Aschenwacht",
    fr: "Limier des comètes de Guet-de-Cendre",
    zh: "烬望台的追彗犬",
    jp: "灰の見張り台の彗星猟犬",
  },
  flavor: {
    en: "Ash fills the old telescope. Its nose follows a trail of iron.",
    es: "La ceniza llena el viejo telescopio. Su olfato sigue un rastro de hierro.",
    de: "Das alte Fernrohr ist voller Asche. Seine Nase folgt einer Spur von Eisen.",
    fr: "Le vieux télescope est plein de cendres. Son flair le guide sur une piste de fer.",
    zh: "旧望远镜里积满了灰烬。它循着铁腥味一路追踪。",
    jp: "古い望遠鏡には灰が詰まっている。鉄の匂いを追って走る。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "eternal",
  printedKeywords: [],
  force: 3,
  rarity: "vassal",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
