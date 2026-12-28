import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "171",
  name: {
    en: "Borrowed Breath of Last Mooring",
    es: "Aliento prestado de Puerto Postrero",
    de: "Geborgter Atem von Endhafen",
    fr: "Souffle emprunté de Dernière Amarre",
    zh: "终泊港的借息术",
    jp: "果ての船着場の借りた息",
  },
  flavor: {
    en: "Every rope bears a family knot. Two hearts share one breath.",
    es: "Cada cabo lleva el nudo de una familia. Dos corazones comparten un aliento.",
    de: "Jedes Tau trägt den Knoten einer Familie. Zwei Herzen teilen einen Atemzug.",
    fr: "Chaque corde porte le nœud d’une famille. Deux cœurs partagent un souffle.",
    zh: "每根缆绳都系着一家的绳结。两颗心共用一口气。",
    jp: "係留索の結び方は家ごとに違う。二つの心臓が一息を分け合う。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "talisman",
  cost: 3,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 3,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
