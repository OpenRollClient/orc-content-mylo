import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "166",
  name: {
    en: "Rescue Otter of Last Mooring",
    es: "Nutria de rescate de Puerto Postrero",
    de: "Rettungsotter von Endhafen",
    fr: "Loutre de sauvetage de Dernière Amarre",
    zh: "终泊港的救援水獭",
    jp: "果ての船着場の救助カワウソ",
  },
  flavor: {
    en: "Every rope bears a family knot. Small teeth hold the lifeline fast.",
    es: "Cada cabo lleva el nudo de una familia. Dientes pequeños sujetan la cuerda de rescate.",
    de: "Jedes Tau trägt den Knoten einer Familie. Kleine Zähne halten die Rettungsleine fest.",
    fr: "Chaque corde porte le nœud d’une famille. De petites dents agrippent la corde de secours.",
    zh: "每根缆绳都系着一家的绳结。小小的牙齿紧咬救生绳。",
    jp: "係留索の結び方は家ごとに違う。小さな歯が命綱を離さない。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "faerie",
  printedKeywords: [],
  force: 1,
  rarity: "vassal",
  kind: "ally",
  cost: 2,
  behavior: [
    {
      trigger: "activate",
      goldCost: 1,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["mill", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
