import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "149",
  name: {
    en: "Comet Hound of Dawnscar",
    es: "Sabueso de cometas de Cicatriz del Alba",
    de: "Kometenhund von Morgennarbe",
    fr: "Limier des comètes de Cicatrice du Jour",
    zh: "晓痕谷的追彗犬",
    jp: "暁の傷跡の彗星猟犬",
  },
  flavor: {
    en: "The crater still glows before sunrise. Its nose follows a trail of iron.",
    es: "El cráter aún brilla antes del amanecer. Su olfato sigue un rastro de hierro.",
    de: "Vor Sonnenaufgang glüht der Krater noch immer. Seine Nase folgt einer Spur von Eisen.",
    fr: "Le cratère luit encore avant l’aube. Son flair le guide sur une piste de fer.",
    zh: "日出前，陨坑仍泛着微光。它循着铁腥味一路追踪。",
    jp: "日の出前には今も隕石孔が光る。鉄の匂いを追って走る。",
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
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
