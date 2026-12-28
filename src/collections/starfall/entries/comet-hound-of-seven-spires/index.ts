import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "165",
  name: {
    en: "Comet Hound of Seven Spires",
    es: "Sabueso de cometas de Siete Agujas",
    de: "Kometenhund von Siebenspitz",
    fr: "Limier des comètes de Sept-Flèches",
    zh: "七尖塔的追彗犬",
    jp: "七つの尖塔の彗星猟犬",
  },
  flavor: {
    en: "Only six shadows cross the plaza. Its nose follows a trail of iron.",
    es: "Solo seis sombras cruzan la plaza. Su olfato sigue un rastro de hierro.",
    de: "Nur sechs Schatten wandern über den Platz. Seine Nase folgt einer Spur von Eisen.",
    fr: "Six ombres seulement traversent la place. Son flair le guide sur une piste de fer.",
    zh: "广场上只掠过六道影子。它循着铁腥味一路追踪。",
    jp: "広場を横切る影は六つしかない。鉄の匂いを追って走る。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "hero",
  printedKeywords: [],
  force: 3,
  rarity: "vassal",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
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
  abilityFamilies: ["mill", "generate-resource", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
