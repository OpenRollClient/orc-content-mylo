import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "053",
  name: {
    en: "Comet Hound of Blue Meridian",
    es: "Sabueso de cometas de Meridiano Azul",
    de: "Kometenhund von Blaumeridian",
    fr: "Limier des comètes de Méridien Bleu",
    zh: "蓝子午线的追彗犬",
    jp: "青の子午線の彗星猟犬",
  },
  flavor: {
    en: "A cobalt line divides the ruins. Its nose follows a trail of iron.",
    es: "Una línea de cobalto divide las ruinas. Su olfato sigue un rastro de hierro.",
    de: "Eine kobaltblaue Linie teilt die Ruinen. Seine Nase folgt einer Spur von Eisen.",
    fr: "Un trait bleu cobalt divise les ruines. Son flair le guide sur une piste de fer.",
    zh: "一道钴蓝色的线横贯废墟。它循着铁腥味一路追踪。",
    jp: "瑠璃色の線が廃墟を二分する。鉄の匂いを追って走る。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "titan",
  printedKeywords: [],
  force: 2,
  rarity: "vassal",
  kind: "ally",
  cost: 2,
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
