import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "168",
  name: {
    en: "Star Mapper of Last Mooring",
    es: "Cartógrafa estelar de Puerto Postrero",
    de: "Sternenkartografin von Endhafen",
    fr: "Cartographe céleste de Dernière Amarre",
    zh: "终泊港的星图师",
    jp: "果ての船着場の星図描き",
  },
  flavor: {
    en: "Every rope bears a family knot. The stars below are older.",
    es: "Cada cabo lleva el nudo de una familia. Las estrellas de abajo son más antiguas.",
    de: "Jedes Tau trägt den Knoten einer Familie. Die Sterne in der Tiefe sind älter.",
    fr: "Chaque corde porte le nœud d’une famille. Les étoiles d’en bas sont plus anciennes.",
    zh: "每根缆绳都系着一家的绳结。水下的星辰更为古老。",
    jp: "係留索の結び方は家ごとに違う。水底の星のほうが古い。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: [],
  force: 3,
  rarity: "courtier",
  kind: "ally",
  cost: 4,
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
      ],
    },
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 1,
          duration: "turn",
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "modify-force"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "self-if-alone",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
