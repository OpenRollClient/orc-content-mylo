import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "021",
  name: {
    en: "Comet Hound of Nightwell",
    es: "Sabueso de cometas de Pozonoche",
    de: "Kometenhund von Nachtbrunn",
    fr: "Limier des comètes de Puits-de-Nuit",
    zh: "夜井的追彗犬",
    jp: "夜の井戸の彗星猟犬",
  },
  flavor: {
    en: "Stars shine in the well at noon. Its nose follows a trail of iron.",
    es: "Las estrellas brillan en el pozo a mediodía. Su olfato sigue un rastro de hierro.",
    de: "Mittags leuchten Sterne im Brunnen. Seine Nase folgt einer Spur von Eisen.",
    fr: "À midi, des étoiles brillent dans le puits. Son flair le guide sur une piste de fer.",
    zh: "正午，井中仍有星光。它循着铁腥味一路追踪。",
    jp: "真昼でも井戸の中に星が光る。鉄の匂いを追って走る。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "hero",
  printedKeywords: [],
  force: 2,
  rarity: "vassal",
  kind: "ally",
  cost: 2,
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
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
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
  abilityFamilies: [
    "mill",
    "generate-resource",
    "draw",
    "damage-or-reflection",
  ],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
