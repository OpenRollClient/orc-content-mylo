import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "174",
  name: {
    en: "Homeward Call of Last Mooring",
    es: "Llamado del hogar de Puerto Postrero",
    de: "Heimatruf von Endhafen",
    fr: "Appel du foyer de Dernière Amarre",
    zh: "终泊港的归家咒",
    jp: "果ての船着場の帰郷の呼び声",
  },
  flavor: {
    en: "Every rope bears a family knot. A familiar whistle crosses the water.",
    es: "Cada cabo lleva el nudo de una familia. Un silbido familiar cruza el agua.",
    de: "Jedes Tau trägt den Knoten einer Familie. Ein vertrauter Pfiff klingt übers Wasser.",
    fr: "Chaque corde porte le nœud d’une famille. Un sifflement familier traverse les eaux.",
    zh: "每根缆绳都系着一家的绳结。熟悉的口哨声掠过水面。",
    jp: "係留索の結び方は家ごとに違う。懐かしい口笛が水面を渡る。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "royal",
  kind: "talisman",
  cost: 2,
  behavior: [
    {
      trigger: "enter",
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
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
