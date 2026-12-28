import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "173",
  name: {
    en: "Veil of Rain of Last Mooring",
    es: "Velo de lluvia de Puerto Postrero",
    de: "Regenschleier von Endhafen",
    fr: "Voile de pluie de Dernière Amarre",
    zh: "终泊港的雨幕术",
    jp: "果ての船着場の雨の帳",
  },
  flavor: {
    en: "Every rope bears a family knot. Raindrops blur the border between worlds.",
    es: "Cada cabo lleva el nudo de una familia. La lluvia desdibuja la frontera entre mundos.",
    de: "Jedes Tau trägt den Knoten einer Familie. Regen verwischt die Grenze zwischen den Welten.",
    fr: "Chaque corde porte le nœud d’une famille. La pluie brouille la frontière entre les mondes.",
    zh: "每根缆绳都系着一家的绳结。雨滴模糊了两界的边界。",
    jp: "係留索の結び方は家ごとに違う。雨粒が世界の境をぼかす。",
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
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Totem"],
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
