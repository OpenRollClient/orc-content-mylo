import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "165",
  name: {
    en: "Tide Scribe of Last Mooring",
    es: "Escriba de mareas de Puerto Postrero",
    de: "Gezeitenschreiber von Endhafen",
    fr: "Scribe des marées de Dernière Amarre",
    zh: "终泊港的记潮师",
    jp: "果ての船着場の潮の書記",
  },
  flavor: {
    en: "Every rope bears a family knot. The ink dries only at sea.",
    es: "Cada cabo lleva el nudo de una familia. La tinta solo se seca en alta mar.",
    de: "Jedes Tau trägt den Knoten einer Familie. Die Tinte trocknet nur auf See.",
    fr: "Chaque corde porte le nœud d’une famille. L’encre ne sèche qu’en mer.",
    zh: "每根缆绳都系着一家的绳结。墨迹只在海上才会干。",
    jp: "係留索の結び方は家ごとに違う。墨が乾くのは海の上だけだ。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "defender",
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
